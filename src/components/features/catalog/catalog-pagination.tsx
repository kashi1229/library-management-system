"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { CatalogFilters } from "@/hooks/use-catalog-filters";

/**
 * Catalog pagination (F5).
 *
 * Page numbers (with ellipses for long runs) appear from `sm` up; phones keep
 * the compact Previous/Next pair plus the "Page X of Y" readout. Page 1 omits
 * the `page` parameter so the clean catalog URL stays canonical. After a page
 * change the results section scrolls back into view — smoothly unless the
 * reader asked for reduced motion.
 */
export function CatalogPagination({
  filters,
  page,
  totalPages,
  reduced = false,
  className,
}: {
  filters: CatalogFilters;
  page: number;
  totalPages: number;
  reduced?: boolean;
  className?: string;
}) {
  if (totalPages <= 1) return null;

  const go = (next: number) => {
    const target = Math.max(1, Math.min(totalPages, next));
    if (target === page) return;

    filters.set(
      { page: target === 1 ? undefined : String(target) },
      { resetPage: false },
    );

    requestAnimationFrame(() => {
      document.getElementById("catalog-results")?.scrollIntoView({
        behavior: reduced ? "auto" : "smooth",
        block: "start",
      });
    });
  };

  const pages = pageList(page, totalPages);

  return (
    <nav
      aria-label="Catalog pagination"
      className={cn(
        "mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-6",
        className,
      )}
    >
      <p className="text-small text-muted-foreground">
        Page{" "}
        <span className="font-mono tabular-nums text-foreground">{page}</span> of{" "}
        <span className="font-mono tabular-nums">{totalPages}</span>
      </p>

      <div className="flex items-center gap-2">
        <Button
          type="button"
          variant="outline"
          size="sm"
          disabled={page <= 1}
          onClick={() => go(page - 1)}
          aria-label="Previous page"
          className="min-w-10 rounded-full"
        >
          <ChevronLeft className="size-4" aria-hidden="true" />
          <span className="hidden sm:inline">Previous</span>
        </Button>

        <ul className="hidden items-center gap-1 sm:flex">
          {pages.map((item, index) =>
            item === "gap" ? (
              <li
                key={`gap-${index}`}
                aria-hidden="true"
                className="px-1 font-mono text-caption text-muted-foreground"
              >
                …
              </li>
            ) : (
              <li key={item}>
                <Button
                  type="button"
                  variant={item === page ? "default" : "ghost"}
                  size="icon-sm"
                  onClick={() => go(item)}
                  aria-label={`Page ${item}`}
                  aria-current={item === page ? "page" : undefined}
                  className={cn(
                    "rounded-full font-mono text-caption tabular-nums",
                    item === page
                      ? "bg-foreground text-background hover:bg-foreground"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {item}
                </Button>
              </li>
            ),
          )}
        </ul>

        <Button
          type="button"
          variant="outline"
          size="sm"
          disabled={page >= totalPages}
          onClick={() => go(page + 1)}
          aria-label="Next page"
          className="min-w-10 rounded-full"
        >
          <span className="hidden sm:inline">Next</span>
          <ChevronRight className="size-4" aria-hidden="true" />
        </Button>
      </div>
    </nav>
  );
}

/** 1 … 4 5 6 … 12 — compact numbered pages with a single-ellipsis gap marker. */
function pageList(page: number, totalPages: number): Array<number | "gap"> {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, index) => index + 1);
  }

  const wanted = new Set<number>([1, totalPages, page - 1, page, page + 1]);
  const sorted = [...wanted]
    .filter((value) => value >= 1 && value <= totalPages)
    .sort((a, b) => a - b);

  const result: Array<number | "gap"> = [];
  let previous = 0;
  for (const value of sorted) {
    if (previous !== 0 && value - previous > 1) result.push("gap");
    result.push(value);
    previous = value;
  }
  return result;
}
