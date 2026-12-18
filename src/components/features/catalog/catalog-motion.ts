"use client";

import * as React from "react";
import type { Variants } from "motion/react";

/**
 * Shared stagger-item variants for catalog cards and list rows.
 *
 * Reduced motion keeps the opacity hand-off but drops the 8px rise and the
 * duration, so the grid still swaps cleanly without sliding.
 */
export function useCatalogItemVariants(reduced: boolean): Variants {
  return React.useMemo<Variants>(
    () => ({
      hidden: { opacity: 0, y: reduced ? 0 : 8 },
      visible: {
        opacity: 1,
        y: 0,
        transition: {
          duration: reduced ? 0 : 0.25,
          ease: [0.22, 1, 0.36, 1],
        },
      },
    }),
    [reduced],
  );
}
