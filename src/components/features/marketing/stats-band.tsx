import { ChapterHead } from "@/components/features/marketing/chapter";
import type { LandingPolicy } from "@/components/features/marketing/policy";
import { cn } from "@/lib/utils";

/**
 * §01 — The collection in figures.
 *
 * The four live figures as the page's one full-bleed colour moment: deep forest
 * in both themes, with warm paper ink on it. The band tokens are fixed rather
 * than mapped to `primary`, because `primary` flips to a light sage at night
 * and would turn this into a bright mint slab.
 *
 * Every figure is read from `getPublicStats()` or from Settings, so nothing here
 * is invented for the layout. No count-up animation: the numbers are printed
 * when the page arrives.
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
      className="scroll-mt-24 border-b border-band-line bg-band text-band-foreground"
    >
      <div className="container-page py-16 md:py-20">
        <ChapterHead as="h2" number="01" tone="inverse">
          <span id="figures-heading">The collection in figures</span>
        </ChapterHead>

        <dl className="mt-10 grid grid-cols-2 gap-x-8 gap-y-8 md:mt-12 md:grid-cols-4 md:gap-x-0 md:gap-y-0">
          {rows.map((row, index) => (
            <div
              key={row.label}
              className={cn(
                index > 0 &&
                  "border-t border-band-line pt-6 md:border-t-0 md:border-l md:pt-0 md:pl-8",
              )}
            >
              <dt className="text-small text-band-muted">{row.label}</dt>
              <dd className="mt-2 font-display text-[clamp(2.5rem,5vw,4rem)] font-medium leading-none tracking-[-0.02em] tabular-nums">
                {row.figure}
              </dd>
              <p className="mt-2.5 max-w-[24ch] text-small text-band-muted">
                {row.note}
              </p>
            </div>
          ))}
        </dl>

        <p className="mt-10 border-t border-band-line pt-4 text-small text-band-muted">
          Figures read live from the circulation database.
        </p>
      </div>
    </section>
  );
}
