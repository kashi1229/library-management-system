"use client";

import { CategoryIconTile } from "@/components/common/category-icon-tile";
import { CatalogSearch } from "@/components/features/catalog/catalog-toolbar";
import { cn } from "@/lib/utils";
import type { CatalogFacets } from "@/types";
import type { CatalogFilters } from "@/hooks/use-catalog-filters";

const CONTENTS = [
  { href: "#catalog-search", label: "Search" },
  { href: "#catalog-shelves", label: "Shelves" },
  { href: "#catalog-results", label: "Results" },
  { href: "#catalog-figures", label: "Figures" },
] as const;

/**
 * Catalog hero — the landing's opening-spread voice translated to the public
 * catalog: grain paper, a warm accent glow, a monumental serif headline and a
 * live shelf rail built from the same facets the filter panel uses.
 *
 * Every number here is derived from `facets` already fetched on the server —
 * title total, non-empty shelves and publication span — so the hero adds no
 * database read of its own. The entrance is `.hero-rise`, CSS-only so the
 * headline paints before hydration, and the category rail is horizontally
 * scrollable on phones and wraps from `sm` up.
 */
export function CatalogHero({
  facets,
  filters,
}: {
  facets: CatalogFacets;
  filters: CatalogFilters;
}) {
  const totalTitles = facets.categories.reduce((sum, category) => sum + category.count, 0);
  const shelves = facets.categories.filter((category) => category.count > 0).length;

  return (
    <section className="grain relative overflow-hidden border-b border-border">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(58%_44%_at_84%_0%,var(--accent-soft),transparent_72%)] opacity-70"
      />

      {/* Running head: where we are, and what is on the page. */}
      <div className="relative border-b border-border">
        <div className="container-page flex flex-wrap items-center justify-between gap-x-6 gap-y-1 py-2.5">
          <p className="text-small text-muted-foreground">Public catalog · University library</p>
          <nav aria-label="Page contents">
            <ul className="flex flex-wrap items-center gap-x-0.5 gap-y-1">
              {CONTENTS.map((item, index) => (
                <li key={item.href} className="flex items-center">
                  <a
                    href={item.href}
                    className="relative inline-flex min-h-10 items-center rounded-full px-1.5 text-small text-muted-foreground transition-colors after:absolute after:inset-x-0 after:-inset-y-1 after:content-[''] hover:bg-muted/70 hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/45 focus-visible:outline-none sm:px-2.5"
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

      <div className="container-page pt-8 pb-9 sm:pt-10 sm:pb-10 lg:pt-12 lg:pb-12">
        <p
          className="hero-rise inline-flex items-center gap-2 rounded-full border border-border bg-surface/70 px-3.5 py-1.5 text-caption font-medium text-muted-foreground backdrop-blur-sm"
          style={{ animationDelay: "40ms" }}
        >
          <span aria-hidden="true" className="size-1.5 rounded-full bg-accent" />
          Shelf index · Live catalog
        </p>

        <h1
          className="hero-rise mt-5 font-display text-[clamp(3.25rem,11vw,9.5rem)] leading-[0.84] font-medium tracking-[-0.04em] text-foreground"
          style={{ animationDelay: "90ms" }}
        >
          The catalog
        </h1>

        <div className="mt-10 grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-end lg:gap-14">
          <div className="hero-rise min-w-0" style={{ animationDelay: "160ms" }}>
            <p className="max-w-[18ch] font-display text-[clamp(1.7rem,2.9vw,2.5rem)] leading-[1.07] font-normal tracking-[-0.02em] text-foreground">
              Every title on the shelves,
              <br />
              <em className="italic text-accent-ink">ready to find.</em>
            </p>
          </div>

          <div className="hero-rise min-w-0" style={{ animationDelay: "230ms" }}>
            <CatalogSearch filters={filters} />
            <p className="mt-3 text-small text-muted-foreground">
              Search by title, author, ISBN or tag or pick a shelf below.
            </p>
          </div>
        </div>

        <p
          className="hero-rise mt-6 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-small text-muted-foreground"
          style={{ animationDelay: "290ms" }}
        >
          <span aria-hidden="true" className="size-1.5 rounded-full bg-success" />
          <span className="tabular-nums">
            {totalTitles} {totalTitles === 1 ? "title" : "titles"}
          </span>
          <span aria-hidden="true" className="text-border">
            ·
          </span>
          <span className="tabular-nums">
            {shelves} {shelves === 1 ? "shelf" : "shelves"}
          </span>
          <span aria-hidden="true" className="text-border">
            ·
          </span>
          <span className="tabular-nums">
            {facets.yearRange.from}–{facets.yearRange.to}
          </span>
        </p>

        <nav
          id="catalog-shelves"
          aria-label="Browse by shelf"
          className="hero-rise mt-6 scroll-mt-28"
          style={{ animationDelay: "340ms" }}
        >
          <ul className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-2 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0">
            <li className="shrink-0">
              <button
                type="button"
                aria-pressed={!filters.category}
                onClick={() => filters.set({ category: undefined })}
                className={railClass(!filters.category)}
              >
                All titles
                <span className="font-mono text-caption tabular-nums opacity-70">{totalTitles}</span>
              </button>
            </li>
            {facets.categories.map((category) => {
              const active = filters.category === category._id;
              return (
                <li key={category._id} className="shrink-0">
                  <button
                    type="button"
                    aria-pressed={active}
                    onClick={() =>
                      filters.set({ category: active ? undefined : category._id })
                    }
                    className={railClass(active)}
                  >
                    <CategoryIconTile
                      icon={category.icon}
                      color={category.color}
                      className="size-5 rounded-[4px] [&_svg]:size-3"
                    />
                    {category.name}
                    <span className="font-mono text-caption tabular-nums opacity-70">
                      {category.count}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </section>
  );
}

function railClass(active: boolean): string {
  return cn(
    "inline-flex min-h-10 items-center gap-2 rounded-full border px-3.5 text-small whitespace-nowrap transition-colors",
    "focus-visible:ring-2 focus-visible:ring-ring/45 focus-visible:outline-none",
    active
      ? "border-foreground bg-foreground text-background"
      : "border-border bg-surface/70 text-muted-foreground hover:bg-muted hover:text-foreground",
  );
}
