import { ChapterHead } from "@/components/features/marketing/chapter";

/**
 * §05 — The system: what keeps the desk honest (spec 23).
 *
 * Four entries as a spec sheet on a hairline grid — the terms on the left are
 * the real ones: the transactions are atomic, the theme is WCAG 2.2 AA, the
 * covers are `f_auto,q_auto`, the exports are RFC 4180. No accordion, no
 * chevrons, no cursor spotlight, no glow: the facts sit in four cells divided
 * by hairlines, and the section hydrates nothing at all.
 */
const ENTRIES = [
  {
    term: "Atomic",
    title: "The ledger cannot lie",
    body: "Every issue, return and queue promotion runs inside one database transaction. A book cannot be issued past its stock, and a copy promised to a hold cannot be issued to anyone else — the invariants belong to the database, not to the interface.",
  },
  {
    term: "WCAG 2.2 AA",
    title: "Paper that everyone can read",
    body: "The theme is token-built with measured contrast on every surface, parchment and charcoal alike. Focus rings, 40px touch targets and complete keyboard paths are part of the system, not a pass at the end.",
  },
  {
    term: "f_auto, q_auto",
    title: "Covers that carry their own weight",
    body: "Cover uploads are signed and served through a CDN that picks format and quality per browser. Where no cover exists, a typographic plate is generated from the shelf's colour — never a broken image.",
  },
  {
    term: "RFC 4180",
    title: "Reports you can hand to the bursar",
    body: "Circulation velocity, category breakdowns and the fine ledger aggregate live, and export to standards-compliant CSV with formula injection defused. The numbers arrive the way spreadsheets expect them.",
  },
] as const;

export function SystemIndex() {
  return (
    <section
      aria-labelledby="system-heading"
      className="border-b border-border py-14 md:py-20"
    >
      <div className="container-page">
        <ChapterHead number="05">The system</ChapterHead>

        <div className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-14">
          <div className="lg:pt-2">
            <h2
              id="system-heading"
              className="max-w-sm text-balance font-display text-3xl font-semibold leading-[1.05] tracking-[-0.025em] text-foreground sm:text-4xl"
            >
              What keeps the desk honest
            </h2>
            <p className="mt-4 max-w-sm text-pretty text-small text-muted-foreground">
              The guarantees under the interface, in the vocabulary they are
              actually implemented with.
            </p>
          </div>

          <ul className="grid gap-px border-y border-border bg-border sm:grid-cols-2">
            {ENTRIES.map((entry) => (
              <li key={entry.term} className="bg-background p-6 sm:p-8">
                <p className="font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-accent-ink">
                  {entry.term}
                </p>
                <h3 className="mt-3.5 font-display text-h3 font-semibold tracking-[-0.02em] text-foreground">
                  {entry.title}
                </h3>
                <p className="mt-3 max-w-prose text-pretty text-small leading-relaxed text-muted-foreground">
                  {entry.body}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
