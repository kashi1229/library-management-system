import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ChapterHead } from "@/components/features/marketing/chapter";
import { buttonVariants } from "@/components/ui/button";
import { getPublicFigures } from "@/lib/services/public-stats";
import { ROUTES } from "@/lib/constants";
import { cn } from "@/lib/utils";
import type { PublicFigures } from "@/types";

const ROWS = [
  {
    key: "books",
    label: "Catalogued titles",
    note: "active titles on the shelves",
  },
  {
    key: "copies",
    label: "Copies owned",
    note: "across every title",
  },
  {
    key: "members",
    label: "Active members",
    note: "accounts able to borrow",
  },
  {
    key: "loansThisMonth",
    label: "Loans this month",
    note: "issued in the last 30 days",
  },
] as const satisfies ReadonlyArray<{
  key: keyof PublicFigures;
  label: string;
  note: string;
}>;

/**
 * Catalog colophon — "The collection in figures", the page's one full forest
 * band, in the landing's Front Matter voice.
 *
 * A server component reading `getPublicFigures()` under its own `<Suspense>`
 * boundary in `page.tsx`, so a slow count streams in after the catalog shell
 * and never delays the books. If the read fails the figures print an em dash
 * rather than a confident zero. `aria-busy` marks the fallback while the count
 * is still in flight.
 */
export async function CatalogColophon() {
  let figures: PublicFigures | null = null;
  try {
    figures = await getPublicFigures();
  } catch {
    figures = null;
  }

  return <ColophonBand figures={figures} />;
}

/** Streamed placeholder while the live figures resolve. */
export function CatalogColophonFallback() {
  return <ColophonBand loading />;
}

function ColophonBand({
  figures,
  loading = false,
}: {
  figures?: PublicFigures | null;
  loading?: boolean;
}) {
  return (
    <section
      id="catalog-figures"
      aria-labelledby="catalog-figures-heading"
      aria-busy={loading || undefined}
      className="grain relative scroll-mt-24 overflow-hidden rounded-[28px] border border-band-line bg-band text-band-foreground shadow-lift"
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-5 right-0 font-display text-[clamp(9rem,20vw,17rem)] leading-none font-light tracking-[-0.05em] text-band-foreground/[0.055] select-none md:-top-9 md:right-4"
      >
        02
      </span>

      <div className="relative px-5 py-10 sm:px-8 sm:py-12 md:px-12 md:py-14">
        <ChapterHead
          as="h2"
          number="02"
          tone="inverse"
          aside="Live totals · 30-day loan window"
        >
          <span id="catalog-figures-heading">The collection in figures</span>
        </ChapterHead>

        <dl className="mt-8 grid grid-cols-2 border-t border-band-line md:mt-10 md:grid-cols-4">
          {ROWS.map((row, index) => (
            <div
              key={row.key}
              className={cn(
                "min-w-0 py-6 md:py-8",
                index % 2 === 0 ? "pr-4 md:pr-6" : "pl-5 md:pl-8",
                index >= 2 && "border-t border-band-line md:border-t-0",
                index % 2 === 1 && "border-l border-band-line",
                index > 0 && "md:border-l md:pl-8",
                index === 0 && "md:pr-8 md:pl-0",
              )}
            >
              <dt className="text-small text-band-muted">{row.label}</dt>
              <dd className="mt-2.5 font-display text-[clamp(2.5rem,5vw,4.25rem)] leading-[0.9] font-light tracking-[-0.03em] tabular-nums">
                {loading ? (
                  <>
                    <span
                      aria-hidden="true"
                      className="inline-block h-[0.78em] w-16 animate-pulse rounded-md bg-band-foreground/10 align-middle motion-reduce:animate-none"
                    />
                    <span className="sr-only">Loading figure…</span>
                  </>
                ) : figures ? (
                  figures[row.key].toLocaleString("en-US")
                ) : (
                  <span aria-label="Unavailable">—</span>
                )}
              </dd>
              <p className="mt-2.5 max-w-[24ch] text-small text-band-muted">{row.note}</p>
            </div>
          ))}
        </dl>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-x-6 gap-y-4 border-t border-band-line pt-6 md:mt-10">
          <p className="text-small text-band-muted">
            Figures read live from the circulation database.
          </p>
          <Link
            href={ROUTES.catalog}
            className={cn(
              buttonVariants({ variant: "outline", size: "md" }),
              "rounded-full border-band-foreground/25 bg-transparent text-band-foreground hover:border-band-foreground/45 hover:bg-band-foreground/10 hover:text-band-foreground focus-visible:ring-band-foreground/45",
            )}
          >
            Browse all titles
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
