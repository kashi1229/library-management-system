import { Suspense } from "react";
import type { Metadata } from "next";
import { getSession } from "@/lib/auth/session";
import { getSettings } from "@/lib/services/settings";
import { PublicNav } from "@/components/layout/public-nav";
import { PublicFooter } from "@/components/layout/public-footer";
import type { Role } from "@/lib/constants";

export const metadata: Metadata = {
  title: { default: "Athenaeum — Library Management System", template: "%s · Athenaeum" },
  description:
    "Search the catalog, reserve a title that is out on loan, and follow it from the queue to the shelf. Loans, renewals, fines and holds in one place.",
};

/**
 * The marketing shell that owns `/` (F17).
 *
 * **It reuses `PublicNav` and `PublicFooter` rather than growing a marketing pair.** The two
 * pages a visitor meets are the landing page and the catalog; giving each its own header means
 * two implementations of "translucent bar, wordmark, theme toggle, account" that drift within a
 * week, and the catalog is where the landing page sends everybody. The hide-on-scroll behaviour
 * the landing page asked for lives in `PublicNav` itself and is welcome on both.
 *
 * `getSession()` reads the **cookie only** — no database round trip — so the shell can return
 * immediately and let the route's `loading.tsx` skeleton stream while the page reads data.
 * `getSettings()` supplies the live library name, but it is a database read: it lives behind
 * its own `<Suspense>` boundary so a slow connection cannot hold the whole page (and its
 * skeleton) behind the navbar. The nav, footer and landing page share one in-flight read.
 */
type NavUser = { name: string; role: Role } | null;

export default async function MarketingLayout({ children }: { children: React.ReactNode }) {
  const session = await getSession().catch(() => null);
  const user: NavUser = session ? { name: session.name, role: session.role } : null;

  return (
    <div className="flex min-h-dvh flex-col">
      <Suspense fallback={<PublicNav user={user} />}>
        <MarketingNav user={user} />
      </Suspense>
      <main id="main" tabIndex={-1} className="flex-1">
        {children}
      </main>
      <Suspense fallback={<PublicFooter className="mt-0" />}>
        <MarketingFooter />
      </Suspense>
    </div>
  );
}

async function MarketingNav({ user }: { user: NavUser }) {
  const settings = await getSettings().catch(() => null);
  return <PublicNav user={user} libraryName={settings?.libraryName} />;
}

async function MarketingFooter() {
  const settings = await getSettings().catch(() => null);
  return (
    <PublicFooter
      libraryName={settings?.libraryName}
      contactEmail={settings?.contactEmail}
      className="mt-0"
    />
  );
}