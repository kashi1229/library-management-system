import "server-only";
import { connectDB } from "@/lib/db";
import { Setting } from "@/models";
import type { Actor, SettingDoc } from "@/types";

/**
 * Library policy singleton accessor.
 *
 * Every threshold in `architecture.md` §Business Rules is read here at runtime
 * (invariant 7 — never hard-coded). Values are cached in memory for 30 seconds
 * so a dashboard request does not re-query on every rule check; `updateSettings`
 * and `invalidateSettings()` drop the cache immediately.
 */

const CACHE_TTL_MS = 30_000;
const SINGLETON_KEY = "global";

/** Field defaults from `data-model.md`; also the first-run seed. */
export const SETTINGS_DEFAULTS = {
  libraryName: "Athenaeum",
  contactEmail: null,
  loanPeriodDays: 14,
  maxActiveLoans: 5,
  maxRenewals: 2,
  renewalExtensionDays: 7,
  finePerDay: 5,
  maxFinePerLoan: 250,
  fineBlockThreshold: 100,
  reservationHoldHours: 48,
  maxReservationsPerMember: 3,
  currencyCode: "USD",
  currencySymbol: "$",
  lastMaintenanceAt: null,
} as const;

type Cached = { value: SettingDoc; expiresAt: number };

let cache: Cached | null = null;
let inFlight: Promise<SettingDoc> | null = null;
/** Bumped on invalidation so an older in-flight read cannot repopulate a newer cache. */
let generation = 0;

/**
 * Read the policy singleton, creating it with defaults on first call.
 * Callers get the same object shape on every hit thanks to the cache.
 *
 * Concurrent cold callers (marketing layout, footer, landing page) share the same in-flight
 * promise, so the first visit performs one upsert read rather than racing itself.
 */
export async function getSettings(): Promise<SettingDoc> {
  const now = Date.now();
  if (cache && cache.expiresAt > now) return cache.value;
  if (inFlight) return inFlight;

  const readGeneration = generation;
  const pending = (async () => {
    await connectDB();

    // `upsert` means the very first read seeds the singleton, so no migration
    // step or seed run is required before the app is usable.
    const settings = await Setting.findOneAndUpdate(
      { key: SINGLETON_KEY },
      { $setOnInsert: { key: SINGLETON_KEY, ...SETTINGS_DEFAULTS } },
      { upsert: true, returnDocument: "after", setDefaultsOnInsert: true, lean: true },
    ).lean<SettingDoc>();

    if (!settings) {
      throw new Error("Settings singleton could not be read or created.");
    }

    if (readGeneration === generation) {
      cache = { value: settings, expiresAt: Date.now() + CACHE_TTL_MS };
    }
    return settings;
  })();

  inFlight = pending;
  try {
    return await pending;
  } finally {
    if (inFlight === pending) inFlight = null;
  }
}

/** Drop the cache. Called after any write, and by tests. */
export function invalidateSettings(): void {
  cache = null;
  inFlight = null;
  generation += 1;
}

import { logAudit } from "@/lib/services/audit";
import { updateSettingsSchema, type UpdateSettingsInput } from "@/lib/validators/settings";

/**
 * Partial update of the policy singleton (Unit 19).
 *
 * Validates with Zod, updates the global singleton, busts the in-memory cache,
 * and writes an audit log entry listing the changed keys.
 */
export async function updateSettings(
  patch: UpdateSettingsInput,
  actor: Actor,
): Promise<SettingDoc> {
  const validated = updateSettingsSchema.parse(patch);

  // Read current settings to compare changed keys for audit
  const current = await getSettings();

  const changedKeys: Record<string, { from: unknown; to: unknown }> = {};
  for (const [key, value] of Object.entries(validated)) {
    if (value !== undefined) {
      const currentVal = (current as unknown as Record<string, unknown>)[key];
      if (currentVal !== value) {
        changedKeys[key] = { from: currentVal, to: value };
      }
    }
  }

  const updated = await Setting.findOneAndUpdate(
    { key: SINGLETON_KEY },
    { $set: validated },
    { returnDocument: "after", runValidators: true, lean: true },
  ).lean<SettingDoc>();

  if (!updated) {
    throw new Error("Failed to update settings singleton.");
  }

  // Immediately invalidate in-memory cache
  invalidateSettings();

  if (Object.keys(changedKeys).length > 0) {
    const keysSummary = Object.keys(changedKeys).join(", ");
    await logAudit({
      actor,
      action: "settings.update",
      entityType: "Setting",
      entityId: updated._id,
      summary: `Updated library settings (${keysSummary})`,
      meta: { changes: changedKeys },
    });
  }

  return updated;
}

/** The safe subset exposed to anonymous visitors by `GET /api/settings/public`. */
export type PublicSettings = Pick<
  SettingDoc,
  | "libraryName"
  | "loanPeriodDays"
  | "maxActiveLoans"
  | "maxRenewals"
  | "renewalExtensionDays"
  | "finePerDay"
  | "currencySymbol"
  | "reservationHoldHours"
>;

export async function getPublicSettings(): Promise<PublicSettings> {
  const s = await getSettings();
  return {
    libraryName: s.libraryName,
    loanPeriodDays: s.loanPeriodDays,
    maxActiveLoans: s.maxActiveLoans,
    maxRenewals: s.maxRenewals,
    // A member pressing Renew needs to know how many days they are buying, and the card
    // previews the new due date optimistically before the server confirms it.
    renewalExtensionDays: s.renewalExtensionDays,
    finePerDay: s.finePerDay,
    currencySymbol: s.currencySymbol,
    reservationHoldHours: s.reservationHoldHours,
  };
}
