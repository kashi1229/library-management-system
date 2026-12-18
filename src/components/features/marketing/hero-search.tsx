"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Loader2, Search, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BookCover } from "@/components/common/book-cover";
import { useRemoteCombobox } from "@/hooks/use-remote-combobox";
import { catalogApi } from "@/lib/api-client";
import { cn } from "@/lib/utils";
import type { CatalogBook } from "@/types";

type Suggestion = Pick<
  CatalogBook,
  | "_id"
  | "title"
  | "slug"
  | "authors"
  | "cover"
  | "category"
  | "effectiveAvailable"
  | "totalCopies"
  | "publishedYear"
>;

const MIN_TERM = 2;
const DEBOUNCE_MS = 220;

/**
 * The catalog lookup in the hero.
 *
 * A real-time combobox with the ARIA pattern, abortable debounced queries and
 * keyboard selection. The shell is quiet: one surface field, the search icon,
 * a clear control, and a single submit button. Suggestions show a small status
 * dot and the live copy count, so a reader can tell whether the book is on the
 * shelf before opening the record.
 */
export function HeroSearch({ className }: { className?: string }) {
  const router = useRouter();
  const listId = React.useId();
  const rootRef = React.useRef<HTMLDivElement>(null);
  const [focused, setFocused] = React.useState(false);

  const combobox = useRemoteCombobox<Suggestion>({
    query: async (term, signal) => {
      const response = await catalogApi.list({ q: term, limit: 6 }, signal);
      return response.data.items;
    },
    onChoose: (book) => router.push(`/catalog/${book.slug}`),
    minLength: MIN_TERM,
    debounceMs: DEBOUNCE_MS,
  });

  const { open, setOpen, term, setTerm } = combobox;
  const listOpen = open && combobox.items.length > 0;

  // Dismiss dropdown on outside clicks
  React.useEffect(() => {
    if (!open) return;

    const onPointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [open, setOpen]);

  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = term.trim();

    if (listOpen) {
      const picked = combobox.items[combobox.highlighted];
      if (picked) {
        combobox.choose(picked);
        return;
      }
    }

    if (!trimmed) {
      router.push("/catalog");
      return;
    }

    router.push(`/catalog?${new URLSearchParams({ q: trimmed }).toString()}`);
  }

  return (
    <div ref={rootRef} className={cn("relative w-full max-w-xl", className)}>
      <form
        role="search"
        onSubmit={onSubmit}
        className={cn(
          "relative flex w-full items-center gap-1.5 rounded-full border bg-surface p-1.5 ps-2 shadow-soft transition-[border-color,box-shadow] duration-200",
          listOpen || focused
            ? "border-ring/60 ring-4 ring-ring/10"
            : "border-border hover:border-foreground/20",
        )}
      >
        <label htmlFor="hero-search" className="sr-only">
          Search the catalog by title, author, or ISBN
        </label>

        <div className="relative min-w-0 flex-1">
          <Search
            aria-hidden="true"
            strokeWidth={1.75}
            className="pointer-events-none absolute start-3.5 top-1/2 size-[18px] -translate-y-1/2 text-muted-foreground"
          />
          <input
            id="hero-search"
            type="text"
            role="combobox"
            autoComplete="off"
            spellCheck={false}
            aria-expanded={listOpen}
            aria-controls={listId}
            aria-autocomplete="list"
            aria-activedescendant={
              listOpen ? `${listId}-opt-${combobox.highlighted}` : undefined
            }
            value={term}
            onFocus={() => {
              setFocused(true);
              setOpen(true);
            }}
            onBlur={() => setFocused(false)}
            onChange={(event) => setTerm(event.target.value)}
            onKeyDown={combobox.onKeyDown}
            placeholder="Search books"
            className="h-11 w-full rounded-full border border-transparent bg-transparent ps-10 pe-10 text-body text-foreground placeholder:text-muted-foreground focus-visible:outline-none"
          />

          <div className="absolute end-2.5 top-1/2 flex -translate-y-1/2 items-center">
            {combobox.loading ? (
              <Loader2
                aria-hidden="true"
                className="size-4 animate-spin text-muted-foreground motion-reduce:animate-none"
              />
            ) : term.length > 0 ? (
              <button
                type="button"
                onClick={() => setTerm("")}
                aria-label="Clear search"
                className="relative grid size-7 place-items-center rounded-full text-muted-foreground transition-colors after:absolute after:-inset-2 after:content-[''] hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/45"
              >
                <X aria-hidden="true" className="size-3.5" />
              </button>
            ) : null}
          </div>
        </div>

        <Button
          type="submit"
          size="lg"
          className="h-11 shrink-0 rounded-full px-5"
        >
          Search
        </Button>
      </form>

      {/* Combobox suggestions */}
      {listOpen ? (
        <div className="absolute inset-x-0 top-[calc(100%+0.5rem)] z-50 overflow-hidden rounded-2xl border border-border bg-popover p-2 text-popover-foreground shadow-lift animate-in fade-in-0 duration-150">
          <ul
            id={listId}
            role="listbox"
            aria-label="Catalog suggestions"
          >
            {combobox.items.map((book, index) => {
              const isHighlighted = index === combobox.highlighted;
              const onShelf = book.effectiveAvailable > 0;

              return (
                <li key={book._id}>
                  <button
                    type="button"
                    id={`${listId}-opt-${index}`}
                    role="option"
                    aria-selected={isHighlighted}
                    onMouseDown={(event) => {
                      event.preventDefault();
                      combobox.choose(book);
                    }}
                    onMouseEnter={() => combobox.setHighlighted(index)}
                    className={cn(
                      "flex w-full items-center gap-3 rounded-xl p-2.5 text-start transition-colors",
                      isHighlighted ? "bg-muted" : "hover:bg-muted/60",
                    )}
                  >
                    <span className="w-9 shrink-0">
                      <BookCover
                        publicId={book.cover?.publicId}
                        url={book.cover?.url}
                        title={book.title}
                        author={book.authors[0]}
                        categoryColor={book.category.color}
                        width={54}
                        sizes="36px"
                        alt=""
                      />
                    </span>

                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-small font-medium text-foreground">
                        {book.title}
                      </span>
                      <span className="mt-0.5 flex items-center gap-2 text-caption text-muted-foreground">
                        <span className="truncate">{book.authors.join(", ")}</span>
                        {book.publishedYear ? (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="shrink-0 tabular-nums">
                              {book.publishedYear}
                            </span>
                          </>
                        ) : null}
                      </span>
                    </span>

                    <span className="flex shrink-0 items-center gap-1.5 whitespace-nowrap text-caption text-muted-foreground">
                      <span
                        aria-hidden="true"
                        className={cn(
                          "size-1.5 rounded-full",
                          onShelf ? "bg-success" : "bg-warning",
                        )}
                      />
                      {onShelf
                        ? `${book.effectiveAvailable} of ${book.totalCopies} available`
                        : "On loan"}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>

          <div className="mt-1.5 border-t border-border pt-1.5">
            <button
              type="button"
              onMouseDown={(event) => {
                event.preventDefault();
                router.push(
                  `/catalog?${new URLSearchParams({ q: term.trim() }).toString()}`,
                );
              }}
              className="flex min-h-11 w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-small font-medium text-accent-ink transition-colors hover:bg-muted"
            >
              <span className="truncate">
                Search the catalog for “{term.trim()}”
              </span>
              <ArrowRight aria-hidden="true" className="size-4 shrink-0" />
            </button>
          </div>
        </div>
      ) : null}

      <p aria-live="polite" className="sr-only">
        {combobox.loading
          ? "Searching the catalog."
          : combobox.tooShort
            ? `Type at least ${MIN_TERM} characters to search.`
            : listOpen
              ? `${combobox.items.length} suggestions available. Use arrow keys to select.`
              : ""}
      </p>
    </div>
  );
}
