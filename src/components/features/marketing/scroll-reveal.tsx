"use client";

import { useEffect } from "react";

/**
 * Arms the landing's below-fold reveals.
 *
 * Elements carry `data-reveal` (and optionally `reveal-d1`/`d2`/`d3` for
 * stagger). Nothing is hidden in the SSR HTML, so no-JS, reduced-motion
 * readers, and full-page snapshots taken before any scroll always see the whole
 * page. On the first scroll (or immediately when the page was restored/a hash
 * landed mid-page) this arms only elements that are off screen, then an
 * IntersectionObserver adds `reveal-in` as they approach the viewport.
 * Renders no DOM of its own.
 */
export function ScrollReveal() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let observer: IntersectionObserver | null = null;
    const armed: HTMLElement[] = [];

    const arm = () => {
      if (observer) return;
      const nodes = Array.from(
        document.querySelectorAll<HTMLElement>("[data-reveal]"),
      );
      if (nodes.length === 0) return;

      for (const node of nodes) {
        const rect = node.getBoundingClientRect();
        const inView = rect.top < window.innerHeight * 0.96 && rect.bottom > 0;
        if (inView) continue;
        node.classList.add("reveal-armed");
        armed.push(node);
      }
      if (armed.length === 0) return;

      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            entry.target.classList.add("reveal-in");
            observer?.unobserve(entry.target);
          }
        },
        { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
      );

      for (const node of armed) observer.observe(node);
    };

    if (window.scrollY > 0) {
      arm();
    } else {
      window.addEventListener("scroll", arm, { once: true, passive: true });
    }

    return () => {
      window.removeEventListener("scroll", arm);
      observer?.disconnect();
      for (const node of armed) {
        node.classList.remove("reveal-armed", "reveal-in");
      }
    };
  }, []);

  return null;
}
