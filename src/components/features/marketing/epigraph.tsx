/**
 * The epigraph (spec 23): the one interlude between chapters — set flush-left
 * against a hanging accent rule, the way a printed book sets a pull-quote in
 * its margin, not centred on the page. Static by design: no reveal animation,
 * no radial glow, no giant decorative quotation glyph.
 */
export function Epigraph() {
  return (
    <section aria-label="From the reading room" className="py-20 md:py-28">
      <div className="container-page">
        <figure className="max-w-3xl border-l-2 border-accent pl-6 md:pl-10">
          <blockquote className="text-balance font-display text-2xl font-normal leading-[1.25] tracking-[-0.015em] text-foreground sm:text-3xl md:text-[2.5rem]">
            &ldquo;The library is not a passive warehouse for the storage of
            books. It is the active heart of scholarship — an instrument of
            discovery, intellectual freedom, and quiet community.&rdquo;
          </blockquote>

          <figcaption className="mt-6 space-y-1">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-accent-ink">
              Faculty of Humanities &amp; Computational Sciences
            </p>
            <p className="text-caption text-muted-foreground">
              Athenaeum Academic Repository &amp; Circulation Core
            </p>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
