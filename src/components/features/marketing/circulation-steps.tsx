import { ChapterHead } from "@/components/features/marketing/chapter";
import type { LandingPolicy } from "@/components/features/marketing/policy";
import { cn } from "@/lib/utils";

/**
 * §04 — Circulation: how a book moves.
 *
 * Three phases on a rounded ledger grid: a towering serif step numeral, the
 * accent phase label, a serif title, plain body copy, and an inset block for
 * the rule the system actually enforces. The loan period, renewal allowance,
 * extension and hold window come from Settings and read both as pills in the
 * header and inside the copy, so the page and the desk cannot disagree.
 */
export function CirculationSteps({ policy }: { policy: LandingPolicy }) {
  const steps = [
    {
      number: "01",
      label: "Locate",
      title: "Find it on the shelf",
      body: "Search by title, author, ISBN, or subject. The catalog shows which shelf holds the book and whether a copy is there right now.",
      rule: "Shelf status counts only copies nobody is holding. A copy promised to a ready hold is not on the shelf, even while it sits in the building.",
    },
    {
      number: "02",
      label: "Issue",
      title: "Take it home",
      body: `The desk issues the book to your account for a ${policy.loanPeriodDays}-day loan. When every copy is out, place a hold and the book comes to you.`,
      rule: `Holds are served in queue order. A returned copy is held for ${policy.reservationHoldHours} hours for pickup; after that it goes back on the shelf.`,
    },
    {
      number: "03",
      label: "Renew",
      title: "Keep it, or pass it on",
      body: "Renew from your dashboard when nobody is waiting behind you. When the book goes back for good, leave a rating and the record closes.",
      rule: `A renewal adds ${policy.renewalExtensionDays} days and is refused while another member is waiting. Up to ${policy.maxRenewals} renewals per loan.`,
    },
  ];

  const pills = [
    { label: "Loan", value: `${policy.loanPeriodDays} days` },
    { label: "Renewals", value: `${policy.maxRenewals}` },
    { label: "Extension", value: `+${policy.renewalExtensionDays} days` },
    { label: "Hold pickup", value: `${policy.reservationHoldHours}h` },
  ];

  return (
    <section
      aria-labelledby="circulation-heading"
      className="border-b border-border bg-background py-20 md:py-28 lg:py-32"
    >
      <div className="container-page">
        <div data-reveal>
          <ChapterHead
            number="04"
            aside={`${policy.loanPeriodDays}-day loans · ${policy.maxRenewals} renewals · ${policy.reservationHoldHours}h holds`}
          >
            Circulation
          </ChapterHead>
        </div>

        <div
          data-reveal
          className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:gap-10"
        >
          <h2
            id="circulation-heading"
            className="max-w-xl text-balance font-display text-4xl font-medium leading-[1.02] tracking-[-0.03em] text-foreground sm:text-5xl lg:text-[3.5rem]"
          >
            How a{" "}
            <em className="font-light italic text-accent-ink">book</em> moves
          </h2>

          <ul
            aria-label="Current loan policy"
            className="flex flex-wrap gap-2 lg:justify-end lg:pb-1.5"
          >
            {pills.map((pill) => (
              <li
                key={pill.label}
                className="inline-flex items-baseline gap-1.5 rounded-full border border-border bg-surface px-3.5 py-1.5 text-caption shadow-soft"
              >
                <span className="text-muted-foreground">{pill.label}</span>
                <span className="font-medium tabular-nums text-foreground">
                  {pill.value}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <ol
          data-reveal
          className="reveal-d1 mt-10 grid gap-px overflow-hidden rounded-[22px] border border-border bg-border md:grid-cols-3"
        >
          {steps.map((step) => (
            <li
              key={step.number}
              className={cn(
                "flex min-w-0 flex-col bg-background p-6 sm:p-8",
                "transition-colors duration-300 hover:bg-surface",
              )}
            >
              <div className="flex items-start justify-between gap-4">
                <span
                  aria-hidden="true"
                  className="font-display text-[clamp(3.25rem,5vw,4.5rem)] leading-[0.78] font-light tracking-[-0.04em] text-foreground/15 tabular-nums"
                >
                  {step.number}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-3 py-1 text-caption font-medium text-accent-ink">
                  <span
                    aria-hidden="true"
                    className="size-1.5 rounded-full bg-accent"
                  />
                  {step.label}
                </span>
              </div>

              <h3 className="mt-6 font-display text-2xl font-medium leading-snug tracking-normal text-foreground">
                {step.title}
              </h3>
              <p className="mt-3 max-w-prose flex-1 text-pretty text-body text-muted-foreground">
                {step.body}
              </p>

              <div className="mt-6 rounded-2xl border border-border bg-muted/55 p-4">
                <p className="font-mono text-caption text-muted-foreground">
                  Enforced rule
                </p>
                <p className="mt-1.5 max-w-prose text-small leading-relaxed text-foreground/85">
                  <span className="sr-only">Rules in force: </span>
                  {step.rule}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
