import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";
import { BookCover } from "@/components/common/book-cover";
import { HeroSearch } from "@/components/features/marketing/hero-search";
import { cn } from "@/lib/utils";
import { ROUTES } from "@/lib/constants";
import type { CatalogBook } from "@/types";

/**
 * Hero — the reading room's opening spread.
 *
 * Left: the statement, the one-line explanation, the lookup, and the live
 * counts. Right: the newest accession as a real catalog record — cover in a
 * tinted well, title and authors, then subject, shelf, year and ISBN.
 *
 * The actions are deliberately few: the search is the primary action, the
 * catalog link is the quiet second, and membership waits for the close of the
 * page. Every number is read from `getPublicStats()`; the cover is the only
 * picture, and it is a real jacket rather than a decorative stack.
 *
 * The entrance stays CSS-only (`.hero-rise`): it paints at first paint, before
 * any JavaScript, so the LCP element is never waiting on hydration.
 */
const CONTENTS = [
  { href: "#figures", label: "Figures" },
  { href: "#shelves", label: "Shelves" },
  { href: "#accessions", label: "Accessions" },
  { href: "#membership", label: "Membership" },
] as const;

export function Hero({
  book,
  figures,
}: {
  book: CatalogBook | null;
  figures: { books: number; copies: number; members: number };
}) {
  return (
    <section className="relative border-b border-border">
      {/* Running head: where we are, and what is on the page. */}
      <div className="container-page flex flex-wrap items-center justify-between gap-x-6 gap-y-1 border-b border-border py-2.5">
        <p className="text-small text-muted-foreground">
          University library catalog and circulation
        </p>
        <nav aria-label="Page contents">
          <ul className="flex flex-wrap items-center gap-x-1 gap-y-1">
            {CONTENTS.map((item, index) => (
              <li key={item.href} className="flex items-center">
                <a
                  href={item.href}
                  className="inline-flex min-h-9 items-center rounded-sm px-1.5 text-small text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/45"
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

      <div className="container-page pb-16 pt-12 sm:pt-16 lg:pb-14 lg:pt-12">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16">
          {/* ——— Left: statement, lookup, live counts ——— */}
          <div className="min-w-0">
            <h1 className="hero-rise max-w-[15ch] font-display text-[clamp(2.75rem,5.6vw,4.5rem)] font-medium leading-[1.02] tracking-[-0.02em] text-foreground">
              The library, from catalog to return
            </h1>

            <div className="hero-rise" style={{ animationDelay: "120ms" }}>
              <p className="mt-6 max-w-lg text-pretty text-body text-muted-foreground md:text-lg">
                Search the catalog, borrow from the desk, and keep every hold,
                renewal, and fine in one place.
              </p>

              <div className="mt-7 max-w-xl">
                <HeroSearch className="max-w-none" />
              </div>

              <p className="mt-6 flex flex-wrap items-center gap-x-2 gap-y-1 text-small text-muted-foreground">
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
                className="group mt-1 inline-flex min-h-11 items-center gap-1.5 rounded-sm text-small font-medium text-accent-ink underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/45"
              >
                Browse the full catalog
                <ArrowRight
                  aria-hidden="true"
                  className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transform-none"
                />
              </Link>
            </div>
          </div>

          {/* ——— Right: the newest accession, as a catalog record ——— */}
          <div
            className="hero-rise min-w-0"
            style={{ animationDelay: "200ms" }}
          >
            <AccessionPlate book={book} />
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * The newest accession as a catalog record: a surface panel, a tinted well for
 * the real jacket, and the fields a reader would find on the record itself.
 * Fields that do not exist on the book (`shelfLocation`, `isbn` may be null)
 * simply do not print rather than showing a placeholder.
 */
function AccessionPlate({ book }: { book: CatalogBook | null }) {
  const onShelf = book ? book.effectiveAvailable > 0 : false;

  return (
    <figure className="rounded-xl border border-border bg-surface p-5 sm:p-6">
      <figcaption className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <span className="text-small font-medium text-foreground">
          Newest in the catalog
        </span>
        {book ? (
          <span className="inline-flex items-center gap-1.5 text-small text-muted-foreground">
            <span
              aria-hidden="true"
              className={cn(
                "size-1.5 rounded-full",
                onShelf ? "bg-success" : "bg-warning",
              )}
            />
            {onShelf ? "On shelf" : "On loan"}
          </span>
        ) : null}
      </figcaption>

      {book ? (
        <>
          <div className="mt-4 flex min-h-[17.5rem] items-center justify-center rounded-lg bg-muted/70 px-6 py-5">
            {/*
             * The cover link repeats the title link's destination with no text
             * of its own — the title below is the accessible way in, so this one
             * is hidden from the tab order and the a11y tree.
             */}
            <Link
              href={`/catalog/${book.slug}`}
              aria-hidden="true"
              tabIndex={-1}
              className="block w-[152px] shrink-0 focus-visible:outline-none sm:w-[160px]"
            >
              <BookCover
                publicId={book.cover?.publicId}
                url={book.cover?.url}
                title={book.title}
                author={book.authors[0]}
                categoryColor={book.category.color}
                width={320}
                sizes="(max-width: 640px) 152px, 160px"
                priority
                alt=""
                className="shadow-lift"
              />
            </Link>
          </div>

          <h2 className="mt-4 text-balance font-display text-2xl font-medium leading-snug tracking-normal text-foreground">
            <Link
              href={`/catalog/${book.slug}`}
              className="underline-offset-4 hover:underline focus-visible:outline-none"
            >
              {book.title}
            </Link>
          </h2>
          <p className="mt-1 text-small text-muted-foreground">
            {book.authors.join(", ")}
          </p>

          <dl className="mt-4 grid grid-cols-2 gap-x-6 gap-y-3 border-t border-border pt-3.5">
            <PlateField term="Subject">{book.category.name}</PlateField>
            {book.shelfLocation ? (
              <PlateField term="Shelf" mono>
                {book.shelfLocation}
              </PlateField>
            ) : null}
            <PlateField term="Published" mono>
              {book.publishedYear ?? "—"}
            </PlateField>
            {book.isbn ? (
              <PlateField term="ISBN" mono>
                {book.isbn}
              </PlateField>
            ) : null}
          </dl>

          <div className="mt-4 border-t border-border pt-1">
            <Link
              href={`/catalog/${book.slug}`}
              className="group inline-flex min-h-11 items-center gap-1.5 rounded-sm text-small font-medium text-accent-ink underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/45"
            >
              Open the catalog record
              <ArrowRight
                aria-hidden="true"
                className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transform-none"
              />
            </Link>
          </div>
        </>
      ) : (
        <div className="mt-4 flex min-h-[17.5rem] items-center justify-center rounded-lg bg-muted/70 px-6 py-5">
          <p className="max-w-xs text-pretty text-small text-muted-foreground">
            Nothing has been catalogued yet. New titles appear here as they are
            added, and the search above covers the whole catalog.
          </p>
        </div>
      )}
    </figure>
  );
}

/** One record field: a small muted term over a 14px value. */
function PlateField({
  term,
  mono = false,
  children,
}: {
  term: string;
  mono?: boolean;
  children: ReactNode;
}) {
  return (
    <div className="min-w-0">
      <dt className="text-caption text-muted-foreground">{term}</dt>
      <dd
        className={cn(
          "mt-0.5 truncate text-small text-foreground",
          mono && "font-mono tabular-nums",
        )}
      >
        {children}
      </dd>
    </div>
  );
}
