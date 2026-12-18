import { Skeleton } from "@/components/ui/skeleton";

const SHELF_SLOTS = Array.from({ length: 8 }, (_, index) => ({
  index,
  visibility:
    index >= 6 ? "hidden lg:block" : index === 5 ? "hidden sm:block" : "",
}));

/**
 * Landing-page loading state.
 *
 * Shaped like the Folio-shelf hero at its real paddings — the running-head row,
 * the kicker pill, the giant wordmark, the statement/search split, and the
 * accession slip beside the diagonal row of books — so the paint that follows
 * the database read does not shift the page. Only the hero is skeletoned on
 * purpose: every section below renders from the same `getPublicStats()` call
 * and arrives together, so a skeleton for the figures band would promise
 * content that is not actually any closer than the hero's.
 */
export default function Loading() {
  return (
    <section aria-busy="true" className="border-b border-border">
      <span className="sr-only">Loading the library…</span>

      <div className="border-b border-border">
        <div className="container-page flex flex-wrap items-center justify-between gap-6 py-2.5">
          <Skeleton className="h-4 w-56" />
          <Skeleton className="hidden h-8 w-64 rounded-full sm:block" />
        </div>
      </div>

      <div className="container-page pt-6 pb-6 sm:pt-7 lg:pt-7 lg:pb-8">
        <Skeleton className="h-7 w-60 rounded-full" />

        <Skeleton className="mt-4 h-[clamp(3rem,10.6vw,10.9rem)] w-[76%] rounded-2xl" />

        <div className="mt-5 grid gap-6 lg:mt-6 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:items-end lg:gap-16">
          <div className="min-w-0 space-y-3">
            <Skeleton className="h-10 w-[72%] max-w-md rounded-lg sm:h-11" />
            <Skeleton className="h-10 w-[48%] max-w-sm rounded-lg sm:h-11" />
            <div className="space-y-2 pt-3">
              <Skeleton className="h-4 w-full max-w-md" />
              <Skeleton className="h-4 w-[64%] max-w-sm" />
            </div>
          </div>

          <div className="min-w-0">
            <Skeleton className="h-14 w-full rounded-full" />
            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2">
              <Skeleton className="h-4 w-64" />
              <Skeleton className="h-4 w-40" />
            </div>
          </div>
        </div>

        <div className="mt-6 grid gap-6 md:grid-cols-[minmax(0,15rem)_minmax(0,1fr)] md:items-end md:gap-7 lg:grid-cols-[minmax(0,17.5rem)_minmax(0,1fr)] lg:gap-10">
          <div className="rounded-[22px] border border-border bg-surface p-5 sm:p-6">
            <div className="flex items-center justify-between gap-3 border-b border-border pb-3">
              <Skeleton className="h-3.5 w-28" />
              <Skeleton className="h-3.5 w-16" />
            </div>
            <Skeleton className="mt-4 h-6 w-4/5" />
            <Skeleton className="mt-2 h-4 w-3/5" />
            <Skeleton className="mt-2 h-3.5 w-1/2" />
            <Skeleton className="mt-5 h-9 w-44 rounded-full" />
          </div>

          <div
            aria-hidden="true"
            className="flex min-w-0 flex-row-reverse items-end justify-start gap-1.5 overflow-hidden pt-10 pb-1 md:gap-2"
          >
            {SHELF_SLOTS.map((slot) => (
              <Skeleton
                key={slot.index}
                className={`aspect-[2/3] w-[clamp(4.25rem,15vw,8rem)] shrink-0 rounded-md ${slot.visibility}`}
                style={{ marginBottom: `${slot.index * 8}px` }}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
