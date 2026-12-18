import { CatalogPageSkeleton } from "@/components/features/catalog/catalog-skeleton";

/**
 * Catalog loading state (spec 20: every page carries a loading skeleton).
 *
 * Mirrors the rebuilt browser — hero, sticky filter card, toolbar and the 3D
 * cover grid — so the skeleton occupies the same boxes as the real page.
 */
export default function Loading() {
  return <CatalogPageSkeleton />;
}
