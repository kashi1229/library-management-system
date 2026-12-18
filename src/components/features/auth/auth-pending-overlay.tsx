"use client";

import * as React from "react";
import { Logo } from "@/components/common/logo";

/**
 * How long navigation must last before the curtain paints.
 *
 * A local or warm route can resolve inside ~150ms; without this floor the
 * full-screen curtain would flash on and off for a couple of frames, which
 * reads as a glitch rather than as progress. During the wait the form is
 * already pending (`isPending` stays true), so nothing interactive slips
 * through. If navigation finishes first, the curtain never mounts.
 */
const SHOW_AFTER_MS = 160;

/**
 * The state between "the credentials were accepted" and "the destination has rendered".
 *
 * This gap is real and is the part an `isSubmitting` flag cannot cover: the login
 * promise resolves the moment the cookie is set, and only then does the App Router
 * start fetching the dashboard. With nothing here, the login form reappears at rest —
 * an enabled "Sign in" button over credentials that are now valid — for as long as the
 * next route takes to stream. So the overlay covers the navigation rather than the
 * request.
 *
 * It is **not** the element that announces itself: the form carries one polite live
 * region for both phases. Two live regions describing the same transition is how a
 * screen reader ends up saying it twice, so the whole curtain is `aria-hidden`.
 *
 * Visually it is "the turning shelf" (adapted from MotionSites' Shelf Hero reference):
 * a deep-forest cloth curtain with a hairline board frame, inverse wordmark, and a row
 * of spines where the middle book turns out to show its stamped cover. The curtain
 * paints immediately and statically; the shelf, masked caption lines and indeterminate
 * hairline animate over that finished composition, so reduced motion (or any failed
 * animation) still shows a complete card. No percentages are invented — the form's live
 * region owns the wait, and the hairline is purely decorative.
 */
export function AuthPendingOverlay({ title, description }: { title: string; description: string }) {
  const [visible, setVisible] = React.useState(false);

  React.useEffect(() => {
    const timer = window.setTimeout(() => setVisible(true), SHOW_AFTER_MS);
    return () => window.clearTimeout(timer);
  }, []);

  if (!visible) return null;

  return (
    // Decorative. The form's `role="status"` region carries the announcement.
    <div aria-hidden="true" className="fixed inset-0 z-50 bg-band text-band-foreground">
      <div className="grain relative flex h-full flex-col overflow-hidden bg-band">
        {/* Hairline board frame — echoes the double-ruled cover stamp. */}
        <div className="pointer-events-none absolute inset-3 rounded-xl border border-band-line sm:inset-6" />

        <header className="relative px-6 pt-6 sm:px-12 sm:pt-11">
          <Logo tone="inverse" />
        </header>

        <div className="relative min-h-0 flex-1 overflow-x-hidden overflow-y-auto px-6">
          <div className="flex min-h-full items-center justify-center py-8 sm:py-10">
            <div className="auth-loader">
              <div className="auth-shelf">
                <div className="auth-shelf__row">
                  <ShelfSpine tone="forest" />
                  <ShelfSpine tone="moss" />

                  <span className="auth-shelf__slot">
                    <span className="auth-shelf__turn">
                      <span className="auth-shelf__spine-face">
                        <span className="auth-shelf__spine-label" />
                      </span>
                      <span className="auth-shelf__cover-face">
                        <span className="auth-shelf__cover-inner">
                          <span className="auth-shelf__cover-ornament" />
                          <span className="auth-shelf__cover-seal">
                            <LibraryGlyph />
                          </span>
                          <span className="auth-shelf__cover-rule" />
                        </span>
                      </span>
                    </span>
                  </span>

                  <ShelfSpine tone="vellum" />
                  <ShelfSpine tone="forest" />
                </div>
                <span className="auth-shelf__ledge" />
              </div>

              <div className="auth-loader__copy">
                <div className="auth-loader__mask">
                  <p className="auth-loader__line text-balance font-display text-h2 font-semibold tracking-[-0.02em] text-band-foreground sm:text-h1">
                    {title}
                  </p>
                </div>
                <div className="auth-loader__mask mt-2.5 sm:mt-3">
                  <p className="auth-loader__line auth-loader__line--late text-pretty text-body text-band-muted">
                    {description}
                  </p>
                </div>
              </div>

              <span className="auth-loader__progress">
                <span className="auth-loader__sweep" />
              </span>
            </div>
          </div>
        </div>

        {/* Hidden on phones: the success toast docks there and would sit over the line. */}
        <footer className="relative hidden px-6 pb-6 sm:block sm:px-12 sm:pb-10">
          <p className="text-caption text-band-muted">
            Cataloguing · Circulation · Reservations · Reports
          </p>
        </footer>
      </div>
    </div>
  );
}

/** A closed book spine. Geometry and animation stagger come from its slot position. */
function ShelfSpine({ tone }: { tone: "forest" | "moss" | "vellum" }) {
  return (
    <span className="auth-shelf__slot">
      <span className={`auth-shelf__spine auth-shelf__spine--${tone}`}>
        <span className="auth-shelf__spine-label" />
      </span>
    </span>
  );
}

/** The crest stamped on the turned-out cover (the shared library mark). */
function LibraryGlyph() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="auth-shelf__cover-glyph"
    >
      <path d="M12 7v14" />
      <path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z" />
    </svg>
  );
}
