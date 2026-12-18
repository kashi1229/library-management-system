"use client";

import * as React from "react";
import { ArrowUp } from "lucide-react";
import { useMediaQuery } from "@/hooks/use-media-query";

/**
 * Floating "Back to Top" navigation button.
 *
 * Appears when the reader scrolls past 450px, and smooth-scrolls to the top
 * when tapped (instantly under reduced motion).
 *
 * **CSS transitions, not framer-motion (spec 23).** Unit 22 used
 * `AnimatePresence` + `whileHover` for an 11px button — the last remaining
 * `motion/react` import on the landing, part of the mobile Performance gap
 * Unit 20 measured. The visibility is now a boolean whose two states are
 * pure CSS (opacity, translate, pointer-events), so there is no animation
 * library in the landing's client bundle at all.
 */
export function BackToTop() {
  const [visible, setVisible] = React.useState(false);
  const reduced = useMediaQuery("(prefers-reduced-motion: reduce)");

  React.useEffect(() => {
    let frame = 0;

    const paint = () => {
      frame = 0;
      setVisible(window.scrollY > 450);
    };

    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(paint);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: reduced ? "auto" : "smooth",
    });
  };

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label="Scroll back to top"
      tabIndex={visible ? 0 : -1}
      aria-hidden={!visible}
      className={`fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] end-[max(1.25rem,env(safe-area-inset-right))] z-40 grid size-11 place-items-center rounded-full border border-border bg-surface/90 text-muted-foreground shadow-lift backdrop-blur-md transition-[opacity,transform,border-color,color] duration-200 hover:border-foreground/25 hover:text-foreground focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring/45 motion-reduce:transition-none ${
        visible
          ? "pointer-events-auto translate-y-0 opacity-100"
          : "pointer-events-none translate-y-2 opacity-0"
      }`}
    >
      <ArrowUp className="size-4" aria-hidden="true" strokeWidth={1.5} />
    </button>
  );
}
