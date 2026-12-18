import { ChapterHead } from "@/components/features/marketing/chapter";
import type { LandingPolicy } from "@/components/features/marketing/policy";
import { cn } from "@/lib/utils";

/**
 * §01 — The collection in figures.
 *
 * The four live figures as the page's one full-bleed colour moment: deep forest
 * in both themes, with warm paper ink on it and a fine grain over the cloth.
 * The band tokens are fixed rather than mapped to `primary`, because `primary`
 * flips to a light sage at night and would turn this into a bright mint slab.
 *
 * Every figure is read from `getPublicStats()` or from Settings, so nothing here
 * is invented for the layout. No count-up animation: the numbers are printed
 * when the page arrives in light Fraunces numerals.
 */
export function StatsBand({
  books,
  copies,
  members,
  loansThisMonth,
  policy,
}: {
  books: number;
  copies: number;
  members: number;
  loansThisMonth: number;
  policy: LandingPolicy;
}) {
  const rows = [
    {
      label: "Catalogued titles",
      figure: books.toLocaleString("en-US"),
      note: `${copies.toLocaleString("en-US")} copies in the collection`,
    },
    {
      label: "Registered members",
      figure: members.toLocaleString("en-US"),
      note: "active member accounts",
    },
    {
      label: "Loans this month",
      figure: loansThisMonth.toLocaleString("en-US"),
      note: "issued in the last 30 days",
    },
    {
      label: "Hold pickup window",
      figure: `${policy.reservationHoldHours}h`,
      note: "a ready hold waits this long",
    },
  ];

  return (
    <section
      id="figures"
      aria-labelledby="figures-heading"
      className="grain relative scroll-mt-24 overflow-hidden border-b border-band-line bg-band text-band-foreground"
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-8 right-1 font-display text-[clamp(12rem,26vw,24rem)] leading-none font-light tracking-[-0.05em] text-band-foreground/[0.055] select-none md:-top-16 md:right-8"
      >
        01
      </span>

      <div className="container-page relative py-16 md:py-24">
        <div data-reveal>
          <ChapterHead
            as="h2"
            number="01"
            tone="inverse"
            aside="Live totals · 30-day loan window"
          >
            <span id="figures-heading">The collection in figures</span>
          </ChapterHead>
        </div>

        <dl className="mt-10 grid grid-cols-2 border-t border-band-line md:mt-14 md:grid-cols-4">
          {rows.map((row, index) => (
            <div
              key={row.label}
              data-reveal
              className={cn(
                "min-w-0 py-7 md:py-10",
                index % 2 === 0 ? "pr-4 md:pr-6" : "pl-5 md:pl-8",
                index >= 2 && "border-t border-band-line md:border-t-0",
                index % 2 === 1 && "border-l border-band-line",
                index > 0 && "md:border-l md:pl-8",
                index === 0 && "md:pr-8 md:pl-0",
              )}
            >
              <dt className="text-small text-band-muted">{row.label}</dt>
              <dd className="mt-3 font-display text-[clamp(3.25rem,6vw,5.5rem)] leading-[0.9] font-light tracking-[-0.03em] tabular-nums">
                {row.figure}
              </dd>
              <p className="mt-3 max-w-[24ch] text-small text-band-muted">
                {row.note}
              </p>
            </div>
          ))}
        </dl>

        <p
          data-reveal
          className="mt-10 border-t border-band-line pt-4 text-small text-band-muted"
        >
          Figures read live from the circulation database.
        </p>
      </div>
    </section>
  );
}
