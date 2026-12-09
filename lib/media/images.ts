import manifest from "@/data-config/sources/destination-images.json";
import { normaliseLicence } from "@/lib/media/licence";

export interface DestinationImage {
  slug: string;
  file: string;
  width?: number;
  height?: number;
  sourceUrl: string;
  sourceFile: string;
  author: string;
  licenceId: string;
  licenceName: string;
  licenceUrl?: string;
  usageHoldReason?: string;
  attribution: string;
}

const RECORDS = manifest.images as DestinationImage[];

/**
 * An image is only usable if its recorded licence still passes the allowlist.
 * Checking here as well as at fetch time means a manifest edited by hand, or
 * carried over from an older policy, cannot put a non-commercial file on a page.
 */
const usable = RECORDS.filter((image) => !image.usageHoldReason && normaliseLicence(image.licenceId) !== null);
const BY_SLUG = new Map(usable.map((image) => [image.slug, image]));

export const imageFor = (slug: string): DestinationImage | null => BY_SLUG.get(slug) ?? null;
export const allImages = (): DestinationImage[] => [...usable].sort((a, b) => a.slug.localeCompare(b.slug));

/**
 * The card-sized sibling of a photograph, written offline by `pnpm data:card-images`.
 * Cards load this; only article heroes load the 2400px source.
 */
export const cardFileFor = (file: string): string => file.replace(/\.webp$/, "-card.webp");
/** The 640px card copy, offered beside the 960px one where the caller says how wide the card is drawn. */
export const smallCardFileFor = (file: string): string => file.replace(/\.webp$/, "-card-640.webp");
