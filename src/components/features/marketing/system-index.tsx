import {
  Accessibility,
  Boxes,
  FileSpreadsheet,
  Image,
} from "lucide-react";
import { ChapterHead } from "@/components/features/marketing/chapter";

/**
 * §05 — The system: what keeps the desk honest.
 *
 * Four guarantees as a rounded spec sheet on a hairline grid: a Lucide icon
 * tile and index numeral for each plain-language term — stock, access, covers,
 * reports — followed by the guarantee in a serif title and quiet body copy.
 * No accordion, no chevrons, no client code: the facts sit in four cells
 * divided by hairlines.
 */
const ENTRIES = [
  {
    term: "Stock",
    icon: Boxes,
    title: "Every copy is accounted for",
    body: "Issuing, returning, and promoting a hold all run in one database transaction. A book cannot leave the desk twice, and a copy promised to a hold cannot be issued to anyone else.",
  },
  {
    term: "Access",
    icon: Accessibility,
    title: "Readable on every screen",
    body: "The interface is built on measured contrast, visible focus rings, and complete keyboard paths in both the light and dark themes, from a phone to a wide monitor.",
  },
  {
    term: "Covers",
    icon: Image,
    title: "Real jackets, with a fallback",
    body: "Uploaded covers are signed and served through a CDN in the format each browser handles best. When a title has no cover, a typographic plate is generated from its shelf colour.",
  },
  {
    term: "Reports",
    icon: FileSpreadsheet,
    title: "Numbers ready for a spreadsheet",
    body: "Circulation, category, and fine reports aggregate live and export as CSV that opens cleanly in a spreadsheet, with formula injection defused.",
  },
] as const;

export function SystemIndex() {
  return (
    <section
      aria-labelledby="system-heading"
      className="border-b border-border bg-background py-20 md:py-28 lg:py-32"
    >
      <div className="container-page">
        <div data-reveal>
          <ChapterHead number="05">The system</ChapterHead>
        </div>

        <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-start lg:gap-16">
          <div data-reveal className="min-w-0 lg:sticky lg:top-24">
            <h2
              id="system-heading"
              className="max-w-sm text-balance font-display text-4xl font-medium leading-[1.02] tracking-[-0.03em] text-foreground sm:text-5xl"
            >
              What keeps the desk{" "}
              <em className="font-light italic text-accent-ink">honest</em>
            </h2>
            <p className="mt-4 max-w-sm text-pretty text-body text-muted-foreground">
              The guarantees behind the interface, in plain terms.
            </p>
            <p
              aria-hidden="true"
              className="mt-8 max-w-xs border-t border-border pt-5 font-mono text-caption leading-relaxed text-muted-foreground"
            >
              01 Stock · 02 Access
              <br />
              03 Covers · 04 Reports
            </p>
          </div>

          <div
            data-reveal
            className="reveal-d1 overflow-hidden rounded-[22px] border border-border bg-surface shadow-soft"
          >
            <ul className="grid gap-px bg-border sm:grid-cols-2">
              {ENTRIES.map((entry, index) => {
                const Icon = entry.icon;

                return (
                  <li key={entry.term} className="bg-surface p-6 sm:p-8">
                    <div className="flex items-center justify-between gap-3">
                      <span className="grid size-10 place-items-center rounded-xl border border-border bg-muted/60 text-accent-ink">
                        <Icon
                          aria-hidden="true"
                          strokeWidth={1.6}
                          className="size-[18px]"
                        />
                      </span>
                      <span
                        aria-hidden="true"
                        className="font-mono text-caption tabular-nums text-muted-foreground"
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>

                    <p className="mt-5 text-small font-medium text-accent-ink">
                      {entry.term}
                    </p>
                    <h3 className="mt-2 font-display text-2xl font-medium leading-snug tracking-normal text-foreground">
                      {entry.title}
                    </h3>
                    <p className="mt-2.5 max-w-prose text-pretty text-small leading-relaxed text-muted-foreground">
                      {entry.body}
                    </p>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
