import Link from "next/link";
import { Mail } from "lucide-react";
import { Logo } from "@/components/common/logo";
import { ROUTES } from "@/lib/constants";
import { cn } from "@/lib/utils";

const COLUMNS = [
  {
    title: "Browse",
    links: [
      { href: ROUTES.catalog, label: "Catalog" },
      { href: `${ROUTES.catalog}?availability=available`, label: "Available now" },
      { href: `${ROUTES.catalog}?sort=rating`, label: "Highest rated" },
      { href: `${ROUTES.catalog}?sort=newest`, label: "New arrivals" },
    ],
  },
  {
    title: "Your account",
    links: [
      { href: ROUTES.member.loans, label: "My loans" },
      { href: ROUTES.member.reservations, label: "Reservations" },
      { href: ROUTES.member.wishlist, label: "Wishlist" },
      { href: ROUTES.member.fines, label: "Fines" },
    ],
  },
  {
    title: "Library",
    links: [
      { href: ROUTES.member.profile, label: "Profile" },
      { href: ROUTES.staff.books, label: "Staff sign-in" },
      { href: ROUTES.login, label: "Sign in" },
    ],
  },
] as const;

/**
 * Three-column footer (ui-context.md §Layout Patterns), set as the deep-forest
 * colophon band so the landing closes on the same cloth that opened its
 * figures chapter.
 *
 * The "Browse" column links into catalog filters rather than dead ends, so a footer
 * link is a real shortcut instead of a second copy of the nav bar.
 *
 * **The library name and contact email come from the Settings singleton**, because spec 19's
 * whole point is that an admin renaming the library sees it everywhere — including the footer,
 * which is the one place on a public page that is unambiguously "the library speaking". They
 * both fall back to defaults rather than rendering an empty slot: a footer with a blank line
 * where the contact should be is worse than a generic one.
 *
 * The giant ghost wordmark sits behind the columns and is clipped by the
 * footer's bottom edge — pure CSS type, hidden from assistive tech.
 */

export function PublicFooter({
  libraryName = "Athenaeum",
  contactEmail = null,
  className,
}: {
  libraryName?: string;
  /** `null` when the library has not published one, in which case no row is rendered. */
  contactEmail?: string | null;
  className?: string;
}) {
  return (
    <footer
      className={cn(
        "grain relative overflow-hidden bg-band text-band-foreground",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-0 select-none overflow-hidden text-center font-display text-[clamp(7rem,22vw,20rem)] leading-[0.72] font-medium tracking-[-0.05em] whitespace-nowrap text-band-foreground/[0.055]"
      >
        <span className="block translate-y-[16%]">{libraryName}</span>
      </span>

      <div className="container-page relative z-10">
        <div className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[minmax(0,1.6fr)_repeat(3,minmax(0,1fr))] lg:gap-12 lg:py-16">
          <div className="space-y-4">
            <Logo name={libraryName} tone="inverse" />
            <p className="max-w-xs text-small text-pretty text-band-muted">
              The catalog, circulation desk, hold queue, and fine ledger for the
              university library.
            </p>
            {contactEmail ? (
              <p className="flex items-center gap-2 text-small text-band-muted">
                <Mail
                  aria-hidden="true"
                  strokeWidth={1.75}
                  className="size-4 shrink-0"
                />
                <a
                  href={`mailto:${contactEmail}`}
                  className="relative rounded-full underline decoration-band-muted/50 underline-offset-4 transition-colors after:absolute after:-inset-x-1 after:-inset-y-3 after:content-[''] hover:text-band-foreground focus-visible:ring-2 focus-visible:ring-band-foreground/70 focus-visible:ring-offset-2 focus-visible:ring-offset-band focus-visible:outline-none"
                >
                  {contactEmail}
                </a>
              </p>
            ) : null}
          </div>

          {COLUMNS.map((column) => (
            <nav key={column.title} aria-label={column.title} className="space-y-3">
              <h2 className="text-small font-medium text-band-foreground">
                {column.title}
              </h2>
              <ul className="space-y-0.5">
                {column.links.map((link) => (
                  <li key={link.href + link.label}>
                    <Link
                      href={link.href}
                      className="inline-flex min-h-11 items-center rounded-full px-2 -mx-2 text-small text-band-muted transition-colors hover:text-band-foreground hover:underline underline-offset-4 focus-visible:ring-2 focus-visible:ring-band-foreground/70 focus-visible:ring-offset-2 focus-visible:ring-offset-band focus-visible:outline-none"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </div>

      <div className="relative z-10 border-t border-band-line">
        <div className="container-page flex flex-col gap-2 py-5 text-caption text-band-muted sm:flex-row sm:items-center sm:justify-between">
          <p>{libraryName} Library Management System</p>
          <p>Cataloguing · Circulation · Reservations · Reports</p>
        </div>
      </div>
    </footer>
  );
}
