import Link from "next/link";
import { ArrowRight, UserPlus } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import type { LandingPolicy } from "@/components/features/marketing/policy";
import { ROUTES } from "@/lib/constants";

/**
 * The close: a full-bleed band in the accent tint with a fine paper grain,
 * balancing the forest figures band that opened the body.
 *
 * Left: the membership pill, the monumental italic-accent statement, the copy
 * and the library's colophon. Right: one surface card holding the four
 * membership facts read from Settings and the two pill calls to action. The
 * loan and pickup lines come from Settings, like the figures band and the
 * circulation chapter, so the promise made here matches the desk.
 */
export function MembershipBand({
  libraryName,
  policy,
}: {
  libraryName: string;
  policy: LandingPolicy;
}) {
  const benefits = [
    {
      label: "Loans",
      value: `${policy.loanPeriodDays} days, up to ${policy.maxRenewals} renewals`,
    },
    { label: "Holds", value: "First come, first served" },
    {
      label: "Pickup",
      value: `${policy.reservationHoldHours} hours once a copy is ready`,
    },
    { label: "Membership", value: "Free for students and faculty" },
  ];

  return (
    <section
      id="membership"
      aria-labelledby="membership-heading"
      className="grain relative scroll-mt-24 overflow-hidden border-b border-border bg-accent-soft"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-16 -z-10 size-[28rem] rounded-full bg-accent/10 blur-3xl"
      />

      <div className="container-page py-20 md:py-24 lg:py-28">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-center lg:gap-16">
          <div data-reveal className="min-w-0">
            <p className="inline-flex items-center gap-2 rounded-full border border-accent-ink/20 bg-surface/60 px-3.5 py-1.5 text-small font-medium text-accent-ink backdrop-blur-sm">
              <span
                aria-hidden="true"
                className="size-1.5 rounded-full bg-accent"
              />
              Membership
            </p>

            <h2
              id="membership-heading"
              className="mt-5 max-w-xl text-balance font-display text-[clamp(2.75rem,6vw,5.25rem)] font-medium leading-[0.92] tracking-[-0.035em] text-foreground"
            >
              Join the{" "}
              <em className="font-light italic text-accent-ink">library.</em>
            </h2>

            <p className="mt-5 max-w-md text-pretty text-body text-muted-foreground">
              A member account is free for students and faculty. Borrow books,
              place holds, and keep your loans and fines in one ledger.
            </p>

            <p className="mt-10 max-w-md border-t border-accent-ink/15 pt-4 text-small text-muted-foreground">
              {libraryName} is the university library catalog, circulation
              desk, hold queue, and fine ledger.
            </p>
          </div>

          <div data-reveal className="reveal-d1 min-w-0">
            <div className="rounded-[22px] border border-border bg-surface/95 p-6 shadow-lift sm:p-8">
              <dl className="grid grid-cols-2 gap-x-6 gap-y-5">
                {benefits.map((row) => (
                  <div key={row.label} className="min-w-0">
                    <dt className="text-caption text-muted-foreground">
                      {row.label}
                    </dt>
                    <dd className="mt-1 text-small font-medium text-foreground">
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="mt-7 flex flex-col gap-3 border-t border-border pt-6">
                <Link
                  href={ROUTES.register}
                  className={buttonVariants({
                    size: "lg",
                    className: "w-full rounded-full sm:px-8",
                  })}
                >
                  <UserPlus aria-hidden="true" className="size-4" />
                  Create a member account
                </Link>
                <Link
                  href={ROUTES.catalog}
                  className={buttonVariants({
                    size: "lg",
                    variant: "outline",
                    className: "w-full rounded-full bg-transparent sm:px-8",
                  })}
                >
                  Browse the catalog
                  <ArrowRight aria-hidden="true" className="size-4" />
                </Link>

                <p className="mt-1.5 text-small text-muted-foreground">
                  Already registered?{" "}
                  <Link
                    href={ROUTES.login}
                    className="relative rounded-full font-medium text-accent-ink underline-offset-4 after:absolute after:-inset-x-1 after:-inset-y-3 after:content-[''] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/45"
                  >
                    Sign in
                  </Link>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
