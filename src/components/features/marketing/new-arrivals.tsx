"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Star,
} from "lucide-react";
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
 * arrow scrolling and eager covers. Cards are rounded catalogue records: a
 * padded muted plinth holds the real jacket, the cover lifts softly on hover,
 * and the footer carries shelf status, rating and an arrow disc.
 *
 * Scroll reads are throttled to one animation frame, edge state only changes
 * when a boundary is actually crossed, and the progress rule is written
 * directly to the DOM.
 */
export function NewArrivals({ books }: { books: CatalogBook[] }) {
  const trackRef = React.useRef<HTMLDivElement>(null);
  const progressRef = React.useRef<HTMLDivElement>(null);
  const dragRef = React.useRef<{
    startX: number;
    startScroll: number;
    moved: boolean;
  } | null>(null);
  const frameRef = React.useRef(0);
  const [edges, setEdges] = React.useState({ start: true, end: false });

  const readEdges = React.useCallback(() => {
    frameRef.current = 0;
    const track = trackRef.current;
    if (!track) return;
    if (track.clientWidth === 0 || track.scrollWidth === 0) return;

    const start = track.scrollLeft <= 1;
    const end =
      track.scrollLeft + track.clientWidth >= track.scrollWidth - 1;

    setEdges((previous) =>
      previous.start === start && previous.end === end
        ? previous
        : { start, end },
    );

    const progress = progressRef.current;
    if (progress) {
      const max = track.scrollWidth - track.clientWidth;
      const ratio = max > 0 ? Math.min(1, Math.max(0, track.scrollLeft / max)) : 0;
      progress.style.transform = `scaleX(${ratio})`;
    }
  }, []);

  const scheduleRead = React.useCallback(() => {
    if (frameRef.current) return;
    frameRef.current = window.requestAnimationFrame(readEdges);
  }, [readEdges]);

  React.useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    scheduleRead();
    const observer = new ResizeObserver(scheduleRead);
    observer.observe(track);

    track.addEventListener("scroll", scheduleRead, { passive: true });
    return () => {
      if (frameRef.current) window.cancelAnimationFrame(frameRef.current);
      frameRef.current = 0;
      observer.disconnect();
      track.removeEventListener("scroll", scheduleRead);
    };
  }, [scheduleRead, books.length]);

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

        <div
          data-reveal
          className="mt-8 flex flex-wrap items-end justify-between gap-4"
        >
          <h2
            id="accessions-heading"
            className="max-w-xl text-balance font-display text-4xl font-medium leading-[1.04] tracking-[-0.025em] text-foreground sm:text-5xl"
          >
            Recently added to the shelf
          </h2>

          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-label="Scroll new arrivals left"
              disabled={edges.start}
              onClick={() => scrollBy(-1)}
              className="grid size-11 place-items-center rounded-full border border-border bg-surface text-foreground shadow-soft transition-colors hover:bg-foreground hover:text-background disabled:pointer-events-none disabled:opacity-35 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/45"
            >
              <ChevronLeft aria-hidden="true" strokeWidth={1.5} className="size-5" />
            </button>
            <button
              type="button"
              aria-label="Scroll new arrivals right"
              disabled={edges.end}
              onClick={() => scrollBy(1)}
              className="grid size-11 place-items-center rounded-full border border-border bg-surface text-foreground shadow-soft transition-colors hover:bg-foreground hover:text-background disabled:pointer-events-none disabled:opacity-35 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/45"
            >
              <ChevronRight aria-hidden="true" strokeWidth={1.5} className="size-5" />
            </button>
          </div>
        </div>

        <div data-reveal className="reveal-d1 relative -mx-4 mt-8 sm:-mx-6">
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
            className="scroll-p-4 overflow-x-auto overscroll-x-contain px-4 pb-6 sm:scroll-p-6 sm:px-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/40"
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
                  className="w-[232px] shrink-0 sm:w-[252px]"
                  style={{ scrollSnapAlign: "start" }}
                >
                  <ShelfCard book={book} />
                </li>
              ))}
            </ul>
          </div>

          <div
            aria-hidden="true"
            className="pointer-events-none mx-4 h-px overflow-hidden bg-border sm:mx-6"
          >
            <div
              ref={progressRef}
              className="h-full w-full origin-left scale-x-0 bg-accent will-change-transform"
            />
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-4">
          <p className="text-small text-muted-foreground">
            Updated as new titles are catalogued.
          </p>

          <Link
            href={`${ROUTES.catalog}?sort=newest`}
            className="group inline-flex min-h-11 items-center gap-1.5 rounded-full text-small font-medium text-accent-ink underline-offset-4 transition-colors hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/45"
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
    <article className="group relative flex h-full flex-col overflow-hidden rounded-[22px] border border-border bg-surface transition-[border-color,box-shadow] duration-300 hover:border-foreground/20 hover:shadow-soft">
      <Link
        href={`/catalog/${book.slug}`}
        className="flex flex-1 flex-col focus-visible:outline-none"
      >
        <span className="sr-only">{book.title}</span>

        <div className="flex justify-center bg-muted/80 px-6 pt-7 pb-6">
          <BookCover
            publicId={book.cover?.publicId}
            url={book.cover?.url}
            title={book.title}
            author={book.authors[0]}
            categoryColor={book.category.color}
            width={340}
            sizes="(max-width: 640px) 232px, 252px"
            eager
            className="w-[68%] rounded-l-[3px] rounded-r-[5px] border-0 shadow-lift transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1.5 group-hover:scale-[1.02] motion-reduce:transform-none"
          />
        </div>

        <div className="flex flex-1 flex-col justify-between p-5">
          <div>
            <p className="text-caption text-muted-foreground">
              {book.category.name}
              {book.publishedYear ? ` · ${book.publishedYear}` : ""}
            </p>
            <h3 className="mt-2 line-clamp-2 text-pretty font-display text-xl font-medium leading-snug tracking-[-0.01em] text-foreground">
              {book.title}
            </h3>
            <p className="mt-1.5 line-clamp-1 text-small text-muted-foreground">
              {book.authors.join(", ")}
            </p>
          </div>

          <div className="mt-4 flex items-center justify-between gap-2 border-t border-border pt-3 text-caption text-muted-foreground">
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
            <span className="flex shrink-0 items-center gap-2">
              {book.ratingCount > 0 ? (
                <span className="flex items-center gap-1 tabular-nums">
                  <Star
                    className="size-3 fill-accent text-accent"
                    aria-hidden="true"
                  />
                  {book.ratingAvg.toFixed(1)}
                </span>
              ) : null}
              <span
                aria-hidden="true"
                className="grid size-7 place-items-center rounded-full border border-border bg-background text-muted-foreground transition-colors duration-200 group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground"
              >
                <ArrowUpRight className="size-3.5" strokeWidth={1.75} />
              </span>
            </span>
          </div>
        </div>
      </Link>

      {/* Focus ring overlay */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[22px] transition-shadow group-focus-within:ring-2 group-focus-within:ring-ring"
      />
    </article>
  );
}
