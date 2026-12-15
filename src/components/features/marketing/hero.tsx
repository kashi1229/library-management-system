import Link from "next/link";
import { ArrowRight, ArrowUpRight, UserPlus } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { BookCover } from "@/components/common/book-cover";
import { HeroSearch } from "@/components/features/marketing/hero-search";
import { cn } from "@/lib/utils";
import { ROUTES } from "@/lib/constants";
import type { CatalogBook } from "@/types";

/**
 * Hero — "Front matter" (spec 23).
 *
 * The opening of the landing as the opening of a publication: a masthead
 * hairline row, then the headline at monument scale, then the one live line
 * of facts, then the search — the primary action — and the plate of the
 * latest accession standing in the right column like a plate in a book.
 *
 * What is deliberately *not* here, from the Register and before it: no
 * catalogue-card costume, no tilt, no stamps, no grain. The type is the
 * imagery; the cover is the only picture; every number is read from the
 * database by `getPublicStats()`, never painted on.
 *
 * The entrance stays CSS-only (`.hero-rise`): it paints at first paint,
 * before any JavaScript — the LCP lesson from Unit 20, kept.
 */
const CONTENTS = [
  { href: "#figures", label: "Figures" },
  { href: "#shelves", label: "Shelves" },
  { href: "#accessions", label: "Accessions" },
  { href: "#membership", label: "Membership" },
] as const;

export function Hero({
  book,
  libraryName,
  figures,
}: {
  book: CatalogBook | null;
  libraryName: string;
  figures: { books: number; copies: number; members: number };
}) {
  return (
    <section className="relative border-b border-border">
      {/* Masthead: the publication's running head, and the page contents. */}
      <div className="container-page flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b border-border py-2.5">
        <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-muted-foreground">
          <span className="font-semibold text-foreground">{libraryName}</span>
          <span aria-hidden="true" className="mx-2 text-border">
            /
          </span>
          Reading room
        </p>
        <nav aria-label="Page contents" className="order-last w-full sm:order-none sm:w-auto">
          <ul className="flex flex-wrap items-baseline gap-x-1 gap-y-1">
            {CONTENTS.map((item, index) => (
              <li key={item.href} className="flex items-baseline">
                <a
                  href={item.href}
                  className="rounded-sm px-1.5 py-1 font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/45"
                >
                  {item.label}
                </a>
                {index < CONTENTS.length - 1 ? (
                  <span aria-hidden="true" className="font-mono text-[11px] text-border">
                    ·
                  </span>
                ) : null}
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="container-page pb-14 pt-10 sm:pb-16 sm:pt-14 lg:pb-20">
        <div className="grid gap-10 sm:mt-4 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-14">
          {/* ——— Left: the headline, the live line, the search ——— */}
          <div className="min-w-0 lg:col-start-1 lg:row-start-1">
            <h1 className="hero-rise max-w-[12ch] font-display text-[clamp(3rem,7.5vw,6.75rem)] font-semibold leading-[0.95] tracking-[-0.035em] text-foreground">
              Every story, within <em className="italic text-accent">reach.</em>
            </h1>

            <p
              className="hero-rise mt-7 flex flex-wrap items-baseline gap-x-3 gap-y-1 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-muted-foreground"
              style={{ animationDelay: "200ms" }}
            >
              <span aria-hidden="true" className="size-1.5 self-center rounded-full bg-success" />
              <span className="tabular-nums">{figures.books} titles accessioned</span>
              <span aria-hidden="true" className="text-border">
                ·
              </span>
              <span className="tabular-nums">{figures.copies} copies on shelf</span>
              <span aria-hidden="true" className="text-border">
                ·
              </span>
              <span className="tabular-nums">{figures.members} members</span>
            </p>
          </div>

          <div
            className="hero-rise min-w-0 lg:col-start-1 lg:row-start-2"
            style={{ animationDelay: "280ms" }}
          >
            <p className="max-w-xl text-pretty text-body text-muted-foreground md:text-lg">
              The catalog, the circulation desk and the hold queue of{" "}
              {libraryName} — one register, kept current to the minute. Look a
              book up, take it home, and let the ledger do its own bookkeeping.
            </p>

            <div className="mt-7 max-w-xl">
              <HeroSearch className="max-w-none" />
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
              <div>
                <Link
                  href={ROUTES.catalog}
                  className={buttonVariants({
                    size: "lg",
                    className: "shadow-md hover:shadow-lg transition-all",
                  })}
                >
                  Browse the catalog
                  <ArrowRight aria-hidden="true" className="size-4" />
                </Link>
              </div>
              <div>
                <Link
                  href={ROUTES.register}
                  className={buttonVariants({
                    size: "lg",
                    variant: "outline",
                    className: "bg-surface/60 hover:bg-muted shadow-sm transition-all",
                  })}
                >
                  <UserPlus aria-hidden="true" className="size-4 text-accent" />
                  Create member account
                </Link>
              </div>
            </div>
          </div>

          {/* ——— Right: the latest accession, as a plate ——— */}
          <div
            className="hero-rise min-w-0 lg:col-start-2 lg:row-span-2 lg:row-start-1"
            style={{ animationDelay: "360ms" }}
          >
            <AccessionPlate book={book} />
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * The latest accession as a plate: the real cover standing on a hairline
 * plinth, its record beneath it as caption typography. No card box — the
 * plate sits directly on the page, the way a figure does in a printed book.
 * Fields that do not exist on the record (`shelfLocation`, `isbn` may be
 * null) simply don't print rather than showing a placeholder.
 */
function AccessionPlate({ book }: { book: CatalogBook | null }) {
  const onShelf = book ? book.effectiveAvailable > 0 : false;

  return (
    <figure className="max-w-md lg:max-w-none">
      <figcaption className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-y border-border py-2.5">
        <span className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-muted-foreground">
          Latest accession
        </span>
        {book ? (
          <span
            className={cn(
              "font-mono text-[11px] font-semibold uppercase tracking-[0.14em]",
              onShelf ? "text-success-ink" : "text-warning-ink",
            )}
          >
            {onShelf ? "On shelf" : "On loan"}
          </span>
        ) : (
          <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-accent-ink">
            Accessioning
          </span>
        )}
      </figcaption>

      {book ? (
        <>
          <div className="mt-6 flex gap-5 sm:gap-6">
            {/*
             * The cover link repeats the title link's destination with no
             * text of its own — the title below is the accessible way in,
             * so this one is hidden from the tab order and the a11y tree.
             */}
            <Link
              href={`/catalog/${book.slug}`}
              aria-hidden="true"
              tabIndex={-1}
              className="w-36 shrink-0 focus-visible:outline-none sm:w-44"
            >
              <BookCover
                publicId={book.cover?.publicId}
                url={book.cover?.url}
                title={book.title}
                author={book.authors[0]}
                categoryColor={book.category.color}
                width={352}
                sizes="(max-width: 640px) 144px, 176px"
                priority
                alt=""
                className="shadow-soft"
              />
            </Link>

            <div className="min-w-0 flex-1">
              <h2 className="text-balance font-display text-h3 font-semibold leading-snug tracking-[-0.02em] text-foreground">
                <Link
                  href={`/catalog/${book.slug}`}
                  className="underline-offset-4 hover:underline focus-visible:outline-none"
                >
                  {book.title}
                </Link>
              </h2>
              <p className="mt-1.5 text-small text-muted-foreground">
                {book.authors.join(", ")}
              </p>
            </div>
          </div>

          <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-3 border-t border-border pt-4 text-small">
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

          <div className="mt-5 border-t border-border pt-3.5">
            <Link
              href={`/catalog/${book.slug}`}
              className="group inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-accent-ink underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/45"
            >
              Open full record
              <ArrowUpRight
                aria-hidden="true"
                className="size-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </Link>
          </div>
        </>
      ) : (
        <p className="mt-6 text-pretty text-small text-muted-foreground">
          Nothing accessioned yet — volumes appear here as cataloguing
          completes. The lookup above still searches the whole catalog.
        </p>
      )}
    </figure>
  );
}

/** One caption field: small-caps term over the value, stacked. */
function PlateField({
  term,
  mono = false,
  children,
}: {
  term: string;
  mono?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className="min-w-0">
      <dt className="font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-muted-foreground">
        {term}
      </dt>
      <dd
        className={cn(
          "mt-0.5 truncate text-foreground",
          mono && "font-mono text-caption tabular-nums",
        )}
      >
        {children}
      </dd>
    </div>
  );
}
