"use client";

import * as React from "react";
import useSWR from "swr";
import { motion } from "motion/react";
import { RotateCcw, SearchX, SlidersHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { EmptyState } from "@/components/common/empty-state";
import { BookCard } from "@/components/features/catalog/book-card";
import { BookListRow } from "@/components/features/catalog/book-list-row";
import { CatalogFilterPanel } from "@/components/features/catalog/catalog-filter-panel";
import { CatalogHero } from "@/components/features/catalog/catalog-hero";
import { CatalogPagination } from "@/components/features/catalog/catalog-pagination";
import { CatalogResultsSkeleton } from "@/components/features/catalog/catalog-skeleton";
import { CatalogToolbar, type CatalogView } from "@/components/features/catalog/catalog-toolbar";
import { QuickLookDialog } from "@/components/features/catalog/quick-look-dialog";
import { useCatalogFilters } from "@/hooks/use-catalog-filters";
import { useLocalStorage } from "@/hooks/use-local-storage";
import { usePrefersReducedMotion } from "@/hooks/use-motion-variants";
import { catalogApi, type CatalogFilters } from "@/lib/api-client";
import { cn } from "@/lib/utils";
import type { CatalogBook, CatalogFacets } from "@/types";

const PAGE_SIZE = 12;

const EMPTY_BOX = "rounded-[22px] border border-dashed border-border bg-surface/50";

/**
 * The public catalog browser (F5).
 *
 * Owns the URL-synced filters, the SWR fetch, the grid/list layout and the two
 * overlays (quick look and the mobile filter sheet). The desktop sticky filter
 * card and the mobile sheet render the *same* `CatalogFilterPanel`, so the two
 * hosts cannot drift.
 *
 * **The SWR key is never empty.** Keying on `searchParams.toString()` alone meant the
 * very first load of a page with no params issued no request at all and rendered a
 * confident "no books" over a full catalog — SWR treats an empty-string key as "do
 * not fetch". The `pathname?` prefix guarantees a truthy key.
 *
 * `keepPreviousData` is not used: showing stale results while the filter changes
 * reads as "the filter did nothing", which is worse than a brief skeleton.
 */
export function CatalogBrowser({
  facets,
  signedIn = false,
}: {
  facets: CatalogFacets;
  /**
   * Whether anybody is signed in, resolved on the server by the page.
   *
   * Passed down rather than fetched per card: the catalog grid can hold twenty cards, and a
   * session request in each of them would be twenty round trips to learn one boolean the
   * page already knows.
   */
  signedIn?: boolean;
}) {
  const filters = useCatalogFilters();
  const reduced = usePrefersReducedMotion();

  const [view, setView] = useLocalStorage<CatalogView>("catalog:view", "grid");
  const [sheetOpen, setSheetOpen] = React.useState(false);
  // The book stays mounted through the close transition, so the dialog never
  // flashes empty while it animates out.
  const [quickBook, setQuickBook] = React.useState<CatalogBook | null>(null);
  const [quickOpen, setQuickOpen] = React.useState(false);

  const openQuickLook = React.useCallback((book: CatalogBook) => {
    setQuickBook(book);
    setQuickOpen(true);
  }, []);

  const query = React.useMemo<CatalogFilters>(
    () => ({
      q: filters.q || undefined,
      category: filters.category || undefined,
      language: filters.language || undefined,
      availability: filters.availability === "available" ? "available" : undefined,
      yearFrom: filters.yearFrom,
      yearTo: filters.yearTo,
      sort: filters.sort,
      page: filters.page,
      limit: PAGE_SIZE,
    }),
    [
      filters.q,
      filters.category,
      filters.language,
      filters.availability,
      filters.yearFrom,
      filters.yearTo,
      filters.sort,
      filters.page,
    ],
  );

  // `/catalog?…` rather than the bare query string: an empty-string key means
  // "do not fetch" to SWR, which is how Unit 08's table rendered "0 books" over a
  // full catalog. The pathname prefix guarantees a truthy key.
  const key = `/catalog?${new URLSearchParams(searchKey(filters, PAGE_SIZE)).toString()}`;
  const { data, error, isLoading } = useCatalogResults(key, query);

  const books = data?.data.items ?? [];
  const meta = data?.meta;
  const total = meta?.total ?? 0;
  const page = meta?.page ?? filters.page;
  const totalPages = meta?.totalPages ?? 1;

  // A page beyond the end (after deleting a filter on page 4) must not strand the
  // reader on an empty grid. Walk back to the last real page.
  const onLastPage = !isLoading && books.length === 0 && filters.page > 1;

  // Same panel in both hosts; the desktop copy hides the reset button because
  // the toolbar right beside it already offers "Clear all".
  const panel = <CatalogFilterPanel filters={filters} facets={facets} />;
  const desktopPanel = (
    <CatalogFilterPanel filters={filters} facets={facets} showReset={false} />
  );

  return (
    <div>
      <CatalogHero facets={facets} filters={filters} />

      <div className="container-page grid gap-6 py-8 lg:grid-cols-[17rem_minmax(0,1fr)] lg:gap-10 lg:py-10">
        <aside className="hidden lg:block">
          {/* Sticky below the 64px header, and independently scrollable so a long
              filter list never makes the results unreachable. */}
          <div className="sticky top-20 max-h-[calc(100dvh-6rem)] overflow-y-auto overscroll-contain pe-1 pb-4">
            <div className="rounded-[22px] border border-border bg-surface p-4 shadow-soft">
              <div className="mb-3.5 flex items-center justify-between gap-3 border-b border-border pb-3.5">
                <h2 className="font-display text-h3 leading-tight font-medium text-foreground">
                  Refine the shelf
                </h2>
                {filters.activeCount > 0 ? (
                  <span className="mt-0.5 inline-flex min-h-6 shrink-0 items-center rounded-full bg-accent-soft px-2.5 font-mono text-caption tabular-nums text-accent-ink">
                    {filters.activeCount} active
                  </span>
                ) : null}
              </div>
              {desktopPanel}
            </div>
          </div>
        </aside>

        <div className="min-w-0 space-y-5">
          <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
            <CatalogToolbar
              filters={filters}
              facets={facets}
              total={total}
              loading={isLoading}
              view={view}
              onViewChange={setView}
              filterTrigger={
                /* The sheet is the mobile home of the filters; on desktop the
                   sticky card does the job, so the trigger is hidden there. */
                <SheetTrigger asChild>
                  <Button variant="outline" size="sm" className="h-10 rounded-full lg:hidden">
                    <SlidersHorizontal className="size-4" aria-hidden="true" />
                    Filters
                    {filters.activeCount > 0 ? (
                      <span className="ms-0.5 font-mono text-caption tabular-nums">
                        ({filters.activeCount})
                      </span>
                    ) : null}
                  </Button>
                </SheetTrigger>
              }
            />

            <SheetContent
              side="bottom"
              className="max-h-[88dvh] gap-0 overflow-hidden rounded-t-[26px] p-0"
            >
              <SheetHeader className="shrink-0 gap-1 border-b border-border px-5 pt-5 pb-4">
                <p className="text-caption text-muted-foreground">Shelf filters</p>
                <SheetTitle className="font-display text-h3 font-medium">
                  Refine the shelf
                </SheetTitle>
              </SheetHeader>
              <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 py-5">
                {panel}
              </div>
              <div className="shrink-0 border-t border-border bg-surface px-5 pt-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
                <Button
                  className="h-12 w-full rounded-full"
                  onClick={() => setSheetOpen(false)}
                >
                  {isLoading
                    ? "Searching the shelves…"
                    : `Show ${total} ${total === 1 ? "result" : "results"}`}
                </Button>
              </div>
            </SheetContent>
          </Sheet>

          <section
            id="catalog-results"
            aria-label="Catalog results"
            aria-busy={isLoading}
            className="scroll-mt-24"
          >
            {error && !data ? (
              <EmptyState
                icon={SearchX}
                title="The catalog could not be reached"
                description={error instanceof Error ? error.message : "Please try again."}
                className={EMPTY_BOX}
                action={
                  <Button className="rounded-full" onClick={() => window.location.reload()}>
                    <RotateCcw className="size-4" aria-hidden="true" />
                    Try again
                  </Button>
                }
              />
            ) : isLoading && books.length === 0 ? (
              <CatalogResultsSkeleton view={view} />
            ) : onLastPage ? (
              <EmptyState
                icon={SearchX}
                title="Nothing on this page"
                description="These filters have fewer results than the page you were on."
                className={EMPTY_BOX}
                action={
                  <Button
                    className="rounded-full"
                    onClick={() => filters.set({ page: undefined }, { resetPage: false })}
                  >
                    Back to the first page
                  </Button>
                }
              />
            ) : books.length === 0 ? (
              <EmptyState
                icon={SearchX}
                title="No books match your filters"
                description={
                  filters.activeCount > 0
                    ? "Try a different search term, or widen the category and year range."
                    : "The catalog is empty for now. Staff are cataloguing."
                }
                className={EMPTY_BOX}
                action={
                  filters.activeCount > 0 ? (
                    <Button variant="outline" className="rounded-full" onClick={filters.reset}>
                      Clear filters
                    </Button>
                  ) : undefined
                }
              />
            ) : (
              <>
                <motion.div
                  key={`${view}-${key}`}
                  initial="hidden"
                  animate="visible"
                  variants={{
                    visible: { transition: { staggerChildren: reduced ? 0 : 0.04 } },
                  }}
                  className={cn(
                    view === "grid"
                      ? "grid grid-cols-2 gap-x-4 gap-y-7 sm:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5"
                      : "flex flex-col gap-3",
                  )}
                >
                  {books.map((book, index) =>
                    view === "grid" ? (
                      <BookCard
                        key={book._id}
                        book={book}
                        priority={index < 6}
                        signedIn={signedIn}
                        reduced={reduced}
                        onQuickLook={openQuickLook}
                      />
                    ) : (
                      <BookListRow
                        key={book._id}
                        book={book}
                        reduced={reduced}
                        onQuickLook={openQuickLook}
                      />
                    ),
                  )}
                </motion.div>

                <CatalogPagination
                  filters={filters}
                  page={page}
                  totalPages={totalPages}
                  reduced={reduced}
                />
              </>
            )}
          </section>
        </div>
      </div>

      <QuickLookDialog
        book={quickBook}
        open={quickOpen}
        onOpenChange={setQuickOpen}
        signedIn={signedIn}
      />
    </div>
  );
}

/**
 * Fetch the current page of catalog results, keyed on the filters.
 *
 * **The fetcher takes no parameters, and that is load-bearing.** SWR invokes
 * `fetcher(key)`, so a fetcher declared `(signal?: AbortSignal) => …` receives the
 * *string key* in that position and hands it to `fetch` as `signal`:
 *
 *   Failed to read the 'signal' property from 'RequestInit': Failed to convert
 *   value to 'AbortSignal'.
 *
 * This is the **same bug Unit 08 hit and fixed** on the staff books table, and it was
 * reintroduced verbatim here. It is invisible to `tsc`, to `eslint` and to
 * `next build` — the page server-renders a correct-looking shell with "0 books" and
 * only the client-side fetch fails, so a plain HTTP check on `/catalog` returns 200 and
 * a healthy-looking 77KB of HTML. Everything renders except the results, and the error
 * surfaces as a user-facing "The catalog could not be reached".
 *
 * Cancellation is therefore wired by hand: an in-flight request for a superseded
 * filter is aborted rather than left to race the new one and overwrite it, which the
 * cache key alone does not guarantee.
 */
function useCatalogResults(key: string, query: CatalogFilters) {
  const controllerRef = React.useRef<AbortController | null>(null);

  return useSWR(key, async () => {
    controllerRef.current?.abort();
    const controller = new AbortController();
    controllerRef.current = controller;

    try {
      return await catalogApi.list(query, controller.signal);
    } finally {
      // Only the newest request owns the slot; a slow earlier one must not clear the
      // handle belonging to the request that replaced it.
      if (controllerRef.current === controller) controllerRef.current = null;
    }
  });
}
/**
 * Build the SWR key from the filters.
 *
 * Separate from the fetch so the key and the request can never disagree about what
 * is being asked for — Unit 08 shipped a bug when the two were derived independently.
 */
function searchKey(filters: ReturnType<typeof useCatalogFilters>, limit: number) {
  const params = new URLSearchParams();
  if (filters.q) params.set("q", filters.q);
  if (filters.category) params.set("category", filters.category);
  if (filters.language) params.set("language", filters.language);
  if (filters.availability === "available") params.set("availability", "available");
  if (filters.yearFrom !== undefined) params.set("yearFrom", String(filters.yearFrom));
  if (filters.yearTo !== undefined) params.set("yearTo", String(filters.yearTo));
  params.set("sort", filters.sort);
  params.set("page", String(filters.page));
  params.set("limit", String(limit));
  return params;
}

export type { CatalogBook };
