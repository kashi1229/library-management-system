import { useCallback, useSyncExternalStore } from "react";

/**
 * Hydration-safe media query, built on `useSyncExternalStore` the way
 * `useIsHydrated()` is (ui-context.md §Hydration Rules): the server snapshot
 * answers `false` — matching what a server render may assume — and the client
 * snapshot reads the live `matchMedia` state, so the first client frame agrees
 * with the server paint and the value corrects on the next frame without a
 * `setState`-in-effect render (treated as a real defect in this codebase).
 *
 * Introduced for the landing's scroll utilities (spec 23): they need
 * `prefers-reduced-motion` without importing `motion/react`, whose runtime
 * was part of the mobile Performance gap Unit 20 measured.
 */
export function useMediaQuery(query: string): boolean {
  const subscribe = useCallback(
    (onChange: () => void) => {
      const media = window.matchMedia(query);
      media.addEventListener("change", onChange);
      return () => media.removeEventListener("change", onChange);
    },
    [query],
  );

  const getSnapshot = useCallback(
    () => window.matchMedia(query).matches,
    [query],
  );

  return useSyncExternalStore(subscribe, getSnapshot, () => false);
}
