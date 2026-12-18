import type { SettingDoc } from "@/types";

/**
 * The slice of library policy the landing page states out loud.
 *
 * Every value here is read from the Settings singleton on the server and passed
 * down as props — the page never prints a policy number of its own. The landing
 * is the first place a visitor meets the loan period, the renewal allowance and
 * the hold window, so a hardcoded "48h" here would be the most visible way for
 * the site to disagree with the desk.
 */
export type LandingPolicy = {
  loanPeriodDays: number;
  maxRenewals: number;
  renewalExtensionDays: number;
  reservationHoldHours: number;
};

/**
 * Mirrors `SETTINGS_DEFAULTS` in `lib/services/settings.ts`.
 *
 * Kept as a local literal rather than importing the settings service: this
 * module is imported by presentational sections, and the service module is
 * `server-only` and pulls in the Mongoose models. The values are the documented
 * defaults from `data-model.md`, used only when the settings read itself fails.
 */
export const DEFAULT_LANDING_POLICY: LandingPolicy = {
  loanPeriodDays: 14,
  maxRenewals: 2,
  renewalExtensionDays: 7,
  reservationHoldHours: 48,
};

/**
 * Narrow the settings document (or a failed read) to the four published values.
 * A partial object is tolerated so a caller can pass a test fixture without
 * inventing every field; anything missing falls back to the documented default.
 */
export function toLandingPolicy(
  settings: Partial<Pick<SettingDoc, keyof LandingPolicy>> | null,
): LandingPolicy {
  return {
    loanPeriodDays: settings?.loanPeriodDays ?? DEFAULT_LANDING_POLICY.loanPeriodDays,
    maxRenewals: settings?.maxRenewals ?? DEFAULT_LANDING_POLICY.maxRenewals,
    renewalExtensionDays:
      settings?.renewalExtensionDays ?? DEFAULT_LANDING_POLICY.renewalExtensionDays,
    reservationHoldHours:
      settings?.reservationHoldHours ?? DEFAULT_LANDING_POLICY.reservationHoldHours,
  };
}
