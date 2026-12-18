import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";
import type { CatalogView } from "@/components/features/catalog/catalog-toolbar";

/**
 * Catalog skeletons.
 *
 * Both mirror the rebuilt structure — 3D book on a muted plinth, serif body,
 * hairline footer, and the two-column page with its sticky filter card — so
 * the real content lands in the same boxes without a layout shift.
 */
export function CatalogResultsSkeleton({ view }: { view: CatalogView }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        view === "grid"
          ? "grid grid-cols-2 gap-x-4 gap-y-7 sm:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5"
          : "flex flex-col gap-3",
      )}
    >
      {Array.from({ length: view === "grid" ? 8 : 5 }, (_, index) =>
        view === "grid" ? (
          <div
            key={index}
            className="overflow-hidden rounded-[22px] border border-border bg-surface"
          >
            <div className="mx-2.5 mt-2.5 flex flex-col items-center rounded-[16px] bg-muted/80 px-2 pt-7 pb-9">
              <div className="w-[60%] max-w-[160px]">
                <Skeleton className="aspect-[2/3] w-full rounded-md" />
              </div>
            </div>
            <div className="space-y-2 p-4 pt-3.5 sm:p-5 sm:pt-4">
              <Skeleton className="h-3 w-1/2" />
              <Skeleton className="h-4 w-11/12" />
              <Skeleton className="h-3 w-2/3" />
              <Skeleton className="mt-3 h-3 w-1/3" />
            </div>
          </div>
        ) : (
          <div
            key={index}
            className="flex gap-4 rounded-[20px] border border-border bg-surface p-3.5 sm:gap-5 sm:p-4"
          >
            <Skeleton className="aspect-[2/3] w-16 shrink-0 rounded-md sm:w-20" />
            <div className="flex-1 space-y-2">
              <Skeleton className="h-3 w-1/4" />
              <Skeleton className="h-4 w-1/2" />
              <Skeleton className="h-3 w-1/3" />
              <Skeleton className="h-3 w-3/4" />
            </div>
          </div>
        ),
      )}
    </div>
  );
}

/** Route-level loading state for `/catalog`. */
export function CatalogPageSkeleton() {
  return (
    <div role="status" aria-busy="true">
      <span className="sr-only">Loading the catalog…</span>

      <div aria-hidden="true">
        <section className="grain relative overflow-hidden border-b border-border">
          <div className="relative border-b border-border">
            <div className="container-page flex items-center justify-between py-3.5">
              <Skeleton className="h-4 w-48" />
              <Skeleton className="hidden h-4 w-56 sm:block" />
            </div>
          </div>

          <div className="container-page pt-8 pb-9 sm:pt-10 sm:pb-10 lg:pt-12 lg:pb-12">
            <Skeleton className="h-7 w-48 rounded-full" />
            <Skeleton className="mt-5 h-16 w-[72%] rounded-xl sm:h-24 lg:h-32" />

            <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-end lg:gap-14">
              <div>
                <Skeleton className="h-8 w-[70%] rounded-md" />
                <Skeleton className="mt-2 h-8 w-[42%] rounded-md" />
              </div>
              <div>
                <Skeleton className="h-14 w-full rounded-full" />
                <Skeleton className="mt-3 h-4 w-2/3" />
              </div>
            </div>

            <Skeleton className="mt-6 h-4 w-64" />
            <div className="mt-6 flex gap-2 overflow-hidden">
              {[0, 1, 2, 3, 4].map((index) => (
                <Skeleton key={index} className="h-10 w-28 shrink-0 rounded-full" />
              ))}
            </div>
          </div>
        </section>

        <div className="container-page grid gap-6 py-8 lg:grid-cols-[17rem_minmax(0,1fr)] lg:gap-10 lg:py-10">
          <aside className="hidden lg:block">
            <div className="space-y-3.5 rounded-[22px] border border-border bg-surface p-4 shadow-soft">
              <div className="border-b border-border pb-3.5">
                <Skeleton className="h-6 w-40" />
              </div>
              {[0, 1, 2, 3].map((row) => (
                <div key={row} className="space-y-2">
                  <Skeleton className="h-3.5 w-24" />
                  <Skeleton className="h-10 w-full rounded-xl" />
                  <Skeleton className="h-10 w-full rounded-xl" />
                </div>
              ))}
            </div>
          </aside>

          <div className="min-w-0 space-y-5">
            <div className="flex items-center justify-between gap-3 border-b border-border pb-4">
              <Skeleton className="h-5 w-20" />
              <div className="flex items-center gap-2">
                <Skeleton className="h-10 w-10 rounded-full sm:hidden" />
                <Skeleton className="hidden h-10 w-24 rounded-full sm:block" />
                <Skeleton className="h-10 w-28 rounded-full sm:w-44" />
              </div>
            </div>
            <CatalogResultsSkeleton view="grid" />
          </div>
        </div>
      </div>
    </div>
  );
}
