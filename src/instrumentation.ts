/**
 * Server startup hook.
 *
 * Opening the MongoDB connection while the dev server is still compiling routes (or as a
 * production server boots) means the first request finds the pool connecting or ready instead
 * of paying the Atlas handshake itself — the cold-start reason the landing page used to render
 * empty stats until a login had connected the database.
 *
 * Deliberately not awaited: a slow or unavailable database must not stop the server from
 * becoming ready, and every request path still calls `connectDB()` before its reads (which
 * shares the same in-flight promise and bounded retries).
 */
export async function register() {
  if (
    process.env.NEXT_RUNTIME !== "nodejs" ||
    process.env.NEXT_PHASE === "phase-production-build"
  ) {
    return;
  }

  const { connectDB } = await import("./lib/db");
  void connectDB().catch((error: unknown) => {
    console.warn(
      "[db] Startup connection failed; requests will retry.",
      error instanceof Error ? error.message : error,
    );
  });
}
