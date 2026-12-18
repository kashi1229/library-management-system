/**
 * The interlude between chapters: the library's working principle, set
 * flush-left against a hanging accent rule the way a printed book sets a
 * pull-quote in its margin.
 *
 * Deliberately unattributed. The page has no sourced quotation to print, so it
 * states the principle the product is built on instead of borrowing a voice it
 * cannot cite. No quotation marks, no reveal animation, no decorative glyph.
 */
export function Epigraph() {
  return (
    <section aria-label="Our working principle" className="py-20 md:py-28">
      <div className="container-page">
        <figure className="max-w-3xl border-l-2 border-accent pl-6 md:pl-10">
          <blockquote className="text-balance font-display text-[clamp(1.75rem,3.2vw,2.5rem)] font-normal leading-[1.25] tracking-[-0.01em] text-foreground">
            A library runs on trust: the right copy on the shelf, the right book
            with the right reader, and a record that adds up at the end of the
            day.
          </blockquote>
        </figure>
      </div>
    </section>
  );
}
