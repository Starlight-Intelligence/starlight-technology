import { describe, expect, it } from "vitest";
import { createGalaxyTools } from "./galaxy-webmcp";
import { getShopProduct } from "./shop";
import { getShopPhoto } from "./shop-photos";
import { registerWebTools, type WebTool } from "./webmcp.mjs";

describe("Gaming Galaxy browser tools", () => {
  const [search, evidence] = createGalaxyTools();

  it("searches the published catalog with a bounded result set", () => {
    expect(search.execute({ query: "5090 NVIDIA", collection: "compute" })).toMatchObject({
      products: [{ slug: "nvidia-rtx-5090", path: "/shop/nvidia-rtx-5090" }],
      hasMore: false,
    });
    expect(search.execute({ collection: "portable" })).toMatchObject({
      products: [{ slug: "valve-steam-deck-oled" }],
      hasMore: false,
    });
    expect(search.execute({ limit: 1 })).toMatchObject({
      products: [{ slug: "nvidia-rtx-5090" }],
      hasMore: true,
    });
    const defaultPage = search.execute({}) as { products: unknown[] };
    expect(defaultPage.products).toHaveLength(4);
  });

  it("returns the exact manufacturer record and photograph variant evidence", () => {
    const slug = "samsung-990-pro-2tb";
    const product = getShopProduct(slug)!;
    const photo = getShopPhoto(slug)!;
    const result = evidence.execute({ slug });
    expect(result).toMatchObject({
      found: true,
      slug,
      source: { type: "manufacturer", url: product.sourceUrl, verifiedOn: product.verifiedOn, region: product.region },
      editorial: { checks: product.checks },
      photograph: { license: photo.license, licenseUrl: photo.licenseUrl, variantNote: photo.variantNote, sourceUrl: photo.sourceUrl },
    });
    expect(result).not.toHaveProperty("affiliateEnvKey");
    expect(result).not.toHaveProperty("price");
    expect(evidence.execute({ slug: "rode-podmic-usb" })).toMatchObject({ found: true, photograph: null });
  });

  it("reports an unknown exact product without substituting a similar entry", () => {
    expect(evidence.execute({ slug: "samsung-990-pro" })).toEqual({ found: false, slug: "samsung-990-pro" });
  });

  it("rejects malformed or oversized arguments", () => {
    for (const invalid of [null, [], new Date(), { query: 42 }, { query: "x".repeat(121) },
      { collection: "all" }, { limit: 0 }, { limit: 7 }, { limit: 1.5 }, { checkout: true }]) {
      expect(() => search.execute(invalid)).toThrow();
    }
    for (const invalid of [null, [], {}, { slug: "" }, { slug: "x".repeat(97) }, { slug: "../nvidia" },
      { slug: "nvidia-dgx-spark", purchase: true }]) {
      expect(() => evidence.execute(invalid)).toThrow();
    }
  });

  it("registers only read-only tools through the existing adapter", async () => {
    const registered: WebTool[] = [];
    const registration = registerWebTools({ registerTool(tool) { registered.push(tool); } }, createGalaxyTools());
    expect(await registration.ready).toBe(true);
    expect(registered.map(({ name, annotations }) => [name, annotations?.readOnlyHint])).toEqual([
      ["starlight_galaxy_search_products", true],
      ["starlight_galaxy_read_product_evidence", true],
    ]);
    expect(await registered[1].execute({ slug: "nvidia-dgx-spark" })).toMatchObject({ found: true });
    registration.stop();
  });
});
