import Link from "next/link";
import { ArrowRight, UserPlus } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import type { LandingPolicy } from "@/components/features/marketing/policy";
import { ROUTES } from "@/lib/constants";

/**
 * The close: a full-bleed band in the accent tint, balancing the forest
 * figures band that opened the body. The statement and the four membership
 * facts sit on the left, the two calls to action on the right.
 *
 * The loan and pickup lines come from Settings, like the figures band and the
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
    { label: "Loans", value: `${policy.loanPeriodDays} days, up to ${policy.maxRenewals} renewals` },
    { label: "Holds", value: "First come, first served" },
    { label: "Pickup", value: `${policy.reservationHoldHours} hours once a copy is ready` },
    { label: "Membership", value: "Free for students and faculty" },
  ];

  return (
    <section
      id="membership"
      aria-labelledby="membership-heading"
      className="scroll-mt-24 border-b border-border bg-accent-soft"
    >
      <div className="container-page py-20 md:py-24">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16">
          <div className="min-w-0">
            <p className="text-small font-medium text-accent-ink">
              Membership
            </p>
            <h2
              id="membership-heading"
              className="mt-3 max-w-md text-balance font-display text-4xl font-medium leading-[1.05] tracking-[-0.02em] text-foreground sm:text-5xl"
            >
              Join the library
            </h2>
            <p className="mt-4 max-w-md text-pretty text-body text-muted-foreground">
              A member account is free for students and faculty. Borrow books,
              place holds, and keep your loans and fines in one ledger.
            </p>

            <dl className="mt-8 grid max-w-lg grid-cols-2 gap-x-8 gap-y-4 border-t border-border pt-5">
              {benefits.map((row) => (
                <div key={row.label} className="min-w-0 border-b border-border pb-3">
                  <dt className="text-caption text-muted-foreground">
                    {row.label}
                  </dt>
                  <dd className="mt-1 text-small text-foreground">
                    {row.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="flex flex-col justify-center gap-3 lg:pt-2">
            <Link
              href={ROUTES.register}
              className={buttonVariants({
                size: "lg",
                className: "w-full sm:w-auto sm:self-start sm:px-8",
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
                className: "w-full bg-transparent sm:w-auto sm:self-start sm:px-8",
              })}
            >
              Browse the catalog
              <ArrowRight aria-hidden="true" className="size-4" />
            </Link>

            <p className="mt-3 text-small text-muted-foreground">
              Already registered?{" "}
              <Link
                href={ROUTES.login}
                className="rounded-sm font-medium text-accent-ink underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/45"
              >
                Sign in
              </Link>
            </p>
          </div>
        </div>

        <p className="mt-12 border-t border-border pt-5 text-small text-muted-foreground">
          {libraryName} is the university library catalog, circulation desk,
          hold queue, and fine ledger.
        </p>
      </div>
    </section>
  );
}
