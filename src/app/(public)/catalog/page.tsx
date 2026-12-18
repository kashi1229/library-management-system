import { Suspense } from "react";
import type { Metadata } from "next";
import { getCatalogFacets } from "@/lib/services/books";
import { getSession } from "@/lib/auth/session";
import { CatalogBrowser } from "@/components/features/catalog/catalog-browser";
import {
  CatalogColophon,
  CatalogColophonFallback,
} from "@/components/features/catalog/catalog-colophon";

export const metadata: Metadata = {
  title: "Catalog",
  description:
    "Browse every book in the Athenaeum library. Search by title, author or ISBN, and filter by category, language and availability.",
};

/**
 * The catalog reads its whole filter state from the URL, so it cannot be statically
 * prerendered — `useSearchParams()` in a prerendered route is a build error, not a
 * warning.
 *
 * Declared explicitly rather than hidden behind a `<Suspense>` boundary with a
 * spinner. A catalog whose result set changes with every keystroke is per-request
 * anyway, so a static shell would buy nothing, and the boundary would cost the two
 * things `ui-context.md` asks for: a visible spinner on first paint, and a subtree
 * replacement that discards anything the user has already typed. (That replacement is
 * exactly what cost the login page its first three keystrokes in Unit 08.)
 *
 * The *detail* page is unaffected — it reads `params`, not `searchParams`, so it stays
 * statically renderable.
 */
export const dynamic = "force-dynamic";

/**
 * Public catalog (F5).
 *
 * Facets are read **on the server** and handed to the client component, so the filter
 * panel has its category list on first paint instead of popping in a frame later.
 * Only the *results* are client-fetched, because those change with every keystroke.
 *
 * `getCatalogFacets` can only fail on a database problem, and a catalog with no
 * facets is still a usable catalog — so a failure degrades to an empty panel rather
 * than a 500 that hides the books entirely.
 *
 * The colophon ("The collection in figures") is a second, independent server read
 * behind its own `<Suspense>` boundary: it streams in below the browser and can fail
 * to an em dash without ever holding up the catalog itself.
 */
export default async function CatalogPage() {
  const [facets, session] = await Promise.all([
    getCatalogFacets().catch(() => ({
      categories: [],
      languages: [],
      yearRange: { from: 2000, to: new Date().getFullYear() },
    })),
    /*
     * The **cookie only** — no database round trip. The page is public and must stay cheap
     * for an anonymous crawl, and all this needs is whether to offer the wishlist heart at
     * all. Nothing that decides permissions is read from here; the cards' `wishlisted` flag
     * comes from the authenticated list request.
     */
    getSession().catch(() => null),
  ]);

  return (
    <>
      <CatalogBrowser facets={facets} signedIn={Boolean(session)} />
      <div className="container-page pb-16 md:pb-20">
        <Suspense fallback={<CatalogColophonFallback />}>
          <CatalogColophon />
        </Suspense>
      </div>
    </>
  );
}
