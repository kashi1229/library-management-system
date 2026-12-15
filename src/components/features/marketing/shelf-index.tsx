import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { ChapterHead } from "@/components/features/marketing/chapter";
import { CATEGORY_COLOR_CLASS, ROUTES } from "@/lib/constants";
import { cn } from "@/lib/utils";
import type { CategorySummary } from "@/types";

/**
 * §02 — The shelves (spec 23).
 *
 * A split grid: the serif statement and its route out on the left, the
 * disciplines as a numbered index on the right — numeral, colour sticker,
 * serif shelf name, mono volume count — bounded by hairlines, each row a
 * whole 56px link. No cards, no tiles: the index is typographic, and the
 * density comes from the rules and the numbers, not from boxes.
 */
export function ShelfIndex({
  categories,
  hidden,
}: {
  categories: CategorySummary[];
  hidden: number;
}) {
  if (categories.length === 0) return null;

  const total = categories.length + hidden;

  return (
    <section
      id="shelves"
      aria-labelledby="shelves-heading"
      className="scroll-mt-24 border-b border-border py-14 md:py-20"
    >
      <div className="container-page">
        <ChapterHead number="02">The shelves</ChapterHead>

        <div className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-14">
          <div className="lg:pt-2">
            <h2
              id="shelves-heading"
              className="max-w-sm text-balance font-display text-3xl font-semibold leading-[1.05] tracking-[-0.025em] text-foreground sm:text-4xl"
            >
              Browse by shelf
            </h2>
            <p className="mt-4 max-w-sm text-pretty text-small text-muted-foreground">
              Every shelf opens the catalog pre-filtered to its discipline.
            </p>
            <Link
              href={ROUTES.catalog}
              className="group mt-6 inline-flex min-h-11 items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-accent-ink underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/45"
            >
              <span>Open the catalog</span>
              <ArrowRight
                aria-hidden="true"
                className="size-3.5 transition-transform duration-200 group-hover:translate-x-1"
              />
            </Link>
          </div>

          <ul className="border-t border-border">
            {categories.map((category, index) => (
              <li key={category._id} className="border-b border-border/70">
                <Link
                  href={`${ROUTES.catalog}?category=${category._id}`}
                  className="group flex min-h-14 items-baseline gap-4 py-3.5 pr-1 transition-colors hover:bg-muted/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/45 focus-visible:ring-inset"
                >
                  <span
                    aria-hidden="true"
                    className="shrink-0 self-center font-mono text-[11px] font-semibold tabular-nums text-muted-foreground/70"
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span
                    aria-hidden="true"
                    className={cn(
                      "size-2.5 shrink-0 self-center rounded-[2px]",
                      CATEGORY_COLOR_CLASS[category.color].bg,
                    )}
                  />
                  <h3 className="min-w-0 truncate font-display text-lg font-semibold tracking-[-0.015em] text-foreground group-hover:decoration-accent/60 group-hover:underline group-hover:underline-offset-4">
                    {category.name}
                  </h3>
                  <span className="shrink-0 font-mono text-[13px] tabular-nums text-muted-foreground">
                    {category.bookCount}{" "}
                    {category.bookCount === 1 ? "vol" : "vols"}
                  </span>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="size-3.5 shrink-0 self-center text-accent opacity-0 transition-all duration-200 group-hover:translate-x-0.5 group-hover:opacity-100"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {hidden > 0 ? (
          <p className="mt-5 text-right font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground">
            {categories.length} of {total} shelves shown · the rest live in the
            catalog
          </p>
        ) : null}
      </div>
    </section>
  );
}
