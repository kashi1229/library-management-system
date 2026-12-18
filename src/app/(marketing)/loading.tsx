import { Skeleton } from "@/components/ui/skeleton";

/**
 * Landing-page loading state.
 *
 * Shaped like the hero at its real paddings — the running-head row, the
 * statement column with the lookup and live counts, and the accession record
 * with its cover well and four fields — so the paint that follows the database
 * read does not shift the page. Only the hero is skeletoned on purpose: every
 * section below renders from the same `getPublicStats()` call and arrives
 * together, so a skeleton for the figures band would promise content that is
 * not actually any closer than the hero's.
 */
export default function Loading() {
  return (
    <section aria-busy="true" className="border-b border-border">
      <span className="sr-only">Loading the library…</span>
      <div className="border-b border-border">
        <div className="container-page flex items-center justify-between py-2.5">
          <Skeleton className="h-3.5 w-56" />
          <Skeleton className="hidden h-3.5 w-64 sm:block" />
        </div>
      </div>

      <div className="container-page pb-16 pt-12 sm:pt-16 lg:pb-14 lg:pt-12">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16">
          <div className="min-w-0">
            <div className="space-y-3">
              <Skeleton className="h-14 w-[90%]" />
              <Skeleton className="h-14 w-[72%]" />
              <Skeleton className="h-14 w-[46%]" />
            </div>
            <div className="mt-6 space-y-2.5">
              <Skeleton className="h-4 w-[80%] max-w-lg" />
              <Skeleton className="h-4 w-[55%] max-w-lg" />
            </div>
            <Skeleton className="mt-7 h-14 w-full max-w-xl rounded-lg" />
            <Skeleton className="mt-6 h-4 w-56" />
            <Skeleton className="mt-2 h-4 w-40" />
          </div>

          <div className="rounded-xl border border-border bg-surface p-5 sm:p-6">
            <div className="flex items-center justify-between gap-4">
              <Skeleton className="h-4 w-40" />
              <Skeleton className="h-4 w-20" />
            </div>
            <div className="mt-4 flex min-h-[17.5rem] items-center justify-center rounded-lg bg-muted/70 px-6 py-5">
              <Skeleton className="aspect-[2/3] w-[152px] sm:w-[160px]" />
            </div>
            <Skeleton className="mt-4 h-7 w-4/5" />
            <Skeleton className="mt-2 h-4 w-1/2" />
            <div className="mt-4 grid grid-cols-2 gap-x-6 gap-y-3 border-t border-border pt-3.5">
              <Skeleton className="h-8 w-full" />
              <Skeleton className="h-8 w-full" />
              <Skeleton className="h-8 w-full" />
              <Skeleton className="h-8 w-full" />
            </div>
            <Skeleton className="mt-4 h-4 w-44" />
          </div>
        </div>
      </div>
    </section>
  );
}
