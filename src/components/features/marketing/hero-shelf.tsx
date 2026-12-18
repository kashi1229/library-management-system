"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BookCover } from "@/components/common/book-cover";
import { cn } from "@/lib/utils";
import type { CatalogBook } from "@/types";

/**
 * The hero shelf — Folio's row of real hardcovers, adapted to Athenaeum's
 * newest accessions.
 *
 * Every book is a real catalog link wearing its own Cloudinary cover (or the
 * generated fallback plate). The row runs diagonally from the newest book at
 * bottom right back to older ones up-left, built from CSS 3D faces (cover +
 * fore-edge page block) rather than WebGL so the hero paints immediately.
 *
 * The pointer wave is one vertical spring per book, integrated in four
 * substeps per frame with cached page coordinates and `--lift` / `--tilt`
 * custom properties written directly to the DOM. No React render per frame.
 * Touch pointers and `prefers-reduced-motion` never start the loop.
 *
 * The accession slip on the left (above on small screens) previews whichever
 * book has focus or the pointer; it defaults to the newest title.
 */
export function HeroShelf({ books }: { books: CatalogBook[] }) {
  const shelfRef = React.useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = React.useState(0);
  const count = books.length;
  const safeIndex = count === 0 ? 0 : Math.min(activeIndex, count - 1);
  const activeBook = books[safeIndex] ?? null;
  const onShelf = activeBook ? activeBook.effectiveAvailable > 0 : false;

  React.useEffect(() => {
    const shelf = shelfRef.current;
    if (!shelf || count === 0) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const slots = Array.from(
      shelf.querySelectorAll<HTMLElement>(".hero-book-slot"),
    );
    if (slots.length === 0) return;

    const K = 70;
    const C = 12.5;
    const SUBSTEPS = 4;
    const MAX_DT = 0.05;

    const state = slots.map(() => ({ y: 0, v: 0 }));
    let centers = slots.map(() => ({ x: 0, y: 0, lift: 0, visible: false }));
    let raf = 0;
    let last = 0;
    let pointerActive = false;
    let px = 0;
    let py = 0;

    const measure = () => {
      centers = slots.map((slot) => {
        const width = slot.offsetWidth;
        const height = slot.offsetHeight;
        if (width === 0 || height === 0) {
          return { x: 0, y: 0, lift: 0, visible: false };
        }
        // offsetLeft/offsetTop ignore transforms, so cached centers stay put
        // while the spring is lifting the slot.
        let x = slot.offsetLeft + width / 2;
        let y = slot.offsetTop + height / 2;
        let parent = slot.offsetParent as HTMLElement | null;
        while (parent) {
          x += parent.offsetLeft;
          y += parent.offsetTop;
          parent = parent.offsetParent as HTMLElement | null;
        }
        return { x, y, lift: Math.min(46, height * 0.26), visible: true };
      });
    };

    const tick = (now: number) => {
      const elapsed = last === 0 ? 16 : now - last;
      last = now;
      const dt = Math.min(MAX_DT, Math.max(0.001, elapsed / 1000));
      const h = dt / SUBSTEPS;
      const spread = Math.max(window.innerWidth, window.innerHeight) * 0.095;
      const invSpread = 1 / (spread * spread);
      let moving = false;

      for (let i = 0; i < slots.length; i++) {
        const center = centers[i];
        let target = 0;
        if (pointerActive && center.visible) {
          const dx = center.x - px;
          const dy = (center.y - py) * 0.55;
          const influence = Math.exp(-(dx * dx + dy * dy) * invSpread);
          target = influence * center.lift;
        }

        const spring = state[i];
        for (let step = 0; step < SUBSTEPS; step++) {
          spring.v += ((target - spring.y) * K - spring.v * C) * h;
          spring.y += spring.v * h;
        }

        if (Math.abs(spring.y) < 0.02 && Math.abs(spring.v) < 0.2 && target < 0.02) {
          spring.y = 0;
          spring.v = 0;
        }
        if (spring.y !== 0 || spring.v !== 0 || target > 0) moving = true;

        const slot = slots[i];
        if (slot) {
          slot.style.setProperty("--lift", spring.y.toFixed(2));
          const tilt = Math.max(-3, Math.min(3, -spring.v * 0.012));
          slot.style.setProperty("--tilt", `${tilt.toFixed(2)}deg`);
        }
      }

      if (moving || pointerActive) {
        raf = window.requestAnimationFrame(tick);
      } else {
        raf = 0;
        last = 0;
        for (const slot of slots) {
          slot.style.removeProperty("--lift");
          slot.style.removeProperty("--tilt");
        }
      }
    };

    const kick = () => {
      if (raf) return;
      last = 0;
      raf = window.requestAnimationFrame(tick);
    };

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      pointerActive = true;
      px = event.clientX + window.scrollX;
      py = event.clientY + window.scrollY;
      kick();
    };

    const onPointerLeave = () => {
      pointerActive = false;
      kick();
    };

    measure();
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("blur", onPointerLeave);
    document.documentElement.addEventListener("pointerleave", onPointerLeave);
    window.addEventListener("resize", measure);
    const observer = new ResizeObserver(measure);
    observer.observe(shelf);

    return () => {
      if (raf) window.cancelAnimationFrame(raf);
      observer.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("blur", onPointerLeave);
      document.documentElement.removeEventListener("pointerleave", onPointerLeave);
      window.removeEventListener("resize", measure);
      for (const slot of slots) {
        slot.style.removeProperty("--lift");
        slot.style.removeProperty("--tilt");
      }
    };
  }, [count]);

  return (
    <div className="grid gap-6 md:grid-cols-[minmax(0,15rem)_minmax(0,1fr)] md:items-end md:gap-7 lg:grid-cols-[minmax(0,17.5rem)_minmax(0,1fr)] lg:gap-10">
      <aside aria-label="Accession preview" className="min-w-0">
        <div className="rounded-[22px] border border-border bg-surface/95 p-5 shadow-soft sm:p-6">
          <div className="flex items-center justify-between gap-3 border-b border-border pb-3">
            <span className="font-mono text-caption tabular-nums text-muted-foreground">
              {activeBook
                ? `Accession ${String(safeIndex + 1).padStart(2, "0")} / ${String(count).padStart(2, "0")}`
                : "Newest in the catalog"}
            </span>
            {activeBook ? (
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
          </div>

          {activeBook ? (
            <>
              <p className="mt-3.5 text-balance font-display text-[1.35rem] leading-tight font-medium tracking-[-0.01em] text-foreground">
                {activeBook.title}
              </p>
              <p className="mt-1 truncate text-small text-muted-foreground">
                {activeBook.authors.join(", ")}
              </p>
              <p className="mt-2 font-mono text-caption text-muted-foreground">
                {activeBook.category.name}
                {activeBook.publishedYear ? ` · ${activeBook.publishedYear}` : ""}
              </p>

              <div className="mt-4 border-t border-border pt-1.5">
                <Link
                  href={`/catalog/${activeBook.slug}`}
                  className="group inline-flex min-h-11 items-center gap-2 rounded-full text-small font-medium text-accent-ink underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/45"
                >
                  Open the catalog record
                  <span
                    aria-hidden="true"
                    className="grid size-6 place-items-center rounded-full bg-accent-soft transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transform-none"
                  >
                    <ArrowRight className="size-3.5" strokeWidth={1.75} />
                  </span>
                </Link>
              </div>
            </>
          ) : (
            <p className="mt-3.5 max-w-xs text-pretty text-small text-muted-foreground">
              Nothing has been catalogued yet. New titles appear here as they
              are added, and the search above covers the whole catalog.
            </p>
          )}
        </div>
      </aside>

      <div ref={shelfRef} className="min-w-0">
        {count > 0 ? (
          <div
            className="hero-shelf"
            role="list"
            aria-label="Newest accessions on the shelf"
          >
            {books.map((book, index) => (
              <div
                key={book._id}
                role="listitem"
                className="hero-book-slot"
                style={{ "--i": index } as React.CSSProperties}
              >
                <Link
                  href={`/catalog/${book.slug}`}
                  aria-label={`${book.title} by ${book.authors.join(", ")}`}
                  onPointerEnter={() => setActiveIndex(index)}
                  onFocus={() => setActiveIndex(index)}
                  className="hero-book"
                  style={{
                    animationDelay: `${140 + (count - 1 - index) * 55}ms`,
                  }}
                >
                  <span className="hero-book__inner">
                    <span className="hero-book__cover">
                      <BookCover
                        publicId={book.cover?.publicId}
                        url={book.cover?.url}
                        title={book.title}
                        author={book.authors[0]}
                        categoryColor={book.category.color}
                        width={280}
                        sizes="(max-width: 639px) 90px, (max-width: 1023px) 112px, 140px"
                        eager
                        alt=""
                        className="rounded-l-[3px] rounded-r-[6px] border-0 shadow-none"
                      />
                    </span>
                    <span aria-hidden="true" className="hero-book__pages" />
                  </span>
                </Link>
              </div>
            ))}
          </div>
        ) : null}
      </div>
    </div>
  );
}
