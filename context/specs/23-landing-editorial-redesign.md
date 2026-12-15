# Unit 23: Landing Redesign — "Front Matter"

## Goal
Replace the Unit 22 "Register" landing (catalogue-card cosplay: tilted card, rubber
stamps, dot leaders in every section, six floating paper props) with an **editorial
publication system**: the landing reads as the library's own annual report / a book's
front matter. The user's diagnosis stands: the Register voice was still a *theme* —
props imitating paper — and every section was a small object centred in empty beige,
which is the composition pattern that reads as AI-generated.

**Direction: "Front Matter"** — monumental editorial typography on the existing
parchment token system, organised as numbered chapters of one continuous document,
with exactly two full-bleed colour moments that give the page a spine.

## Anti-AI rules (what this redesign deliberately kills)
| Register tell (Unit 22) | Front Matter answer |
|---|---|
| Everything medium-sized; nothing owns the page | Scale contrast: display up to `clamp(3rem, 7.5vw, 6.75rem)`, mono caps at 11px, body 15–16px |
| Six consecutive small cards centred in whitespace | Flush-left composition on the 12-col grid; **no centered section anywhere**; hairline grids instead of floating boxes |
| Props: −2° stamps, −1.25° tilt, grain, leaders everywhere | All paper props deleted; one dot-leader-free system: chapter heads + hairlines |
| No full-bleed moment, no colour spine | §01 is a full-bleed `bg-primary` figure band; the closing is a full-bleed `accent-soft` band; everything between stays paper |
| Repeated identical section rhythm | Varied rhythm: band → split index → full-bleed muted shelf → 3-col spec → 2×2 grid → interlude → closing band |
| Lighthouse Performance 55–63 (framer-motion on the landing) | **Zero `motion/react` on the landing**: scroll progress and back-to-top rewritten on rAF + CSS transitions; below the hero only the search and the carousel hydrate |

## Sections
| # | Component | Artifact |
|---|---|---|
| — | `hero.tsx` | **Front matter.** Masthead hairline row (mono caps left: reading room; right: contents anchors → smooth scroll). Headline "Every story, within reach." at monument scale, accent italic word. Live mono-caps fact line from real counts. `HeroSearch` as the primary action, CTAs under it. Right column: the **latest accession as a plate** — real cover on a hairline plinth, caption fields as typography (no card box, no tilt). Mobile order: headline → facts → copy → search → CTAs → plate. CSS-only `.hero-rise` entrance (LCP rule from Unit 20 kept). |
| 01 | `stats-band.tsx` | Full-bleed forest. Four real figures at `clamp(2.5rem, 5vw, 4rem)` Fraunces in `primary-foreground`, vertical hairlines, mono labels, small notes. Replaces the floating ledger card. |
| 02 | `shelf-index.tsx` | Split grid: serif "Browse by shelf" + note left; right, numbered index rows (numeral · colour sticker · serif name · mono count · hover arrow), hairline-bounded, whole-row 56px links. |
| 03 | `new-arrivals.tsx` | Unit 20 mechanics kept verbatim (native scroll-snap, drag, edge fades, keyboard, `eager` covers), reframed: full-bleed muted band, chapter head, category moved from the image chip into the card's mono footer. |
| 04 | `circulation-steps.tsx` | "How a book moves" as three columns on a hairline grid: mono step label, serif title, body, inline fine print (the real invariants). No stamps, no `<details>`. |
| 05 | `system-index.tsx` | Spec sheet 2×2 on a `gap-px bg-border` hairline grid: mono term (`ATOMIC`, `WCAG 2.2 AA`, `f_auto, q_auto`, `RFC 4180`), serif title, body. No accordion, zero JS. |
| — | `epigraph.tsx` | Flush-left pull-quote with a hanging 2px accent rule and right-set attribution. The one interlude; still no reveal animation. |
| — | `membership-band.tsx` | Full-bleed `accent-soft` close: serif "Take your card.", benefits as hairline label/value rows, accent + outline CTAs, mono footnote. |

Shared: `chapter.tsx` (numbered chapter head primitive), `hero-search.tsx` untouched,
`scroll-progress.tsx` / `back-to-top.tsx` rewritten without `motion/react`.

## Implementation notes
- **Tokens only** (`code-standards.md`). `text-hero` is untouched (used by `not-found.tsx`);
  landing display sizes are landing-local arbitrary clamps.
- Dark mode: `bg-primary` flips forest→sage with `primary-foreground` dark ink
  (≈7.4:1) — the band inverts by design, not by accident; both themes verified.
- Anchors: contents links target `#figures #shelves #accessions #membership` with
  `scroll-mt-*`; smooth scrolling from the existing `html { scroll-behavior: smooth }`
  (auto under reduced motion).
- `register-primitives.tsx` and `.reg-head` / `.leader` / `.stamp` deleted with their
  consumers. `register-primitives` had no imports outside the landing.
- Nav, footer, root layout untouched (shared with catalog).
- `page.tsx` keeps `getPublicStats()` + `getSettings()`, `force-dynamic`, real data only.
- `loading.tsx` reshaped to the new hero skeleton (masthead + headline column + plate).

## Verification
Browser pass at 360/768/1440 in light + dark, reduced motion, keyboard walkthrough,
zero console errors · `eslint` / `next build` clean · screenshots archived ·
progress tracker updated.
