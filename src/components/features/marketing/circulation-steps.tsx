import { ChapterHead } from "@/components/features/marketing/chapter";
import type { LandingPolicy } from "@/components/features/marketing/policy";

/**
 * §04 — Circulation: how a book moves.
 *
 * Three phases on a hairline grid: the step label, a serif title, plain body
 * copy, and the rule the system actually enforces. The loan period, renewal
 * allowance, extension and hold window come from Settings, so the page and the
 * desk cannot disagree about policy.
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

  return (
    <section
      aria-labelledby="circulation-heading"
      className="border-b border-border py-20 md:py-28"
    >
      <div className="container-page">
        <ChapterHead
          number="04"
          aside={`${policy.loanPeriodDays}-day loans · ${policy.maxRenewals} renewals · ${policy.reservationHoldHours}h holds`}
        >
          Circulation
        </ChapterHead>

        <h2
          id="circulation-heading"
          className="mt-8 max-w-xl text-balance font-display text-3xl font-medium leading-[1.1] tracking-[-0.015em] text-foreground sm:text-4xl"
        >
          How a book moves
        </h2>

        <ol className="mt-10 grid gap-px border-y border-border bg-border md:grid-cols-3">
          {steps.map((step) => (
            <li key={step.number} className="flex min-w-0 flex-col bg-background p-6 md:p-8">
              <p className="text-small font-medium text-accent-ink">
                <span className="font-mono tabular-nums">{step.number}</span>
                <span aria-hidden="true" className="mx-2 text-border">
                  ·
                </span>
                {step.label}
              </p>

              <h3 className="mt-4 font-display text-2xl font-medium leading-snug tracking-normal text-foreground">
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
      </div>
    </section>
  );
}
