"use client";

import type { ReactNode } from "react";
import { LayoutGrid, List, RotateCcw, Search, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { BOOK_SORT_LABELS, CATEGORY_COLOR_CLASS, type CategoryColor } from "@/lib/constants";
import { PUBLIC_BOOK_SORTS, type PublicBookSort } from "@/lib/validators/book";
import type { CatalogFacets } from "@/types";
import type { CatalogFilters } from "@/hooks/use-catalog-filters";

/** How results are laid out. Persisted locally, never in the URL. */
export type CatalogView = "grid" | "list";

type ActiveChip = {
  key: string;
  label: string;
  dot?: string;
  onRemove: () => void;
};

/**
 * Result count, view toggle, sort and the active-filter receipt (F5).
 *
 * The count is `aria-live`, so a screen-reader user hears the result set
 * change after every filter. Each active filter renders as its own removable
 * pill — the visual answer to "why am I seeing only four books?" — with the
 * category's accent dot carried over from the shelf rail. The mobile filter
 * trigger arrives through `filterTrigger`, so the sheet stays owned by the
 * browser while the toolbar controls its placement.
 */
export function CatalogToolbar({
  filters,
  facets,
  total,
  loading,
  view,
  onViewChange,
  filterTrigger,
  className,
}: {
  filters: CatalogFilters;
  facets: CatalogFacets;
  total: number;
  loading: boolean;
  view: CatalogView;
  onViewChange: (view: CatalogView) => void;
  /** Mobile filter-sheet trigger, rendered inline with the view controls. */
  filterTrigger?: ReactNode;
  className?: string;
}) {
  const chips: ActiveChip[] = [];

  if (filters.q) {
    chips.push({
      key: "q",
      label: `“${filters.q}”`,
      onRemove: filters.clearSearch,
    });
  }
  if (filters.category) {
    const category = facets.categories.find((item) => item._id === filters.category);
    chips.push({
      key: "category",
      label: category?.name ?? "Category",
      dot: category ? CATEGORY_COLOR_CLASS[category.color as CategoryColor].bg : undefined,
      onRemove: () => filters.set({ category: undefined }),
    });
  }
  if (filters.language) {
    chips.push({
      key: "language",
      label: filters.language,
      onRemove: () => filters.set({ language: undefined }),
    });
  }
  if (filters.availability === "available") {
    chips.push({
      key: "availability",
      label: "Available now",
      onRemove: () => filters.set({ availability: undefined }),
    });
  }
  if (filters.yearFrom !== undefined || filters.yearTo !== undefined) {
    const label =
      filters.yearFrom !== undefined && filters.yearTo !== undefined
        ? `${filters.yearFrom}–${filters.yearTo}`
        : filters.yearFrom !== undefined
          ? `From ${filters.yearFrom}`
          : `Up to ${filters.yearTo}`;
    chips.push({
      key: "year",
      label,
      onRemove: () => filters.set({ yearFrom: undefined, yearTo: undefined }),
    });
  }
  if (filters.sort !== "newest") {
    chips.push({
      key: "sort",
      label: BOOK_SORT_LABELS[filters.sort],
      onRemove: () => filters.set({ sort: undefined }),
    });
  }

  const nextView: CatalogView = view === "grid" ? "list" : "grid";

  return (
    <div className={cn("space-y-3 border-b border-border pb-4", className)}>
      {/*
        On phones the count keeps its own line and the controls span the row
        below (Filters left, layout + sort right); from `sm` up everything sits
        on one line. That stays deterministic at 360px even with the active
        count on the Filters trigger or the longest sort label ("Most borrowed").
      */}
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
        <p aria-live="polite" className="text-small text-muted-foreground">
          {loading ? (
            "Searching the shelves…"
          ) : (
            <>
              <span className="font-mono text-body font-medium tabular-nums text-foreground">
                {total}
              </span>{" "}
              {total === 1 ? "title" : "titles"}
            </>
          )}
        </p>

        <div className="flex w-full items-center gap-2 sm:ms-auto sm:w-auto">
          {filterTrigger}

          <div className="ms-auto flex items-center gap-2 sm:ms-0">
            <div
              role="group"
              aria-label="Result layout"
              className="hidden items-center gap-0.5 rounded-full border border-border bg-surface p-0.5 sm:flex"
            >
              <ViewButton
                active={view === "grid"}
                label="Grid"
                onClick={() => onViewChange("grid")}
                icon={<LayoutGrid className="size-4" aria-hidden="true" />}
              />
              <ViewButton
                active={view === "list"}
                label="List"
                onClick={() => onViewChange("list")}
                icon={<List className="size-4" aria-hidden="true" />}
              />
            </div>

            <Button
              type="button"
              variant="outline"
              size="icon-sm"
              onClick={() => onViewChange(nextView)}
              aria-label={`Switch to ${nextView} view`}
              title={`Switch to ${nextView} view`}
              className="rounded-full sm:hidden"
            >
              {view === "grid" ? (
                <List className="size-4" aria-hidden="true" />
              ) : (
                <LayoutGrid className="size-4" aria-hidden="true" />
              )}
            </Button>

            <Select
              value={filters.sort}
              onValueChange={(value) =>
                filters.set({
                  sort: value === "newest" ? undefined : (value as PublicBookSort),
                })
              }
            >
              <SelectTrigger
                className="h-10 w-auto max-w-[10rem] rounded-full px-2.5 data-[size=default]:h-10 sm:w-44 sm:max-w-none sm:px-3"
                aria-label="Sort results"
              >
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {PUBLIC_BOOK_SORTS.map((option) => (
                  <SelectItem key={option} value={option}>
                    {BOOK_SORT_LABELS[option]}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      {chips.length > 0 ? (
        <div className="flex flex-wrap items-center gap-2">
          {chips.map((chip) => (
            <button
              key={chip.key}
              type="button"
              onClick={chip.onRemove}
              aria-label={`Remove ${chip.label} filter`}
              className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-border bg-surface px-3 text-caption text-foreground transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring/45 focus-visible:outline-none"
            >
              {chip.dot ? (
                <span aria-hidden="true" className={cn("size-2 shrink-0 rounded-full", chip.dot)} />
              ) : null}
              <span>{chip.label}</span>
              <X className="size-3.5 text-muted-foreground" aria-hidden="true" />
            </button>
          ))}
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={filters.reset}
            className="rounded-full text-muted-foreground hover:text-foreground"
          >
            <RotateCcw className="size-3.5" aria-hidden="true" />
            Clear all
          </Button>
        </div>
      ) : null}
    </div>
  );
}

/** The large pill search field in the catalog hero (F5). */
export function CatalogSearch({
  filters,
  className,
}: {
  filters: CatalogFilters;
  className?: string;
}) {
  const clear = () => {
    filters.clearSearch();
    const input = document.getElementById("catalog-search");
    if (input instanceof HTMLInputElement) input.focus();
  };

  return (
    <div className={cn("relative scroll-mt-28", className)}>
      <label htmlFor="catalog-search" className="sr-only">
        Search the catalog by title, author, ISBN or tag
      </label>
      <Search
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 start-4 size-4 -translate-y-1/2 text-muted-foreground"
      />
      <Input
        id="catalog-search"
        type="search"
        value={filters.draft}
        onChange={(event) => filters.setDraft(event.target.value)}
        onFocus={() => filters.setEditing(true)}
        onBlur={() => filters.setEditing(false)}
        placeholder="Search title, author, ISBN…"
        autoComplete="off"
        className="h-14 scroll-mt-28 rounded-full pe-12 ps-12 text-body shadow-soft [&::-webkit-search-cancel-button]:hidden"
      />
      {filters.draft.length > 0 ? (
        <button
          type="button"
          onClick={clear}
          aria-label="Clear search"
          title="Clear search"
          className="absolute top-1/2 end-2 grid size-10 -translate-y-1/2 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/45 focus-visible:outline-none"
        >
          <X className="size-4" aria-hidden="true" />
        </button>
      ) : null}
    </div>
  );
}

function ViewButton({
  active,
  label,
  icon,
  onClick,
}: {
  active: boolean;
  label: string;
  icon: ReactNode;
  onClick: () => void;
}) {
  return (
    <Button
      type="button"
      variant="ghost"
      size="icon-sm"
      onClick={onClick}
      aria-pressed={active}
      aria-label={`${label} view`}
      className={cn(
        "rounded-full text-muted-foreground hover:text-foreground",
        active && "bg-foreground text-background hover:bg-foreground hover:text-background",
      )}
    >
      {icon}
    </Button>
  );
}
