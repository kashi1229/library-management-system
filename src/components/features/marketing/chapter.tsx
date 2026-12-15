import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * The numbered chapter head that opens every section of the "Front Matter"
 * landing (spec 23).
 *
 * One primitive, every section the same: a two-digit mono numeral, a caps
 * label, and an optional right-hand figure, all held between two full-width
 * hairlines. The numbering is what makes eight sections read as one document
 * — front matter, chapters, colophon — instead of eight floating blocks.
 *
 * `as="h2"` where the chapter has no serif headline of its own (the figure
 * band, whose labels *are* the content), `p` where a serif h2 follows, so the
 * page's heading order stays h1 → h2 → h3.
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
  /** Right-hand figure or meta line, muted, mono. */
  aside?: ReactNode;
  as?: "p" | "h2";
  /**
   * `paper` for sections on the page background, `inverse` for the one tinted
   * band (`bg-primary`): the accent-ink numeral and the muted labels would sit
   * muddy on the forest — in inverse they read in the band's own foreground.
   */
  tone?: "paper" | "inverse";
  className?: string;
}) {
  const Tag = as;
  const tones = {
    paper: {
      numeral: "text-accent-ink",
      label: "text-muted-foreground",
      aside: "text-muted-foreground/80",
    },
    inverse: {
      numeral: "text-primary-foreground/60",
      label: "text-primary-foreground/70",
      aside: "text-primary-foreground/60",
    },
  } as const;

  return (
    <Tag
      className={cn(
        "flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1",
        "border-y border-border py-2.5",
        className,
      )}
    >
      <span className="flex items-baseline gap-3">
        <span
          aria-hidden="true"
          className={cn(
            "font-mono text-[11px] font-semibold tabular-nums tracking-[0.08em]",
            tones[tone].numeral,
          )}
        >
          {number}
        </span>
        <span
          className={cn(
            "font-mono text-[11px] font-medium uppercase tracking-[0.14em]",
            tones[tone].label,
          )}
        >
          {children}
        </span>
      </span>
      {aside ? (
        <span
          className={cn(
            "font-mono text-[11px] uppercase tracking-[0.14em]",
            tones[tone].aside,
          )}
        >
          {aside}
        </span>
      ) : null}
    </Tag>
  );
}
