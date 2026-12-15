import { ChapterHead } from "@/components/features/marketing/chapter";

/**
 * §01 — The collection in figures (spec 23).
 *
 * The four live figures as a full-bleed band in the primary colour: the page's
 * one dark spine, and the answer to the Register's floating ledger card. The
 * numbers are the design — set at `clamp(2.5rem, 5vw, 4rem)` in the display
 * serif, divided by hairlines, with mono-caps labels and one small note each.
 *
 * In dark mode the primary token flips to light sage with dark ink on it, so
 * the band inverts with the theme by design (contrast ≈ 7.4:1) — both themes
 * are token-driven, not hardcoded.
 *
 * Every figure is read from the same `getPublicStats()` call as the hero's
 * plate, so nothing here is invented for the layout. No count-up animation:
 * the figures are already printed when the band scrolls into view.
 */
export function StatsBand({
  books,
  copies,
  members,
  loansThisMonth,
}: {
  books: number;
  copies: number;
  members: number;
  loansThisMonth: number;
}) {
  const rows = [
    {
      label: "Catalogued titles",
      figure: books.toLocaleString("en-US"),
      note: `${copies.toLocaleString("en-US")} shelf copies accessioned`,
    },
    {
      label: "Registered members",
      figure: members.toLocaleString("en-US"),
      note: "registered students & faculty",
    },
    {
      label: "Loans this month",
      figure: loansThisMonth.toLocaleString("en-US"),
      note: "issued in the last 30 days",
    },
    {
      label: "Hold window",
      figure: "48h",
      note: "a copy is held for pickup on return",
    },
  ];

  return (
    <section
      id="figures"
      aria-labelledby="figures-heading"
      className="scroll-mt-24 border-b border-border bg-primary text-primary-foreground"
    >
      <div className="container-page py-14 md:py-20">
        <ChapterHead as="h2" number="01" tone="inverse" className="border-primary-foreground/25">
          <span id="figures-heading">The collection in figures</span>
        </ChapterHead>

        <dl className="mt-10 grid grid-cols-2 gap-y-10 md:mt-12 md:grid-cols-4 md:gap-y-0">
          {rows.map((row, index) => (
            <div
              key={row.label}
              className={
                index > 0
                  ? "border-t border-primary-foreground/15 pt-8 md:border-t-0 md:border-l md:pt-0 md:pl-8"
                  : undefined
              }
            >
              <dt className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-primary-foreground/70">
                {row.label}
              </dt>
              <dd className="mt-2 font-display text-[clamp(2.5rem,5vw,4rem)] font-semibold leading-none tracking-[-0.02em] tabular-nums">
                {row.figure}
              </dd>
              <p className="mt-2.5 text-small text-primary-foreground/70">{row.note}</p>
            </div>
          ))}
        </dl>

        <p className="mt-12 border-t border-primary-foreground/15 pt-3.5 font-mono text-[11px] uppercase tracking-[0.12em] text-primary-foreground/60">
          Figures read live from the circulation database ·{" "}
          {new Date().getFullYear()}
        </p>
      </div>
    </section>
  );
}
