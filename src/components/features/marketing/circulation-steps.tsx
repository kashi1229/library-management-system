import { ChapterHead } from "@/components/features/marketing/chapter";

/**
 * §04 — Circulation: how a book moves (spec 23).
 *
 * The three phases as columns on a hairline grid — mono step label, serif
 * title, body, and the rules the system actually enforces printed as fine
 * print. No stamps, no tabs, no `<details>`: the rules are two lines each and
 * a rule a reader must expand to read is a rule the page hides. Zero JS.
 */
const STEPS = [
  {
    number: "01",
    label: "Locate",
    title: "Find it on the shelf",
    body: "Search by title, author, ISBN or subject. The catalog shows live shelf status — which shelf the book lives on, and whether a copy is actually there right now.",
    rule: "Shelf status counts only copies nobody is holding. A copy promised to a ready reservation is not on the shelf, even while it sits in the building.",
  },
  {
    number: "02",
    label: "Issue",
    title: "Take it home",
    body: "The desk issues the book to your account for a 14-day loan. When every copy is out, Reserve joins you to the hold queue — first come, first served, and the book comes to you.",
    rule: "Holds are served strictly in queue order. When your copy returns it is held for 48 hours for pickup; after that it goes back on the shelf for the next reader.",
  },
  {
    number: "03",
    label: "Renew",
    title: "Keep it, or pass it on",
    body: "Renew a loan from your dashboard in one click when nobody is waiting behind you. When a book comes back for good, leave a verified rating and the ledger closes itself.",
    rule: "A renewal is refused while another member holds a place in the queue — the book goes to them, not back to the shelf. Overdue fines follow the library's published policy.",
  },
] as const;

export function CirculationSteps() {
  return (
    <section
      aria-labelledby="circulation-heading"
      className="border-b border-border py-14 md:py-20"
    >
      <div className="container-page">
        <ChapterHead number="04" aside="14-day loan · 2 renewals · 48h hold">
          Circulation
        </ChapterHead>

        <h2
          id="circulation-heading"
          className="mt-8 max-w-xl text-balance font-display text-3xl font-semibold leading-[1.05] tracking-[-0.025em] text-foreground sm:text-4xl"
        >
          How a book moves
        </h2>

        <ol className="mt-10 grid gap-px border-y border-border bg-border md:grid-cols-3">
          {STEPS.map((step) => (
            <li key={step.number} className="flex min-w-0 flex-col bg-background p-6 md:p-8">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-accent-ink">
                {step.number}
                <span aria-hidden="true" className="mx-2 text-border">
                  /
                </span>
                <span className="text-muted-foreground">{step.label}</span>
              </p>

              <h3 className="mt-4 font-display text-h3 font-semibold tracking-[-0.02em] text-foreground">
                {step.title}
              </h3>
              <p className="mt-3 max-w-prose flex-1 text-pretty text-body text-muted-foreground">
                {step.body}
              </p>

              <p className="mt-5 max-w-prose border-t border-border pt-4 text-small leading-relaxed text-muted-foreground">
                <span className="sr-only">Rules in force: </span>
                {step.rule}
              </p>
            </li>
          ))}
        </ol>

        <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground">
          Return to the issue desk, or renew from your dashboard
        </p>
      </div>
    </section>
  );
}
