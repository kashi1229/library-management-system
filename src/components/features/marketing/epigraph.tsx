"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

const PRINCIPLE =
  "A library runs on trust: the right copy on the shelf, the right book with the right reader, and a record that adds up at the end of the day.";

const WORDS = PRINCIPLE.split(" ");

/**
 * The interlude between chapters: the library's working principle, set
 * flush-left against a hanging accent rule the way a printed book sets a
 * pull-quote in its margin.
 *
 * Deliberately unattributed. The page has no sourced quotation to print, so it
 * states the principle the product is built on instead of borrowing a voice it
 * cannot cite.
 *
 * **Scroll-linked word illumination.** Each word carries its own opacity in
 * `--word-o`, defaulting to 1 in SSR/no-JS. A single rAF-throttled scroll
 * listener writes the custom property directly to the DOM as the quote travels
 * up the viewport — no library, no React state per frame. Under reduced motion
 * the effect never starts and CSS pins every word to full opacity.
 */
export function Epigraph() {
  const quoteRef = React.useRef<HTMLQuoteElement>(null);

  React.useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const quote = quoteRef.current;
    if (!quote) return;

    const words = Array.from(
      quote.querySelectorAll<HTMLElement>(".epigraph-word"),
    );
    if (words.length === 0) return;

    let frame = 0;

    const paint = () => {
      frame = 0;
      const vh = window.innerHeight || 1;
      const rect = quote.getBoundingClientRect();

      // While the quote is still below the viewport keep every word at full
      // opacity (and keep full-page snapshots honest); only the visible travel
      // through the viewport is scroll-linked.
      if (rect.top >= vh) {
        for (const word of words) word.style.setProperty("--word-o", "1");
        return;
      }

      const start = vh * 0.9;
      const end = vh * 0.42;
      const raw = (start - rect.top) / Math.max(1, start - end);
      const progress = Math.min(1, Math.max(0, raw));

      const total = words.length;
      const span = 5;
      const travel = total - 1 + span;

      for (let i = 0; i < total; i++) {
        const local = Math.min(1, Math.max(0, (progress * travel - i) / span));
        const opacity = 0.24 + local * 0.76;
        words[i].style.setProperty("--word-o", opacity.toFixed(3));
      }
    };

    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(paint);
    };

    paint();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      for (const word of words) word.style.removeProperty("--word-o");
    };
  }, []);

  return (
    <section
      aria-label="Our working principle"
      className="relative overflow-hidden border-b border-border bg-background py-20 md:py-28 lg:py-32"
    >
      <div className="container-page">
        <figure className="relative max-w-4xl border-l-2 border-accent pl-6 md:pl-10 lg:pl-14">
          <figcaption className="flex items-center gap-2.5 text-small font-medium text-accent-ink">
            <span
              aria-hidden="true"
              className="size-1.5 rounded-full bg-accent"
            />
            Our working principle
          </figcaption>

          <blockquote
            ref={quoteRef}
            className="mt-5 text-pretty font-display text-[clamp(1.9rem,3.6vw,3.25rem)] font-normal leading-[1.18] tracking-[-0.02em] text-foreground"
          >
            {WORDS.map((word, index) => (
              <React.Fragment key={`${word}-${index}`}>
                <span
                  className={cn(
                    "epigraph-word inline",
                    word === "right" && "font-normal italic text-accent-ink",
                  )}
                  style={{ "--word-o": 1 } as React.CSSProperties}
                >
                  {word}
                </span>{" "}
              </React.Fragment>
            ))}
          </blockquote>
        </figure>
      </div>
    </section>
  );
}
