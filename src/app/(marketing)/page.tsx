import type { Metadata } from "next";
import { getPublicStats, pickShowcaseCategories } from "@/lib/services/public-stats";
import { getSettings } from "@/lib/services/settings";
import { Hero } from "@/components/features/marketing/hero";
import { StatsBand } from "@/components/features/marketing/stats-band";
import { ShelfIndex } from "@/components/features/marketing/shelf-index";
import { NewArrivals } from "@/components/features/marketing/new-arrivals";
import { CirculationSteps } from "@/components/features/marketing/circulation-steps";
import { SystemIndex } from "@/components/features/marketing/system-index";
import { Epigraph } from "@/components/features/marketing/epigraph";
import { MembershipBand } from "@/components/features/marketing/membership-band";
import { ScrollProgress } from "@/components/features/marketing/scroll-progress";
import { BackToTop } from "@/components/features/marketing/back-to-top";
import type { PublicStats } from "@/types";

export const metadata: Metadata = {
  title: "Athenaeum — Academic Library Management System",
  description:
    "A university library catalog, circulation desk, reservation queue, and fine ledger in one unified system. Search, borrow, reserve, and return with effortless grace.",
  /** The root template's `title` does not flow into `og:title` — OpenGraph is its own
   *  namespace, so the landing repeats itself here rather than publishing the wrong
   *  headline in a share preview. */
  openGraph: {
    title: "Athenaeum — Academic Library Management System",
    description:
      "A university library catalog, circulation desk, reservation queue, and fine ledger in one unified system.",
  },
};

const EMPTY_STATS: PublicStats = {
  books: 0,
  copies: 0,
  members: 0,
  loansThisMonth: 0,
  newArrivals: [],
  categories: [],
};

export const dynamic = "force-dynamic";

/**
 * The landing, in the "Front Matter" voice (spec 23): the page reads as the
 * library's own publication — a monumental opening, numbered chapters bounded
 * by hairlines, and exactly two full-bleed colour moments (the forest figures
 * band and the accent-tinted close) that give it a spine.
 *
 * Every section renders from the same `getPublicStats()` read — the live
 * database is the design material — and everything below the hero is a server
 * component: the page hydrates nothing except the search, the shelf carousel
 * and the two rAF scroll utilities. There is no framer-motion on this page.
 */
export default async function LandingPage() {
  const [stats, settings] = await Promise.all([
    getPublicStats().catch(() => EMPTY_STATS),
    getSettings().catch(() => null),
  ]);

  const showcase = pickShowcaseCategories(stats.categories);
  const libraryName = settings?.libraryName ?? "Athenaeum";

  return (
    <>
      <ScrollProgress />
      <Hero
        book={stats.newArrivals[0] ?? null}
        libraryName={libraryName}
        figures={{ books: stats.books, copies: stats.copies, members: stats.members }}
      />
      <StatsBand
        books={stats.books}
        copies={stats.copies}
        members={stats.members}
        loansThisMonth={stats.loansThisMonth}
      />
      <ShelfIndex categories={showcase.categories} hidden={showcase.hidden} />
      <NewArrivals books={stats.newArrivals} />
      <CirculationSteps />
      <SystemIndex />
      <Epigraph />
      <MembershipBand libraryName={libraryName} />
      <BackToTop />
    </>
  );
}
