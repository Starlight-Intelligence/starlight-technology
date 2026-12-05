import { getShopProduct, type ShopProduct } from "./shop";
import { isFreshCommerceEvidence, type ShopOffer } from "./shop-offers";

export const galaxyCollections = [
  {
    id: "local-ai",
    name: "Local AI & compact workstations",
    description: "Compact systems for developing and running models locally.",
  },
  {
    id: "compute",
    name: "GPU & compute infrastructure",
    description: "Graphics, compute, and storage for a complete system.",
  },
  {
    id: "creator",
    name: "Gaming & creator workstations",
    description: "Production systems, studio controls, and voice capture.",
  },
  {
    id: "portable",
    name: "Portable gaming",
    description: "Handheld systems and the equipment that travels with them.",
  },
  {
    id: "immersive",
    name: "Immersive & emerging technology",
    description: "Immersive systems and their host requirements.",
  },
] as const;

export type GalaxyCollectionId = (typeof galaxyCollections)[number]["id"];

interface GalaxyCatalogEntry {
  product: ShopProduct;
  collections: readonly GalaxyCollectionId[];
}

const collectionMembership: readonly {
  slug: string;
  collections: readonly GalaxyCollectionId[];
}[] = [
  { slug: "nvidia-rtx-5090", collections: ["compute", "creator"] },
  { slug: "elgato-stream-deck-plus", collections: ["creator"] },
  { slug: "rode-podmic-usb", collections: ["creator"] },
  { slug: "samsung-990-pro-2tb", collections: ["compute", "creator"] },
  { slug: "nvidia-dgx-spark", collections: ["local-ai", "compute"] },
  { slug: "minisforum-ms-s1-max", collections: ["local-ai"] },
  { slug: "apple-mac-studio", collections: ["local-ai", "creator"] },
  { slug: "ugreen-dxp4800-plus", collections: ["compute", "creator"] },
  { slug: "valve-steam-deck-oled", collections: ["portable"] },
  { slug: "meta-quest-3", collections: ["immersive"] },
];

export const galaxyCatalog: readonly GalaxyCatalogEntry[] = collectionMembership.flatMap(
  ({ slug, collections }) => {
    const product = getShopProduct(slug);
    return product ? [{ product, collections }] : [];
  },
);

function normalizeSearch(value: string) {
  return value
    .normalize("NFKD")
    .toLowerCase()
    .replace(/ø/g, "o")
    .replace(/\p{Mark}+/gu, "")
    .replace(/[^\p{Letter}\p{Number}]+/gu, " ")
    .trim();
}

export function filterGalaxyCatalog(search: string, collection?: GalaxyCollectionId) {
  const query = normalizeSearch(search);
  const terms = query ? query.split(" ") : [];

  return galaxyCatalog.filter(({ product, collections }) => {
    if (collection && !collections.includes(collection)) return false;
    if (!terms.length) return true;

    const haystack = normalizeSearch([
      product.brand,
      product.name,
      product.category,
      product.role,
      product.runtime,
      product.slug,
    ].join(" "));
    return terms.every((term) => haystack.includes(term));
  });
}

export type GalaxyOfferReadiness =
  | { status: "affiliate"; label: "Affiliate link" }
  | { status: "editorial"; label: "Manufacturer source" }
  | { status: "stale-editorial"; label: "Manufacturer source · review due" };

// Use the canonical resolver to obtain the destination. This function only
// describes the resulting relationship and the age of its evidence.
export function getGalaxyOfferReadiness(
  offer: ShopOffer,
  now: Date = new Date(),
): GalaxyOfferReadiness {
  if (!isFreshCommerceEvidence(offer.verifiedAt, now)) {
    return { status: "stale-editorial", label: "Manufacturer source · review due" };
  }
  if (offer.relationship === "affiliate") {
    return { status: "affiliate", label: "Affiliate link" };
  }
  return { status: "editorial", label: "Manufacturer source" };
}
