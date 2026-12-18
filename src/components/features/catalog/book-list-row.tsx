"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ScanEye } from "lucide-react";
import { BookCover } from "@/components/common/book-cover";
import { AvailabilityBadge } from "@/components/features/catalog/availability-badge";
import { StarRating } from "@/components/features/catalog/star-rating";
import { Button } from "@/components/ui/button";
import { useBookTilt } from "@/hooks/use-book-tilt";
import { useCatalogItemVariants } from "@/components/features/catalog/catalog-motion";
import { cn } from "@/lib/utils";
import type { CatalogBook } from "@/lib/api-client";

/**
 * One book as a horizontal row (F5 list mode), with the same CSS 3D cover as
 * the grid card at a smaller depth.
 *
 * The list view exists for scanning metadata, so it shows the fields the grid
 * cannot: publisher, page count and the first lines of the description. Full
 * copy pips stay here because there is room for them.
 */
export function BookListRow({
  book,
  reduced = false,
  onQuickLook,
  className,
}: {
  book: CatalogBook;
  reduced?: boolean;
  onQuickLook?: (book: CatalogBook) => void;
  className?: string;
}) {
  const item = useCatalogItemVariants(reduced);
  const { bookRef, onPointerMove, onPointerLeave, onPointerCancel } = useBookTilt();

  return (
    <motion.article
      variants={item}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      onPointerCancel={onPointerCancel}
      className={cn(
        "group relative flex gap-4 rounded-[20px] border border-border bg-surface p-3.5 sm:gap-5 sm:p-4",
        "transition-[box-shadow,border-color] duration-300 hover:border-foreground/20 hover:shadow-soft",
        "group-has-[a:focus-visible]:shadow-[inset_0_0_0_2px_var(--color-ring)]",
        className,
      )}
    >
      <Link
        href={`/catalog/${book.slug}`}
        className="absolute inset-0 z-[1] rounded-[20px] focus-visible:outline-none"
      >
        <span className="sr-only">{book.title}</span>
      </Link>

      <div className="book-persp relative w-16 shrink-0 self-start sm:w-20">
        <span aria-hidden="true" className="book-shadow" />
        <div ref={bookRef} className="book3d book3d--sm">
          <div className="book3d__cover">
            <BookCover
              publicId={book.cover?.publicId}
              url={book.cover?.url}
              title={book.title}
              author={book.authors[0]}
              categoryColor={book.category.color}
              width={160}
              sizes="80px"
              alt=""
              className="aspect-auto h-full w-full rounded-none border-0 shadow-none"
            />
          </div>
          <span aria-hidden="true" className="book3d__pages" />
          <span aria-hidden="true" className="book3d__spine" />
        </div>
      </div>

      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <p className="font-mono text-caption text-muted-foreground">
          {book.category.name}
          {book.publishedYear ? ` · ${book.publishedYear}` : ""}
        </p>

        <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
          {/* h2 — same heading level as the grid card. */}
          <h2 className="line-clamp-2 font-display text-body leading-snug font-medium text-foreground group-hover:underline group-hover:underline-offset-2 sm:text-h3">
            {book.title}
          </h2>
          <span className="text-caption text-muted-foreground">{book.authors.join(", ")}</span>
        </div>

        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-caption text-muted-foreground">
          {book.publisher ? <span className="truncate">{book.publisher}</span> : null}
          {book.pageCount ? <span>{book.pageCount} pages</span> : null}
          {book.isbn ? <span className="font-mono">ISBN {book.isbn}</span> : null}
        </div>

        {book.description ? (
          <p className="line-clamp-2 text-caption text-pretty text-muted-foreground/90">
            {book.description}
          </p>
        ) : null}

        <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-1.5 pt-1.5">
          <AvailabilityBadge available={book.effectiveAvailable} total={book.totalCopies} size="sm" />
          <StarRating value={book.ratingAvg} count={book.ratingCount} size="sm" />
        </div>
      </div>

      {onQuickLook ? (
        <Button
          type="button"
          variant="outline"
          size="icon"
          onClick={() => onQuickLook(book)}
          aria-label={`Quick look at ${book.title}`}
          title="Quick look"
          className="relative z-10 self-center rounded-full text-muted-foreground hover:text-foreground"
        >
          <ScanEye className="size-4" aria-hidden="true" />
        </Button>
      ) : null}
    </motion.article>
  );
}
