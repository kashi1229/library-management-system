import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * The section head shared by every chapter of the landing.
 *
 * One primitive, every section the same: a small mono numeral, a sentence-case
 * label, and an optional right-hand note, held between two full-width
 * hairlines. The numbering is what makes the sections read as one document
 * rather than a stack of unrelated blocks.
 *
 * `as="h2"` where the chapter has no serif headline of its own (the figures
 * band, whose labels are the content), `p` where a serif h2 follows, so the
 * page's heading order stays h1 → h2 → h3.
 *
 * `inverse` uses the band tokens rather than `primary-foreground` so the head
 * stays warm paper ink on the forest band in both themes.
 */
export function ChapterHead({
  number,
  children,
  aside,
  as = "p",
  tone = "paper",
  className,
}: {
  /** Two-digit chapter numeral, e.g. "01". */
  number: string;
  children: ReactNode;
  /** Right-hand note, muted and sentence case. */
  aside?: ReactNode;
  as?: "p" | "h2";
  /** `paper` for the page background, `inverse` for the forest band. */
  tone?: "paper" | "inverse";
  className?: string;
}) {
  const Tag = as;
  const tones = {
    paper: {
      line: "border-border",
      numeral: "text-muted-foreground",
      label: "text-foreground",
      aside: "text-muted-foreground",
    },
    inverse: {
      line: "border-band-line",
      numeral: "text-band-muted",
      label: "text-band-foreground",
      aside: "text-band-muted",
    },
  } as const;

  return (
    <Tag
      className={cn(
        "flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-y py-3",
        tones[tone].line,
        className,
      )}
    >
      <span className="flex items-baseline gap-3">
        <span
          aria-hidden="true"
          className={cn(
            "font-mono text-caption tabular-nums",
            tones[tone].numeral,
          )}
        >
          {number}
        </span>
        <span
          className={cn(
            "font-sans text-small font-medium tracking-normal",
            tones[tone].label,
          )}
        >
          {children}
        </span>
      </span>
      {aside ? (
        <span
          className={cn(
            "font-sans text-small tracking-normal",
            tones[tone].aside,
          )}
        >
          {aside}
        </span>
      ) : null}
    </Tag>
  );
}
