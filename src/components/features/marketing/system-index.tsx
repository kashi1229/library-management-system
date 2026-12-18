import { ChapterHead } from "@/components/features/marketing/chapter";

/**
 * §05 — The system: what keeps the desk honest.
 *
 * Four guarantees as a spec sheet on a hairline grid. The terms are plain
 * questions a reader would ask — stock, access, covers, reports — rather than
 * implementation vocabulary. No accordion, no chevrons, no cursor spotlight:
 * the facts sit in four cells divided by hairlines, and the section hydrates
 * nothing at all.
 */
const ENTRIES = [
  {
    term: "Stock",
    title: "Every copy is accounted for",
    body: "Issuing, returning, and promoting a hold all run in one database transaction. A book cannot leave the desk twice, and a copy promised to a hold cannot be issued to anyone else.",
  },
  {
    term: "Access",
    title: "Readable on every screen",
    body: "The interface is built on measured contrast, visible focus rings, and complete keyboard paths in both the light and dark themes, from a phone to a wide monitor.",
  },
  {
    term: "Covers",
    title: "Real jackets, with a fallback",
    body: "Uploaded covers are signed and served through a CDN in the format each browser handles best. When a title has no cover, a typographic plate is generated from its shelf colour.",
  },
  {
    term: "Reports",
    title: "Numbers ready for a spreadsheet",
    body: "Circulation, category, and fine reports aggregate live and export as CSV that opens cleanly in a spreadsheet, with formula injection defused.",
  },
] as const;

export function SystemIndex() {
  return (
    <section
      aria-labelledby="system-heading"
      className="border-b border-border py-20 md:py-28"
    >
      <div className="container-page">
        <ChapterHead number="05">The system</ChapterHead>

        <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
          <div>
            <h2
              id="system-heading"
              className="max-w-sm text-balance font-display text-3xl font-medium leading-[1.1] tracking-[-0.015em] text-foreground sm:text-4xl"
            >
              What keeps the desk honest
            </h2>
            <p className="mt-4 max-w-sm text-pretty text-body text-muted-foreground">
              The guarantees behind the interface, in plain terms.
            </p>
          </div>

          <ul className="grid gap-px border-y border-border bg-border sm:grid-cols-2">
            {ENTRIES.map((entry) => (
              <li key={entry.term} className="bg-background p-6 sm:p-8">
                <p className="text-small font-medium text-accent-ink">
                  {entry.term}
                </p>
                <h3 className="mt-3 font-display text-xl font-medium leading-snug tracking-normal text-foreground">
                  {entry.title}
                </h3>
                <p className="mt-2.5 max-w-prose text-pretty text-small leading-relaxed text-muted-foreground">
                  {entry.body}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
