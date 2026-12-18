import "server-only";
import { resolveSrv, resolveTxt } from "node:dns/promises";
import mongoose, { type ClientSession } from "mongoose";

/**
 * Cached MongoDB connection.
 *
 * Next.js hot-reloads modules in development, which would otherwise open a new
 * pool on every edit. The promise is parked on `globalThis` so a single
 * connection is reused for the lifetime of the process.
 */

declare global {
  var __mongooseCache: { connPromise: Promise<typeof mongoose> | null } | undefined;
}

const MONGODB_URI = process.env.MONGODB_URI;

/**
 * Connection attempts per `connectDB()` call.
 *
 * Atlas' first server selection occasionally times out with `ReplicaSetNoPrimary` while the
 * cluster is waking or the local network is settling. A single retry turns that into a slow
 * first load instead of an empty landing page until the next login reconnects the pool.
 */
const CONNECT_ATTEMPTS = 3;
const RETRY_BASE_DELAY_MS = 400;
const SERVER_SELECTION_TIMEOUT_MS = 10_000;

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

type ParsedSrvUri = {
  /** `user:password@` with the original encoding, or an empty string. */
  auth: string;
  host: string;
  /** `/database` (or empty), with no query string. */
  path: string;
  query: string;
};

function parseSrvUri(uri: string): ParsedSrvUri | null {
  const prefix = "mongodb+srv://";
  if (!uri.startsWith(prefix)) return null;

  const rest = uri.slice(prefix.length);
  const at = rest.lastIndexOf("@");
  const auth = at >= 0 ? rest.slice(0, at + 1) : "";
  const afterAuth = rest.slice(at + 1);

  const queryIndex = afterAuth.indexOf("?");
  const beforeQuery = queryIndex >= 0 ? afterAuth.slice(0, queryIndex) : afterAuth;
  const query = queryIndex >= 0 ? afterAuth.slice(queryIndex + 1) : "";

  const slash = beforeQuery.indexOf("/");
  const host = slash >= 0 ? beforeQuery.slice(0, slash) : beforeQuery;
  const path = slash >= 0 ? beforeQuery.slice(slash) : "";
  if (!host) return null;

  return { auth, host, path, query };
}

/**
 * Expand a `mongodb+srv://` URI into a direct seed-list URI using the OS resolver.
 *
 * Some resolvers/hotspots on this project's network intermittently return SRV targets whose
 * names do not share the parent's domain name (`ac-…shard-00-00.<other>.mongodb.net`). The
 * driver rejects those outright before authenticating — "Server record does not share hostname
 * with parent URI" — and retrying the same SRV lookup can fail identically for minutes. The
 * records are still valid Atlas shard names, so resolve them ourselves (plus the cluster's TXT
 * options) and connect to the shards directly as a fallback.
 */
async function resolveDirectFallbackUri(uri: string): Promise<string | null> {
  const parsed = parseSrvUri(uri);
  if (!parsed) return null;

  const [srvRecords, txtRecords] = await Promise.all([
    resolveSrv(`_mongodb._tcp.${parsed.host}`),
    resolveTxt(parsed.host).catch(() => [] as string[][]),
  ]);
  if (srvRecords.length === 0) return null;

  const hosts = Array.from(
    new Set(
      srvRecords.map((record) => {
        const target = record.name.replace(/\.$/, "");
        const hostname = target.includes(".") ? target : `${target}.${parsed.host}`;
        return `${hostname}:${record.port || 27017}`;
      }),
    ),
  );

  const params = new URLSearchParams(parsed.query);
  const txtParams = new URLSearchParams(txtRecords.flat().join(""));
  if (!params.has("tls")) params.set("tls", "true");
  if (!params.has("retryWrites")) params.set("retryWrites", "true");
  for (const key of ["authSource", "replicaSet", "loadBalanced"]) {
    const value = txtParams.get(key);
    if (value && !params.has(key)) params.set(key, value);
  }

  const query = params.toString();
  return `mongodb://${parsed.auth}${hosts.join(",")}${parsed.path}${query ? `?${query}` : ""}`;
}

/** Fail loudly and early rather than surfacing an opaque driver error later. */
if (!MONGODB_URI) {
  // Not thrown at import time: `next build` imports modules without env access.
  // `connectDB()` throws instead, which is where it actually matters.
  console.warn("[db] MONGODB_URI is not set — database calls will fail.");
}

function cache(): { connPromise: Promise<typeof mongoose> | null } {
  globalThis.__mongooseCache ??= { connPromise: null };
  return globalThis.__mongooseCache;
}

/**
 * Connect once and reuse. Safe to call from every route handler, service and
 * Server Component — concurrent callers share the same in-flight promise,
 * including its bounded retries on a transient connection failure.
 */
export async function connectDB(): Promise<typeof mongoose> {
  const store = cache();

  if (store.connPromise) return store.connPromise;

  if (!MONGODB_URI) {
    throw new Error(
      "MONGODB_URI is not configured. Copy .env.example to .env.local and set a MongoDB Atlas connection string.",
    );
  }

  const pending = (async () => {
    let lastError: unknown;
    // Start DNS preparation now so it can finish while the first SRV handshake runs.
    const fallbackPromise = resolveDirectFallbackUri(MONGODB_URI).catch(() => null);
    let fallbackUri: string | null | undefined;

    for (let attempt = 1; attempt <= CONNECT_ATTEMPTS; attempt++) {
      let uri = MONGODB_URI;
      if (attempt > 1) {
        // Reuse the prepared fallback if there is one; otherwise await the lookup once more.
        fallbackUri ??= await fallbackPromise;
        if (fallbackUri) uri = fallbackUri;
      }

      try {
        return await mongoose.connect(uri, {
          // Transactions require a replica set; Atlas provides one on every tier.
          bufferCommands: false,
          serverSelectionTimeoutMS: SERVER_SELECTION_TIMEOUT_MS,
        });
      } catch (error) {
        lastError = error;

        if (attempt < CONNECT_ATTEMPTS) {
          // Drop any half-built topology before retrying so the next selection is clean.
          const detail =
            error instanceof Error
              ? `${error.name}: ${error.message}`
              : String(error);
          console.warn(`[db] MongoDB connection attempt ${attempt} failed (${detail}); retrying.`);
          await mongoose.disconnect().catch(() => {});
          await sleep(RETRY_BASE_DELAY_MS * attempt);
        }
      }
    }

    throw lastError instanceof Error ? lastError : new Error("MongoDB connection failed.");
  })();

  store.connPromise = pending;

  try {
    return await pending;
  } catch (error) {
    // Clear the cache so the next attempt can retry instead of replaying a
    // permanently rejected promise.
    if (store.connPromise === pending) store.connPromise = null;
    throw error;
  }
}

/** Connection state without throwing — used by `/api/health`. */
export function isConnected(): boolean {
  return mongoose.connection.readyState === 1;
}

/** Test/dev helper: drops the cached connection so the next call reconnects. */
export async function disconnectDB(): Promise<void> {
  cache().connPromise = null;
  await mongoose.disconnect();
}

type TransactionOptions = {
  readConcern?: { level: "snapshot" | "local" | "majority" };
  writeConcern?: { w: "majority" | 1 };
  readPreference?: "primary" | "primaryPreferred";
  maxCommitTimeMS?: number;
};

/**
 * Run `fn` inside a MongoDB transaction.
 *
 * `session.withTransaction` retries automatically on `TransientTransactionError`
 * and aborts on a thrown error, so every write in a circulation step either
 * lands together or not at all. Sessions are always closed.
 */
export async function withTransaction<T>(
  fn: (session: ClientSession) => Promise<T>,
  options: TransactionOptions = {},
): Promise<T> {
  await connectDB();

  const session = await mongoose.startSession();
  try {
    let result: T | undefined;

    await session.withTransaction(async () => {
      result = await fn(session);
    }, {
      readConcern: { level: "snapshot" },
      writeConcern: { w: "majority" },
      readPreference: "primary",
      ...options,
    });

    // `withTransaction` only resolves after commit, so `result` is always set.
    return result as T;
  } finally {
    await session.endSession();
  }
}

export { mongoose };
export type { ClientSession };
