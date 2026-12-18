"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight, Star } from "lucide-react";
import { BookCover } from "@/components/common/book-cover";
import { ChapterHead } from "@/components/features/marketing/chapter";
import { ROUTES } from "@/lib/constants";
import { cn } from "@/lib/utils";
import type { CatalogBook } from "@/types";

const PAGE_STEP = 0.8;

/**
 * §03 — Recently added.
 *
 * The shelf keeps its native scroll-snap, pointer drag, edge fades, keyboard
 * arrow scrolling and eager covers. The cards are quieter than a storefront:
 * a hairline border, a flat cover, the category and year, a serif title, the
 * author, and one footer line that says whether a copy is free.
 *
 * No hover lift and no cover zoom. The only hover change is the border, so the
 * shelf reads as a row of records rather than a row of buttons competing for
 * attention.
 */
export function NewArrivals({ books }: { books: CatalogBook[] }) {
  const trackRef = React.useRef<HTMLDivElement>(null);
  const dragRef = React.useRef<{
    startX: number;
    startScroll: number;
    moved: boolean;
  } | null>(null);
  const [edges, setEdges] = React.useState({ start: true, end: false });

  const readEdges = React.useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    if (track.clientWidth === 0 || track.scrollWidth === 0) return;

    setEdges({
      start: track.scrollLeft <= 1,
      end: track.scrollLeft + track.clientWidth >= track.scrollWidth - 1,
    });
  }, []);

  React.useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    readEdges();
    const observer = new ResizeObserver(readEdges);
    observer.observe(track);

    track.addEventListener("scroll", readEdges, { passive: true });
    return () => {
      observer.disconnect();
      track.removeEventListener("scroll", readEdges);
    };
  }, [readEdges, books.length]);

  const scrollBy = (direction: 1 | -1) => {
    const track = trackRef.current;
    if (!track) return;
    track.scrollBy({
      left: direction * track.clientWidth * PAGE_STEP,
      behavior: "smooth",
    });
  };

  function onPointerDown(event: React.PointerEvent<HTMLDivElement>) {
    if (event.button !== 0) return;
    const track = trackRef.current;
    if (!track) return;
    dragRef.current = {
      startX: event.clientX,
      startScroll: track.scrollLeft,
      moved: false,
    };
  }

  function onPointerMove(event: React.PointerEvent<HTMLDivElement>) {
    const drag = dragRef.current;
    const track = trackRef.current;
    if (!drag || !track) return;

    const delta = event.clientX - drag.startX;
    if (Math.abs(delta) > 3) drag.moved = true;
    if (!drag.moved) return;

    track.scrollLeft = drag.startScroll - delta;
  }

  function onPointerUp(event: React.PointerEvent<HTMLDivElement>) {
    const track = trackRef.current;
    if (track?.hasPointerCapture(event.pointerId)) {
      track.releasePointerCapture(event.pointerId);
    }
  }

  function onClickCapture(event: React.MouseEvent<HTMLDivElement>) {
    if (!dragRef.current?.moved) return;
    event.preventDefault();
    event.stopPropagation();
    dragRef.current = { ...dragRef.current, moved: false };
  }

  function onKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      scrollBy(-1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      scrollBy(1);
    }
  }

  if (books.length === 0) return null;

  const fade = `linear-gradient(to right, transparent 0, black ${
    edges.start ? "2rem" : "0px"
  }, black calc(100% - ${edges.end ? "2rem" : "0px"}), transparent 100%)`;

  return (
    <section
      id="accessions"
      aria-labelledby="accessions-heading"
      className="scroll-mt-24 border-b border-border bg-muted/40 py-20 md:py-28"
    >
      <div className="container-page">
        <ChapterHead number="03" aside="Newest first">
          New arrivals
        </ChapterHead>

        <div className="mt-8 flex flex-wrap items-end justify-between gap-4">
          <h2
            id="accessions-heading"
            className="text-balance font-display text-3xl font-medium leading-[1.1] tracking-[-0.015em] text-foreground sm:text-4xl"
          >
            Recently added to the shelf
          </h2>

          <div className="flex items-center gap-1">
            <button
              type="button"
              aria-label="Scroll new arrivals left"
              disabled={edges.start}
              onClick={() => scrollBy(-1)}
              className="grid size-10 place-items-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground disabled:pointer-events-none disabled:opacity-35 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/45"
            >
              <ChevronLeft aria-hidden="true" strokeWidth={1.5} className="size-5" />
            </button>
            <button
              type="button"
              aria-label="Scroll new arrivals right"
              disabled={edges.end}
              onClick={() => scrollBy(1)}
              className="grid size-10 place-items-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground disabled:pointer-events-none disabled:opacity-35 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/45"
            >
              <ChevronRight aria-hidden="true" strokeWidth={1.5} className="size-5" />
            </button>
          </div>
        </div>

        <div className="relative -mx-4 mt-8 sm:-mx-6">
          <div
            ref={trackRef}
            role="region"
            aria-label="New arrivals, horizontally scrollable"
            tabIndex={0}
            onKeyDown={onKeyDown}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerCancel={onPointerUp}
            onClickCapture={onClickCapture}
            onDragStart={(event) => event.preventDefault()}
            className="scroll-p-4 overflow-x-auto overscroll-x-contain px-4 pb-4 sm:scroll-p-6 sm:px-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/40"
            style={{
              scrollSnapType: "x proximity",
              scrollbarWidth: "none",
              maskImage: fade,
              WebkitMaskImage: fade,
            }}
          >
            <ul className="flex w-max cursor-grab select-none gap-5 active:cursor-grabbing">
              {books.map((book) => (
                <li
                  key={book._id}
                  className="w-[200px] shrink-0 sm:w-[224px]"
                  style={{ scrollSnapAlign: "start" }}
                >
                  <ShelfCard book={book} />
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-2 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-4">
          <p className="text-small text-muted-foreground">
            Updated as new titles are catalogued.
          </p>

          <Link
            href={`${ROUTES.catalog}?sort=newest`}
            className="group inline-flex min-h-11 items-center gap-1.5 rounded-sm text-small font-medium text-accent-ink underline-offset-4 transition-colors hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/45"
          >
            View all new arrivals
            <ArrowRight
              aria-hidden="true"
              className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transform-none"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}

function ShelfCard({ book }: { book: CatalogBook }) {
  const onShelf = book.effectiveAvailable > 0;
  const status = onShelf
    ? `${book.effectiveAvailable} of ${book.totalCopies} available`
    : book.totalCopies === 0
      ? "No copies"
      : "On loan";

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-lg border border-border bg-surface transition-colors hover:border-foreground/25">
      <Link
        href={`/catalog/${book.slug}`}
        className="flex flex-1 flex-col focus-visible:outline-none"
      >
        <span className="sr-only">{book.title}</span>

        <div className="border-b border-border bg-muted">
          <BookCover
            publicId={book.cover?.publicId}
            url={book.cover?.url}
            title={book.title}
            author={book.authors[0]}
            categoryColor={book.category.color}
            width={340}
            sizes="(max-width: 640px) 200px, 224px"
            eager
            className="rounded-none border-0"
          />
        </div>

        <div className="flex flex-1 flex-col justify-between p-4">
          <div>
            <p className="text-caption text-muted-foreground">
              {book.category.name}
              {book.publishedYear ? ` · ${book.publishedYear}` : ""}
            </p>
            <h3 className="mt-1.5 line-clamp-2 text-pretty font-display text-lg font-medium leading-snug tracking-normal text-foreground">
              {book.title}
            </h3>
            <p className="mt-1 line-clamp-1 text-small text-muted-foreground">
              {book.authors.join(", ")}
            </p>
          </div>

          <div className="mt-3 flex items-center justify-between gap-2 border-t border-border pt-2.5 text-caption text-muted-foreground">
            <span className="flex min-w-0 items-center gap-1.5">
              <span
                aria-hidden="true"
                className={cn(
                  "size-1.5 shrink-0 rounded-full",
                  onShelf ? "bg-success" : "bg-warning",
                )}
              />
              <span className="truncate">{status}</span>
            </span>
            {book.ratingCount > 0 ? (
              <span className="flex shrink-0 items-center gap-1 tabular-nums">
                <Star
                  className="size-3 fill-accent text-accent"
                  aria-hidden="true"
                />
                {book.ratingAvg.toFixed(1)}
              </span>
            ) : null}
          </div>
        </div>
      </Link>

      {/* Focus ring overlay */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-lg transition-shadow group-focus-within:ring-2 group-focus-within:ring-ring"
      />
    </article>
  );
}
