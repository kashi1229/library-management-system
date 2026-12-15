import { Skeleton } from "@/components/ui/skeleton";

/**
 * Landing-page loading state (spec 23).
 *
 * Shaped like the "Front Matter" hero at its real paddings — the masthead
 * hairline row, the headline column, and the accession plate with its cover
 * and caption fields — so the paint that follows the database does not shift
 * the page. Only the hero is skeletoned on purpose: every section below
 * renders from the same `getPublicStats()` call and arrives together, so a
 * skeleton for the figures band would promise content that is not actually
 * any closer than the hero's.
 */
export default function Loading() {
  return (
    <section aria-busy="true" className="border-b border-border">
      <span className="sr-only">Loading the library…</span>
      <div className="border-b border-border">
        <div className="container-page flex items-center justify-between py-2.5">
          <Skeleton className="h-3.5 w-40" />
          <Skeleton className="hidden h-3.5 w-56 sm:block" />
        </div>
      </div>

      <div className="container-page pb-14 pt-10 sm:pb-16 sm:pt-14 lg:pb-20">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-14">
          <div className="space-y-6 lg:row-span-2 lg:row-start-1">
            <div className="space-y-3 pt-2">
              <Skeleton className="h-16 w-[80%]" />
              <Skeleton className="h-16 w-[45%]" />
            </div>
            <Skeleton className="h-3.5 w-64" />
            <div className="space-y-2.5 pt-2">
              <Skeleton className="h-5 w-[92%]" />
              <Skeleton className="h-5 w-[70%]" />
            </div>
            <Skeleton className="mt-2 h-14 w-full max-w-xl rounded-md" />
            <div className="flex gap-3 pt-2">
              <Skeleton className="h-12 w-44 rounded-md" />
              <Skeleton className="h-12 w-48 rounded-md" />
            </div>
          </div>

          <div className="lg:col-start-2 lg:row-start-1">
            <div className="flex items-center justify-between border-y border-border py-2.5">
              <Skeleton className="h-3.5 w-28" />
              <Skeleton className="h-3.5 w-16" />
            </div>
            <div className="mt-6 flex gap-5 sm:gap-6">
              <Skeleton className="aspect-[2/3] w-32 shrink-0 sm:w-36" />
              <div className="min-w-0 flex-1 space-y-3 pt-1">
                <Skeleton className="h-6 w-4/5" />
                <Skeleton className="h-4 w-3/5" />
              </div>
            </div>
            <div className="mt-6 grid grid-cols-2 gap-x-6 gap-y-3 border-t border-border pt-4">
              <Skeleton className="h-8 w-full" />
              <Skeleton className="h-8 w-full" />
              <Skeleton className="h-8 w-full" />
              <Skeleton className="h-8 w-full" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
