import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { ChapterHead } from "@/components/features/marketing/chapter";
import { CATEGORY_COLOR_CLASS, ROUTES } from "@/lib/constants";
import { cn } from "@/lib/utils";
import type { CategorySummary } from "@/types";

/**
 * §02 — The shelves.
 *
 * A split grid: the statement and its pill route out on the left, the
 * disciplines as a larger typographic index on the right — numeral, coloured
 * vertical tab, serif shelf name, title count, and an arrow disc that fills on
 * hover. Each row is a whole tall link; density comes from hairlines and type.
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
      className="scroll-mt-24 border-b border-border py-20 md:py-28 lg:py-32"
    >
      <div className="container-page">
        <ChapterHead number="02" aside="Browse by discipline">
          The shelves
        </ChapterHead>

        <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
          <div data-reveal className="lg:sticky lg:top-24 lg:self-start">
            <h2
              id="shelves-heading"
              className="max-w-sm text-balance font-display text-4xl font-medium leading-[1.04] tracking-[-0.025em] text-foreground sm:text-5xl"
            >
              Browse by shelf
            </h2>
            <p className="mt-4 max-w-sm text-pretty text-body text-muted-foreground">
              Every shelf opens the catalog filtered to its discipline.
            </p>
            <Link
              href={ROUTES.catalog}
              className="group mt-7 inline-flex h-12 items-center gap-2 rounded-full bg-primary pr-1.5 pl-5 text-small font-medium text-primary-foreground shadow-soft transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/45 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              Open the full catalog
              <span
                aria-hidden="true"
                className="grid size-9 place-items-center rounded-full bg-primary-foreground/15 transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transform-none"
              >
                <ArrowRight className="size-4" />
              </span>
            </Link>
          </div>

          <ul data-reveal className="reveal-d1 border-t border-border">
            {categories.map((category, index) => (
              <li key={category._id}>
                <Link
                  href={`${ROUTES.catalog}?category=${category._id}`}
                  className="group relative flex min-h-[4.75rem] items-center gap-4 border-b border-border py-5 pr-1 pl-4 transition-colors hover:bg-muted/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/45 focus-visible:ring-inset md:min-h-[5.5rem] md:gap-5 md:pl-5"
                >
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute top-1/2 left-0 h-5 w-1 -translate-y-1/2 rounded-full transition-[height] duration-300 group-hover:h-[62%]",
                      CATEGORY_COLOR_CLASS[category.color].bg,
                    )}
                  />
                  <span
                    aria-hidden="true"
                    className="w-6 shrink-0 font-mono text-caption tabular-nums text-muted-foreground"
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="min-w-0 flex-1 truncate font-display text-2xl font-medium tracking-[-0.015em] text-foreground md:text-3xl">
                    {category.name}
                  </h3>
                  <span className="shrink-0 text-small tabular-nums text-muted-foreground transition-colors group-hover:text-foreground">
                    {category.bookCount}{" "}
                    {category.bookCount === 1 ? "title" : "titles"}
                  </span>
                  <span
                    aria-hidden="true"
                    className="grid size-10 shrink-0 place-items-center rounded-full border border-border text-muted-foreground transition-colors duration-200 group-hover:border-foreground group-hover:bg-foreground group-hover:text-background"
                  >
                    <ArrowUpRight
                      strokeWidth={1.75}
                      className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transform-none"
                    />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {hidden > 0 ? (
          <p className="mt-5 font-mono text-caption text-muted-foreground">
            Showing {categories.length} of {total} shelves. The rest are in the
            catalog.
          </p>
        ) : null}
      </div>
    </section>
  );
}
