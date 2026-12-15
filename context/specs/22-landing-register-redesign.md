# Unit 22: Landing Redesign — "The Register"

## Goal
Rebuild the landing page in a design language that cannot be mistaken for a template:
the library's own paperwork. Not a page *about* a library — a page that **is** the library's
desk: catalogue cards, accession ledgers, date slips, shelf indexes, with the live database
as the ink. Approved direction A from a three-option ideation ("The Register" over
"The Front Page" and "Reading Room"); goals: stronger first impression, structure,
performance-led, content-forward — all of the above.

The redesign deliberately avoids the AI-generated look the previous version drifted into:
identical card grids on every section, icon tiles as decoration, effect-stacking
(cursor spotlight + gradient border + corner glow), and section comments that documented
their own provenance ("Enhancements from prompt.txt", "Industrial-Grade Hero").

## Design language
Three primitives, defined once in `globals.css` and placed by one component file
(`register-primitives.tsx` — `RegHead`, `Stamp`, `LedgerRow`), so ten sections cannot drift
into ten hand-rolled versions:

| Primitive | Class | Rule |
|---|---|---|
| Running head | `.reg-head` | Small-caps mono between two hairlines; opens every section. `h2` where the section has no serif headline of its own (ledger, slip, index), `p` where one follows. |
| Dot leader | `.leader` | Label …… figure, baseline-aligned (empty-span bottom border — an empty flex item's baseline is its bottom edge, so it never misaligns when labels wrap). |
| Rubber stamp | `.stamp` | JetBrains Mono uppercase, double ring (border + `currentColor` outline), **design-time −2° rotation, never animated** — a stamp is put on a document, not animated onto it. Ink colour from a `-ink` token class, so border and ring follow the text colour. |

Paper grain (static SVG `feTurbulence`, one layer at 3% opacity) is the only atmosphere
the hero keeps. No parallax, no radial blooms, no arch watermarks.

## Sections
| Component | Artifact | Notes |
|---|---|---|
| `catalog-card-hero.tsx` | Working catalogue card | Flush-left Fraunces h1 ("Every story, within reach." kept), no pill badge, no checkmark pillars. Right: a **real book** from `stats.newArrivals[0]` on a ruled card — only genuine record fields (`shelfLocation`, `isbn` omitted when null, never fabricated), availability as a stamp derived from `effectiveAvailable` (`On shelf` / `On loan` / `Accessioning` when no book). `HeroSearch` sits *in* the card as its lookup line. Card is tilted −1.25° at design time and straightens on hover. Mobile order: headline → subcopy → card+search → CTAs → facts (explicit grid placement). Entrance is CSS-only `.hero-rise` (delays 260–500ms), so the LCP paint stays first-paint. |
| `accession-ledger.tsx` | Accession register | The four live figures as ruled rows with dot leaders and tabular numerals. No cards, no icons, no CountUp — the register is already written when you scroll to it. |
| `shelf-index.tsx` | Shelf index | Disciplines as typographic specimen rows (colour sticker · serif name · leader · mono volume count), each row a whole 44px link. Replaces four identical cards. |
| `new-arrivals.tsx` | The accessioned shelf | Carousel mechanics from Unit 20 kept verbatim (native scroll-snap, drag, edge fades, arrow keys, `eager` covers). New frame: running head + serif "Recently accessioned", no scroll-reveal. |
| `circulation-slip.tsx` | Date-due slip | Three phases as always-visible stamped entries (`LOCATED` / `ISSUED` / `RENEWED`); the circulation rules quoted are the invariants the system enforces. Fine print in native `<details>` — zero JS, tab machinery deleted. |
| `ruled-index.tsx` | Ruled index | Numbered entries with dot leaders to mono terms (`Atomic`, `WCAG 2.2 AA`, `f_auto, q_auto`, `RFC 4180`) — real facts, not marketing. Native `<details>`, first open. The bento + spotlight + gradient-glow stack deleted. |
| `epigraph.tsx` | Epigraph | The one rhythm break: centered dedication between hairlines. No giant glyph, no radial glow. |
| `membership-slip.tsx` | Membership slip | One artifact, one ask: benefits as ledger lines, `Enrolling` stamp, accent CTA. The animated spine skyline and sparkle icons deleted. |
| `scroll-progress.tsx`, `back-to-top.tsx` | kept | Untouched. |

## Implementation
- **Deleted (11 files):** `hero.tsx`, `cover-stack.tsx`, `landing-atmosphere.tsx`,
  `stats-band.tsx`, `how-it-works.tsx`, `platform-highlights.tsx`, `library-quote.tsx`,
  `cta-band.tsx`, `reveal.tsx`, `section-eyebrow.tsx`, `category-showcase.tsx` — with them
  die every "prompt.txt" artifact comment. `CountUp` survives (dashboards use it).
- **`motion/react` drops from 10 marketing files to 2** (`scroll-progress`, `back-to-top`).
  Below the hero the page hydrates nothing except the native-scroll carousel.
- **`globals.css`:** the three primitives added; the how-it-works `draw-line` keyframes and
  its reduced-motion exception removed (the machinery they served is gone).
- **`hero-search.tsx`:** register-voice restyle only — inset paper shell, new label
  ("Look up a title, author or ISBN"), "Try:" chips as card-drawer tabs. The ARIA combobox
  pattern, debounced abortable queries and suggestion list are **unchanged**.
- **`page.tsx`:** same service calls (`getPublicStats()` + `getSettings()`), real data only,
  `force-dynamic` unchanged. `loading.tsx` reshaped to the Register hero skeleton.
- Nav/footer untouched (shared with catalog). Heading order: h1 hero → h2 sections →
  h3 entries/cards; the cover link inside the card repeats the title link's destination
  with `aria-hidden` + `tabIndex={-1}` so the tab order stays single.

## Verification
31-check browser suite (adapted for the Register: running heads present, ledger figures
read, stamps on card and slip, 7 native `<details>`, carousel still navigable, all prior
checks — viewport sweep 360–1920, zero console/page/failed errors, skip link, dark,
reduced motion, catalog, mobile nav) · `eslint` / `next build` clean · Impeccable detect
over changed files · Lighthouse mobile rerun on landing + catalog with honest reporting —
this redesign *is* the below-the-fold hydration fix from Unit 20's findings, so
Performance ≥ 90 is the target, not a deferred decision.
