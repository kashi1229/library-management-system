"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ScanEye } from "lucide-react";
import { BookCover } from "@/components/common/book-cover";
import { StarRating } from "@/components/features/catalog/star-rating";
import { WishlistToggle } from "@/components/features/wishlist/wishlist-toggle";
import { Button } from "@/components/ui/button";
import { useBookTilt } from "@/hooks/use-book-tilt";
import { useCatalogItemVariants } from "@/components/features/catalog/catalog-motion";
import { cn } from "@/lib/utils";
import type { CatalogBook } from "@/lib/api-client";

/**
 * One book in the catalog grid (F5, F10), rebuilt from Shelf Hero's turned
 * 3D object: the cover stands as a real CSS hardcover box (cover face, page
 * block, spine) on a muted plinth and tilts toward the pointer.
 *
 * The whole card is still one comfortable target through a stretched absolute
 * link; the heart and the quick-look button sit above it on their own layer so
 * neither ever navigates by accident. Availability is a compact dot pill on
 * the plinth so it stays readable at 360px, while the full pip badge lives in
 * list rows and the quick-look dialog.
 *
 * `signedIn` decides whether the heart is offered at all — passed once from
 * the page instead of reading the session per card.
 */
export function BookCard({
  book,
  priority = false,
  signedIn = false,
  reduced = false,
  onQuickLook,
  className,
}: {
  book: CatalogBook;
  /** `true` for the first rows, so `next/image` can eagerly load the LCP candidates. */
  priority?: boolean;
  signedIn?: boolean;
  /** Supplied by the grid's reduced-motion hook; cards never re-query it. */
  reduced?: boolean;
  /** Opens the quick-look dialog for this title. */
  onQuickLook?: (book: CatalogBook) => void;
  className?: string;
}) {
  const href = `/catalog/${book.slug}`;
  const item = useCatalogItemVariants(reduced);
  const { bookRef, onPointerMove, onPointerLeave, onPointerCancel } = useBookTilt();
  const status = availabilityStatus(book);

  return (
    <motion.article
      variants={item}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      onPointerCancel={onPointerCancel}
      className={cn(
        "group relative flex flex-col overflow-hidden rounded-[22px] border border-border bg-surface",
        "shadow-soft transition-[box-shadow,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
        "hover:-translate-y-1 hover:shadow-lift motion-reduce:hover:translate-y-0",
        className,
      )}
    >
      {/*
        Stretched link: one anchor covering the card, named by the title. The
        keyboard focus ring lives on the link itself (inset so the card's
        overflow clip cannot cut it) — a `group-has` rule on the article would
        target descendants of the group, not the group, and never match.
      */}
      <Link
        href={href}
        className="absolute inset-0 z-[1] rounded-[22px] focus-visible:shadow-[inset_0_0_0_2px_var(--color-ring)] focus-visible:outline-none"
      >
        <span className="sr-only">{book.title}</span>
      </Link>

      <div className="relative mx-2.5 mt-2.5 flex flex-col items-center rounded-[16px] bg-muted/80 px-2 pt-7 pb-9">
        <div className="book-persp relative w-[60%] max-w-[160px]">
          <span aria-hidden="true" className="book-shadow" />
          <div ref={bookRef} className="book3d">
            <div className="book3d__cover">
              <BookCover
                publicId={book.cover?.publicId}
                url={book.cover?.url}
                title={book.title}
                author={book.authors[0]}
                categoryColor={book.category.color}
                width={400}
                sizes="(max-width: 640px) 30vw, (max-width: 1024px) 22vw, 180px"
                priority={priority}
                alt=""
                className="aspect-auto h-full w-full rounded-none border-0 shadow-none"
              />
            </div>
            <span aria-hidden="true" className="book3d__pages" />
            <span aria-hidden="true" className="book3d__spine" />
          </div>
        </div>

        <span
          role="img"
          aria-label={status.label}
          className="absolute bottom-2.5 left-2.5 inline-flex items-center gap-1 whitespace-nowrap rounded-full bg-background/92 px-1.5 py-1 text-caption leading-none text-foreground backdrop-blur-sm sm:gap-1.5 sm:px-2"
        >
          <span aria-hidden="true" className={cn("size-1.5 shrink-0 rounded-full", status.dot)} />
          {status.text}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-4 pt-3.5 sm:p-5 sm:pt-4">
        <p className="font-mono text-caption text-muted-foreground">
          {book.category.name}
          {book.publishedYear ? ` · ${book.publishedYear}` : ""}
        </p>
        {/*
          h2, not h3: the card sits directly under the page's `h1` on the
          catalog and under `h2` section heads elsewhere, so h2 keeps the
          heading order sequential in both hosts.
        */}
        <h2 className="mt-1.5 line-clamp-2 font-display text-body leading-snug font-medium text-pretty text-foreground group-hover:underline group-hover:underline-offset-2 sm:text-h3">
          {book.title}
        </h2>
        <p className="mt-1 mb-3 line-clamp-1 text-caption text-muted-foreground">
          {book.authors.join(", ")}
        </p>

        <div className="mt-auto flex items-center justify-between gap-2 border-t border-border pt-3">
          <StarRating value={book.ratingAvg} count={book.ratingCount} size="sm" showValue={false} />
          {onQuickLook ? (
            <Button
              type="button"
              variant="ghost"
              size="icon-sm"
              onClick={() => onQuickLook(book)}
              aria-label={`Quick look at ${book.title}`}
              title="Quick look"
              className="relative z-10 -me-1.5 rounded-full text-muted-foreground hover:text-foreground"
            >
              <ScanEye className="size-4" aria-hidden="true" />
            </Button>
          ) : null}
        </div>
      </div>

      {/*
        The heart sits outside the stretched link on its own layer (z-20), so
        saving a book never opens the book.
      */}
      <WishlistToggle
        bookId={book._id}
        bookTitle={book.title}
        initialSaved={book.wishlisted}
        signedIn={signedIn}
        className="absolute top-3.5 end-3.5 z-20 rounded-full bg-background/85 backdrop-blur-sm hover:bg-background"
      />
    </motion.article>
  );
}

function availabilityStatus(book: CatalogBook) {
  const total = Math.max(0, book.totalCopies);
  const available = Math.min(total, Math.max(0, book.effectiveAvailable));

  if (total === 0) {
    return { text: "No copies", label: "No copies in the catalog", dot: "bg-muted-foreground" };
  }
  if (available === 0) {
    return { text: "None available", label: "No copies available", dot: "bg-danger" };
  }
  return {
    // Compact visible text so the pill stays inside a 156px card at 360px;
    // the full phrase stays the accessible label.
    text: `${available}/${total} available`,
    label: `${available} of ${total} available`,
    dot: available <= 1 ? "bg-warning" : "bg-success",
  };
}
