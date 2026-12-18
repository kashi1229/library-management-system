"use client";

import * as React from "react";

/**
 * Pointer tilt for the catalog's CSS 3D book objects, adapted from Shelf Hero's
 * turned cover.
 *
 * The handlers sit on the card or plinth (never transformed), so the reference
 * rectangle is stable; the rotation is written as `--tilt-x` / `--tilt-y` custom
 * properties on the book element itself, letting CSS interpolate the transform
 * without a React render per pointer move.
 *
 * Touch pointers and `prefers-reduced-motion` are skipped entirely, and the
 * custom properties are removed on leave/cancel so the resting pose returns.
 */
export function useBookTilt() {
  const bookRef = React.useRef<HTMLDivElement>(null);

  const onPointerMove = React.useCallback(
    (event: React.PointerEvent<HTMLElement>) => {
      if (event.pointerType === "touch") return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const book = bookRef.current;
      if (!book) return;

      const rect = event.currentTarget.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;

      const nx = clamp(((event.clientX - rect.left) / rect.width) * 2 - 1);
      const ny = clamp(((event.clientY - rect.top) / rect.height) * 2 - 1);

      book.style.setProperty("--tilt-y", `${(nx * 9).toFixed(2)}deg`);
      book.style.setProperty("--tilt-x", `${(-ny * 6).toFixed(2)}deg`);
    },
    [],
  );

  const reset = React.useCallback(() => {
    const book = bookRef.current;
    if (!book) return;
    book.style.removeProperty("--tilt-y");
    book.style.removeProperty("--tilt-x");
  }, []);

  return {
    bookRef,
    onPointerMove,
    onPointerLeave: reset,
    onPointerCancel: reset,
  };
}

function clamp(value: number): number {
  return Math.max(-1, Math.min(1, value));
}
