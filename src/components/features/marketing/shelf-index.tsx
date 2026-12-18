import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { ChapterHead } from "@/components/features/marketing/chapter";
import { CATEGORY_COLOR_CLASS, ROUTES } from "@/lib/constants";
import { cn } from "@/lib/utils";
import type { CategorySummary } from "@/types";

/**
 * §02 — The shelves.
 *
 * A split grid: the statement and its route out on the left, the disciplines as
 * a typographic index on the right — numeral, colour chip, serif shelf name,
 * title count, and a quiet arrow. Each row is a whole 64px link. No cards and
 * no tiles: the density comes from the hairlines and the numbers.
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
      className="scroll-mt-24 border-b border-border py-20 md:py-28"
    >
      <div className="container-page">
        <ChapterHead number="02">The shelves</ChapterHead>

        <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
          <div>
            <h2
              id="shelves-heading"
              className="max-w-sm text-balance font-display text-3xl font-medium leading-[1.1] tracking-[-0.015em] text-foreground sm:text-4xl"
            >
              Browse by shelf
            </h2>
            <p className="mt-4 max-w-sm text-pretty text-body text-muted-foreground">
              Every shelf opens the catalog filtered to its discipline.
            </p>
            <Link
              href={ROUTES.catalog}
              className="group mt-6 inline-flex min-h-11 items-center gap-1.5 rounded-sm text-small font-medium text-accent-ink underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/45"
            >
              Open the full catalog
              <ArrowRight
                aria-hidden="true"
                className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transform-none"
              />
            </Link>
          </div>

          <ul className="border-t border-border">
            {categories.map((category, index) => (
              <li key={category._id}>
                <Link
                  href={`${ROUTES.catalog}?category=${category._id}`}
                  className="group flex min-h-16 items-center gap-4 border-b border-border py-4 transition-colors hover:bg-muted/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/45 focus-visible:ring-inset"
                >
                  <span
                    aria-hidden="true"
                    className="w-6 shrink-0 font-mono text-caption tabular-nums text-muted-foreground"
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span
                    aria-hidden="true"
                    className={cn(
                      "size-2.5 shrink-0 rounded-full",
                      CATEGORY_COLOR_CLASS[category.color].bg,
                    )}
                  />
                  <h3 className="min-w-0 flex-1 truncate font-display text-xl font-medium tracking-normal text-foreground group-hover:underline group-hover:decoration-border group-hover:underline-offset-4">
                    {category.name}
                  </h3>
                  <span className="shrink-0 text-small tabular-nums text-muted-foreground">
                    {category.bookCount}{" "}
                    {category.bookCount === 1 ? "title" : "titles"}
                  </span>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="size-4 shrink-0 text-muted-foreground transition-colors group-hover:text-foreground"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {hidden > 0 ? (
          <p className="mt-5 text-small text-muted-foreground">
            Showing {categories.length} of {total} shelves. The rest are in the
            catalog.
          </p>
        ) : null}
      </div>
    </section>
  );
}
