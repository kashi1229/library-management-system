import Link from "next/link";
import { ArrowRight, UserPlus } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { ROUTES } from "@/lib/constants";

/**
 * The close (spec 23): a full-bleed band in the accent tint — the page's warm
 * last chapter, balancing the forest figures band that opened the body. The
 * ask and its four promises sit on one grid: serif statement and the
 * membership facts on the left, the two calls to action on the right.
 */
const BENEFITS = [
  { label: "Reservations", value: "queue alerts" },
  { label: "Loans", value: "14 days · 2 renewals" },
  { label: "Reading list", value: "wishlist & reviews" },
  { label: "Membership", value: "free for campus" },
] as const;

export function MembershipBand({ libraryName }: { libraryName: string }) {
  return (
    <section
      id="membership"
      aria-labelledby="membership-heading"
      className="scroll-mt-24 border-b border-border bg-accent-soft"
    >
      <div className="container-page py-14 md:py-20">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-14">
          <div className="min-w-0">
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-accent-ink">
              Membership · open to the campus
            </p>
            <h2
              id="membership-heading"
              className="mt-3 max-w-md text-balance font-display text-4xl font-semibold leading-[1.02] tracking-[-0.03em] text-foreground sm:text-5xl"
            >
              Take your card.
            </h2>
            <p className="mt-4 max-w-md text-pretty text-body text-muted-foreground">
              Join {libraryName}&rsquo;s circulation network — issue books,
              place holds, and keep your loans and fines in one ledger.
            </p>

            <dl className="mt-8 grid max-w-lg grid-cols-2 gap-x-8 gap-y-4 border-t border-border pt-5 text-small sm:grid-cols-2">
              {BENEFITS.map((row) => (
                <div key={row.label} className="min-w-0 border-b border-border/70 pb-3">
                  <dt className="font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-muted-foreground">
                    {row.label}
                  </dt>
                  <dd className="mt-1 text-foreground">{row.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="flex flex-col justify-center gap-3 lg:pt-2">
            <Link
              href={ROUTES.register}
              className={buttonVariants({
                size: "lg",
                variant: "accent",
                className: "w-full shadow-md hover:shadow-lg sm:w-auto sm:self-start sm:px-8",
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
                className: "w-full bg-surface/70 sm:w-auto sm:self-start sm:px-8",
              })}
            >
              Browse the catalog
              <ArrowRight aria-hidden="true" className="size-4" />
            </Link>

            <p className="mt-4 border-t border-border pt-4 font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground">
              No fees for registered students &amp; faculty · encrypted
              sessions · no commercial tracking
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
