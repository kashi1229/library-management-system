"use client";

import Link from "next/link";
import { ArrowRight, X } from "lucide-react";
import { BookCover } from "@/components/common/book-cover";
import { CategoryIconTile } from "@/components/common/category-icon-tile";
import { AvailabilityBadge } from "@/components/features/catalog/availability-badge";
import { StarRating } from "@/components/features/catalog/star-rating";
import { WishlistToggle } from "@/components/features/wishlist/wishlist-toggle";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { useBookTilt } from "@/hooks/use-book-tilt";
import type { CatalogBook } from "@/lib/api-client";

/**
 * Quick look — Shelf Hero's "pulled out and turned toward you" moment.
 *
 * The same 3D hardcover from the grid sits enlarged on the left plinth while
 * the full record summary (description, metadata, tags) previews on the right.
 * The footer links to the real record for reserving, where shelf mark and
 * holds live.
 *
 * Controlled by the browser so the clicked book stays mounted through the
 * close transition instead of flashing empty.
 */
export function QuickLookDialog({
  book,
  open,
  onOpenChange,
  signedIn = false,
}: {
  book: CatalogBook | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  signedIn?: boolean;
}) {
  const { bookRef, onPointerMove, onPointerLeave, onPointerCancel } = useBookTilt();

  if (!book) return null;

  const meta = [
    { label: "Publisher", value: book.publisher },
    { label: "Published", value: book.publishedYear ? String(book.publishedYear) : null },
    { label: "Pages", value: book.pageCount ? String(book.pageCount) : null },
    { label: "Language", value: book.language },
    { label: "Edition", value: book.edition },
    { label: "ISBN", value: book.isbn },
    { label: "Shelf mark", value: book.shelfLocation },
  ].filter((row): row is { label: string; value: string } => Boolean(row.value));

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        showCloseButton={false}
        className="max-h-[92dvh] gap-0 overflow-y-auto rounded-[26px] bg-surface p-0 sm:max-w-3xl md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]"
      >
        <div
          onPointerMove={onPointerMove}
          onPointerLeave={onPointerLeave}
          onPointerCancel={onPointerCancel}
          className="relative flex flex-col items-center justify-center overflow-hidden rounded-t-[26px] bg-muted/80 px-8 pt-12 pb-10 md:rounded-l-[26px] md:rounded-tr-none md:px-10 md:py-12"
        >
          <div className="book-persp relative w-36 max-w-full sm:w-40 md:w-44">
            <span aria-hidden="true" className="book-shadow" />
            <div ref={bookRef} className="book3d book3d--lg">
              <div className="book3d__cover">
                <BookCover
                  publicId={book.cover?.publicId}
                  url={book.cover?.url}
                  title={book.title}
                  author={book.authors[0]}
                  categoryColor={book.category.color}
                  width={360}
                  sizes="(max-width: 767px) 144px, 176px"
                  alt=""
                  className="aspect-auto h-full w-full rounded-none border-0 shadow-none"
                />
              </div>
              <span aria-hidden="true" className="book3d__pages" />
              <span aria-hidden="true" className="book3d__spine" />
            </div>
          </div>

          <DialogClose asChild>
            <Button
              type="button"
              variant="outline"
              size="icon-sm"
              className="absolute top-4 end-4 rounded-full bg-background/85 backdrop-blur-sm"
            >
              <X className="size-4" aria-hidden="true" />
              <span className="sr-only">Close quick look</span>
            </Button>
          </DialogClose>
        </div>

        <div className="flex min-w-0 flex-col gap-4 p-6 sm:p-7 md:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="inline-flex items-center gap-2 text-small text-muted-foreground">
              <CategoryIconTile
                icon={book.category.icon}
                color={book.category.color}
                className="size-7 rounded-md [&_svg]:size-4"
              />
              {book.category.name}
            </span>
            <AvailabilityBadge
              available={book.effectiveAvailable}
              total={book.totalCopies}
              size="sm"
            />
          </div>

          <div>
            <DialogTitle className="font-display text-[clamp(1.75rem,3.6vw,2.5rem)] leading-[1.02] font-medium tracking-[-0.03em] text-foreground">
              {book.title}
            </DialogTitle>
            <p className="mt-2 text-small text-muted-foreground">{book.authors.join(", ")}</p>
          </div>

          <StarRating value={book.ratingAvg} count={book.ratingCount} size="sm" />

          <DialogDescription className="text-pretty text-small leading-relaxed text-muted-foreground">
            {book.description?.trim() || "No description has been added to this record yet."}
          </DialogDescription>

          {meta.length > 0 ? (
            <dl className="grid grid-cols-2 gap-x-4 gap-y-3 border-y border-border py-4">
              {meta.map((row) => (
                <div key={row.label} className="min-w-0">
                  <dt className="font-mono text-caption text-muted-foreground">{row.label}</dt>
                  <dd className="mt-0.5 text-small break-words text-foreground">{row.value}</dd>
                </div>
              ))}
            </dl>
          ) : null}

          {book.tags.length > 0 ? (
            <ul className="flex flex-wrap gap-1.5" aria-label="Tags">
              {book.tags.map((tag) => (
                <li
                  key={tag}
                  className="rounded-full border border-border px-2.5 py-1 text-caption text-muted-foreground"
                >
                  {tag}
                </li>
              ))}
            </ul>
          ) : null}

          <div className="mt-auto space-y-3 pt-1">
            <div className="flex flex-wrap items-center gap-2.5">
              <DialogClose asChild>
                <Link
                  href={`/catalog/${book.slug}`}
                  className={buttonVariants({ size: "md", className: "rounded-full" })}
                >
                  View full record
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </DialogClose>
              <WishlistToggle
                bookId={book._id}
                bookTitle={book.title}
                initialSaved={book.wishlisted}
                signedIn={signedIn}
                variant="button"
                className="rounded-full"
              />
            </div>
            <p className="text-caption text-muted-foreground">
              Copies are reserved from the full record, where you can see the shelf mark and
              place a hold.
            </p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
