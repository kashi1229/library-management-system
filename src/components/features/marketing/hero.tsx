import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { HeroSearch } from "@/components/features/marketing/hero-search";
import { HeroShelf } from "@/components/features/marketing/hero-shelf";
import { ROUTES } from "@/lib/constants";
import type { CatalogBook } from "@/types";

/**
 * Hero — the reading room's opening spread, rebuilt from Folio's giant serif
 * wordmark over a diagonal shelf of real books.
 *
 * The kicker, the live `libraryName` wordmark, the italic tagline, the search
 * and the shelf all render from server data: figures are `getPublicStats()`
 * and the shelf is the newest accessions, each wearing its real Cloudinary
 * jacket (or generated plate). The accession slip beside the shelf previews
 * whichever book is hovered or focused.
 *
 * The entrance stays CSS-only (`.hero-rise`), so the wordmark paints at first
 * paint before any JavaScript; the shelf's pointer wave is the one client
 * enhancement and stays off for touch and reduced motion.
 */
const CONTENTS = [
  { href: "#figures", label: "Figures" },
  { href: "#shelves", label: "Shelves" },
  { href: "#accessions", label: "Accessions" },
  { href: "#membership", label: "Membership" },
] as const;

export function Hero({
  libraryName,
  books,
  figures,
}: {
  libraryName: string;
  books: CatalogBook[];
  figures: { books: number; copies: number; members: number };
}) {
  return (
    <section className="grain relative overflow-hidden border-b border-border">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(58%_44%_at_84%_0%,var(--accent-soft),transparent_72%)] opacity-70"
      />

      {/* Running head: where we are, and what is on the page. */}
      <div className="relative border-b border-border">
        <div className="container-page flex flex-wrap items-center justify-between gap-x-6 gap-y-1 py-2.5">
          <p className="text-small text-muted-foreground">
            University library catalog and circulation
          </p>
          <nav aria-label="Page contents">
            <ul className="flex flex-wrap items-center gap-x-0.5 gap-y-1">
              {CONTENTS.map((item, index) => (
                <li key={item.href} className="flex items-center">
                  <a
                    href={item.href}
                    className="relative inline-flex min-h-9 items-center rounded-full px-1.5 text-small text-muted-foreground transition-colors after:absolute after:inset-x-0 after:-inset-y-1 after:content-[''] hover:bg-muted/70 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/45 sm:px-2.5"
                  >
                    {item.label}
                  </a>
                  {index < CONTENTS.length - 1 ? (
                    <span aria-hidden="true" className="text-border">
                      ·
                    </span>
                  ) : null}
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>

      <div className="container-page pt-6 pb-6 sm:pt-7 lg:pt-7 lg:pb-8">
        <p
          className="hero-rise inline-flex items-center gap-2 rounded-full border border-border bg-surface/70 px-3.5 py-1.5 text-caption font-medium text-muted-foreground backdrop-blur-sm"
          style={{ animationDelay: "40ms" }}
        >
          <span aria-hidden="true" className="size-1.5 rounded-full bg-accent" />
          University library · Catalog &amp; circulation
        </p>

        <h1
          className="hero-rise mt-4 text-balance font-display text-[clamp(3.25rem,12.6vw,13rem)] leading-[0.84] font-medium tracking-[-0.04em] text-foreground"
          style={{ animationDelay: "90ms" }}
        >
          {libraryName}
          <span className="sr-only">
            {" "}
            — the university library, from catalog to return
          </span>
        </h1>

        <div className="mt-5 grid gap-6 lg:mt-6 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:items-end lg:gap-16">
          <div
            className="hero-rise min-w-0"
            style={{ animationDelay: "160ms" }}
          >
            <p className="max-w-[19ch] font-display text-[clamp(1.8rem,3.1vw,2.75rem)] leading-[1.07] font-normal tracking-[-0.02em] text-foreground">
              The library,
              <br />
              <em className="italic text-accent-ink">from catalog to return.</em>
            </p>
            <p className="mt-3 max-w-md text-pretty text-small text-muted-foreground sm:text-body">
              Search the catalog, borrow from the desk, and keep every hold,
              renewal, and fine in one place.
            </p>
          </div>

          <div
            className="hero-rise min-w-0"
            style={{ animationDelay: "230ms" }}
          >
            <HeroSearch className="max-w-none" />

            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-small text-muted-foreground">
              <p className="flex flex-wrap items-center gap-x-2 gap-y-1">
                <span
                  aria-hidden="true"
                  className="size-1.5 rounded-full bg-success"
                />
                <span className="tabular-nums">
                  {figures.books.toLocaleString("en-US")} titles
                </span>
                <span aria-hidden="true" className="text-border">
                  ·
                </span>
                <span className="tabular-nums">
                  {figures.copies.toLocaleString("en-US")} copies
                </span>
                <span aria-hidden="true" className="text-border">
                  ·
                </span>
                <span className="tabular-nums">
                  {figures.members.toLocaleString("en-US")} members
                </span>
              </p>
              <Link
                href={ROUTES.catalog}
                className="group inline-flex min-h-11 items-center gap-1.5 rounded-full font-medium text-accent-ink underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/45"
              >
                Browse the full catalog
                <ArrowRight
                  aria-hidden="true"
                  className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transform-none"
                />
              </Link>
            </div>
          </div>
        </div>

        <div
          className="hero-rise mt-6"
          style={{ animationDelay: "300ms" }}
        >
          <HeroShelf books={books} />
        </div>
      </div>
    </section>
  );
}
