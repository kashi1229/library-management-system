import { Suspense } from "react";
import type { Metadata } from "next";
import { getSession } from "@/lib/auth/session";
import { getSettings } from "@/lib/services/settings";
import { PublicNav } from "@/components/layout/public-nav";
import { PublicFooter } from "@/components/layout/public-footer";
import type { Role } from "@/lib/constants";

export const metadata: Metadata = {
  title: { default: "Athenaeum Library", template: "%s · Athenaeum" },
  description: "Browse the Athenaeum library catalog, reserve books and track your loans.",
};

/**
 * Public shell for the catalog and the book detail page (F5).
 *
 * Deliberately **not** `AppShell`: a visitor has no sidebar, no breadcrumbs and no
 * notifications, and putting them behind one would mean rendering an authenticated
 * navigation for someone who cannot use it.
 *
 * `getSession()` reads the **cookie only** — no database round trip — so this layout
 * stays cheap on a page any anonymous visitor can reach. It is used solely to decide
 * whether the navbar offers "Sign in" or initials for the account menu; it is never
 * authorisation, and these routes are public either way. Anything that genuinely needs
 * a live record (status, avatar, membership id) goes through `requireSession()`.
 *
 * `getSettings()` is also a single cached read (30s, `services/settings.ts`), and it is
 * what puts the **live** library name in the navbar and footer — the settings screen has
 * to be able to rename the library and have it appear here, which is spec 19's own
 * verification item. It sits behind `<Suspense>` so that database read never blocks the
 * catalog's own loading skeleton from streaming.
 */
type NavUser = { name: string; role: Role } | null;

export default async function PublicLayout({ children }: { children: React.ReactNode }) {
  const session = await getSession().catch(() => null);
  const user: NavUser = session ? { name: session.name, role: session.role } : null;

  return (
    <div className="flex min-h-dvh flex-col">
      <Suspense fallback={<PublicNav user={user} />}>
        <PublicNavWithSettings user={user} />
      </Suspense>
      <main id="main" tabIndex={-1} className="flex-1">
        {children}
      </main>
      <Suspense fallback={<PublicFooter />}>
        <PublicFooterWithSettings />
      </Suspense>
    </div>
  );
}

async function PublicNavWithSettings({ user }: { user: NavUser }) {
  const settings = await getSettings().catch(() => null);
  return <PublicNav user={user} libraryName={settings?.libraryName} />;
}

async function PublicFooterWithSettings() {
  const settings = await getSettings().catch(() => null);
  return (
    <PublicFooter
      libraryName={settings?.libraryName}
      contactEmail={settings?.contactEmail}
    />
  );
}