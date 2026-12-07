import { describe, expect, it } from "vitest";
import {
  filterGalaxyCatalog,
  galaxyCatalog,
  galaxyCollections,
  getGalaxyOfferReadiness,
} from "./galaxy-catalog";
import { getShopProduct } from "./shop";
import { resolveShopOffer, type ShopOffer } from "./shop-offers";

const now = new Date("2026-12-05T12:00:00Z");
const manufacturerOffer: ShopOffer = {
  href: "https://www.elgato.com/eu/en/p/stream-deck-plus",
  merchant: "Elgato",
  relationship: "official",
  region: "EU · confirm destination",
  verifiedAt: "2026-11-05",
};

describe("Gaming Galaxy catalog", () => {
  it("uses ten distinct canonical shop products across the five collections", () => {
    expect(new Set(galaxyCatalog.map(({ product }) => product.slug)).size).toBe(10);
    for (const { product } of galaxyCatalog) {
      expect(product).toBe(getShopProduct(product.slug));
    }

    for (const { id } of galaxyCollections) {
      expect(filterGalaxyCatalog("", id).length).toBeGreaterThan(0);
    }
    expect(filterGalaxyCatalog("")).toEqual(galaxyCatalog);
  });

  it("matches normalized model and brand terms regardless of order", () => {
    expect(filterGalaxyCatalog("  5090 NVIDIA  ").map(({ product }) => product.slug))
      .toEqual(["nvidia-rtx-5090"]);
    expect(filterGalaxyCatalog("rode podmic").map(({ product }) => product.slug))
      .toEqual(["rode-podmic-usb"]);
  });

  it("combines text and collection while preserving honest empty states", () => {
    expect(filterGalaxyCatalog("MINISFORUM", "local-ai").map(({ product }) => product.slug))
      .toEqual(["minisforum-ms-s1-max"]);
    expect(filterGalaxyCatalog("MINISFORUM", "creator")).toEqual([]);
    expect(filterGalaxyCatalog("no matching model")).toEqual([]);
    expect(filterGalaxyCatalog("quest 3", "portable")).toEqual([]);
    expect(filterGalaxyCatalog("steam deck", "immersive")).toEqual([]);
  });

  it.each([
    ["portable", "valve-steam-deck-oled", "https://www.steamdeck.com/nl/oled"],
    ["immersive", "meta-quest-3", "https://www.meta.com/nl/quest/quest-3/"],
  ] as const)("uses an official family-level source in %s", (collection, slug, href) => {
    const [{ product }] = filterGalaxyCatalog("", collection);
    expect(product.slug).toBe(slug);
    const offer = resolveShopOffer(product, [], {}, now);
    expect(offer).toMatchObject({ href, relationship: "official" });
    expect(getGalaxyOfferReadiness(offer, now).status).toBe("editorial");
  });
});

describe("Gaming Galaxy offer readiness", () => {
  it("keeps a current editorial source distinct from an affiliate link", () => {
    expect(getGalaxyOfferReadiness(manufacturerOffer, now).status).toBe("editorial");
    expect(getGalaxyOfferReadiness({ ...manufacturerOffer, relationship: "affiliate" }, now).status)
      .toBe("affiliate");
  });

  it.each(["2026-11-04", "2026-12-06", "invalid"])(
    "marks out-of-window evidence %s as review due",
    (verifiedAt) => {
      expect(getGalaxyOfferReadiness({ ...manufacturerOffer, verifiedAt }, now).status)
        .toBe("stale-editorial");
    },
  );

  it("uses the canonical resolver fallback after the source evidence goes stale", () => {
    const { product } = galaxyCatalog[0];
    const offer = resolveShopOffer({ ...product, verifiedOn: "2026-11-04" }, [], {}, now);
    expect(offer.href).toBe(product.sourceUrl);
    expect(getGalaxyOfferReadiness(offer, now).status).toBe("stale-editorial");
  });
});
