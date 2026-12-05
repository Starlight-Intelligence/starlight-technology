import { filterGalaxyCatalog, galaxyCatalog, galaxyCollections } from "./galaxy-catalog";
import { getShopPhoto } from "./shop-photos";
import type { WebTool } from "./webmcp.mjs";

const MAX_QUERY_LENGTH = 120;
const MAX_RESULTS = 6;
const DEFAULT_RESULT_LIMIT = 4;
const MAX_SLUG_LENGTH = 96;
const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

function parseArguments(input: unknown, allowedKeys: readonly string[]): Record<string, unknown> {
  if (!input || typeof input !== "object" || Array.isArray(input)) {
    throw new Error("Expected a tool argument object.");
  }
  const prototype = Object.getPrototypeOf(input);
  if (prototype !== Object.prototype && prototype !== null) {
    throw new Error("Expected a plain tool argument object.");
  }
  if (Object.keys(input).some((key) => !allowedKeys.includes(key))) {
    throw new Error("Unexpected tool argument.");
  }
  return input as Record<string, unknown>;
}

export function createGalaxyTools(): WebTool[] {
  return [
    {
      name: "starlight_galaxy_search_products",
      title: "Search Gaming Galaxy products",
      description: "Find published catalog records by name, brand, use case, or collection. Returns editorial product summaries and the slugs needed to retrieve their evidence.",
      inputSchema: {
        type: "object",
        properties: {
          query: { type: "string", maxLength: MAX_QUERY_LENGTH, default: "" },
          collection: { type: "string", enum: galaxyCollections.map(({ id }) => id) },
          limit: { type: "integer", minimum: 1, maximum: MAX_RESULTS, default: DEFAULT_RESULT_LIMIT },
        },
        additionalProperties: false,
      },
      annotations: { readOnlyHint: true, untrustedContentHint: true },
      execute(input) {
        const { query = "", collection, limit = DEFAULT_RESULT_LIMIT } = parseArguments(input, ["query", "collection", "limit"]);
        const collectionId = galaxyCollections.find(({ id }) => id === collection)?.id;
        if (typeof query !== "string" || query.length > MAX_QUERY_LENGTH ||
            (collection !== undefined && !collectionId) || typeof limit !== "number" ||
            !Number.isInteger(limit) || limit < 1 || limit > MAX_RESULTS) {
          throw new Error("Provide a supported collection, a short query and a valid result limit.");
        }

        const matches = filterGalaxyCatalog(query, collectionId);
        return {
          products: matches.slice(0, limit).map(({ product, collections }) => ({
            slug: product.slug,
            brand: product.brand,
            name: product.name,
            category: product.category,
            summary: product.summary,
            collections: [...collections],
            path: `/shop/${product.slug}`,
          })),
          hasMore: matches.length > limit,
        };
      },
    },
    {
      name: "starlight_galaxy_read_product_evidence",
      title: "Read Gaming Galaxy product evidence",
      description: "Read the manufacturer source, recorded verification date, editorial fit checks and any licensed photograph attribution for an exact catalog slug. Source records do not establish live price or inventory.",
      inputSchema: {
        type: "object",
        properties: { slug: { type: "string", maxLength: MAX_SLUG_LENGTH, pattern: SLUG_PATTERN.source } },
        required: ["slug"],
        additionalProperties: false,
      },
      annotations: { readOnlyHint: true, untrustedContentHint: true },
      execute(input) {
        const { slug } = parseArguments(input, ["slug"]);
        if (typeof slug !== "string" || slug.length > MAX_SLUG_LENGTH || !SLUG_PATTERN.test(slug)) {
          throw new Error("Provide an exact catalog slug.");
        }

        const entry = galaxyCatalog.find(({ product }) => product.slug === slug);
        if (!entry) return { found: false, slug };

        const { product } = entry;
        const photo = getShopPhoto(slug);
        return {
          found: true,
          slug,
          name: product.name,
          brand: product.brand,
          source: { type: "manufacturer", url: product.sourceUrl, verifiedOn: product.verifiedOn, region: product.region },
          editorial: { fit: product.fit, avoid: product.avoid, runtime: product.runtime, checks: [...product.checks] },
          photograph: photo ? {
            title: photo.title,
            pictured: photo.pictured,
            variantNote: photo.variantNote,
            author: photo.author,
            license: photo.license,
            licenseUrl: photo.licenseUrl,
            sourceUrl: photo.sourceUrl,
            changes: photo.changes,
          } : null,
        };
      },
    },
  ];
}
