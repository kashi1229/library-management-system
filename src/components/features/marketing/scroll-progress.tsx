"use client";

import * as React from "react";
import { useMediaQuery } from "@/hooks/use-media-query";

/**
 * A hairline reading-progress bar pinned to the top of the viewport.
 *
 * **Only on the landing page.** It is a page-length affordance, and a reader inside
 * the app is looking at a dashboard or a form where "how far through the document am
 * I" is not a question they have.
 *
 * **rAF + a transform, not framer-motion (spec 23).** Unit 22 carried `motion/react`
 * into this file for one spring — the last such import on the landing, and part of
 * the mobile Performance gap Unit 20 measured. The bar is now a single `scaleX`
 * transform written from a passive scroll listener throttled to one animation frame:
 * no library, no per-frame `setState` — the DOM is written directly and React never
 * re-renders for scroll.
 *
 * **Under reduced motion the bar is simply absent.** It is the only thing on the
 * page whose entire purpose is motion; a static version of it would be a decorative
 * rule with a progress reading, which is worse than no bar.
 */
export function ScrollProgress() {
  const reduced = useMediaQuery("(prefers-reduced-motion: reduce)");
  const barRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (reduced) return;
    if (typeof window === "undefined") return;

    const bar = barRef.current;
    if (!bar) return;

    let frame = 0;

    const paint = () => {
      frame = 0;
      const document_ = document.documentElement;
      const max = document_.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      bar.style.transform = `scaleX(${progress})`;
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
    };
  }, [reduced]);

  if (reduced) return null;

  return (
    <div
      ref={barRef}
      aria-hidden="true"
      className="fixed inset-x-0 top-0 z-50 h-0.5 origin-left bg-foreground/30 will-change-transform"
      style={{ transform: "scaleX(0)" }}
    />
  );
}
