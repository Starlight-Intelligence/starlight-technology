import { describe, expect, it, vi, afterEach } from "vitest";
import { getProduct, checkoutHref, offerPresentation, ProductSku } from "./products";

describe("getProduct", () => {
  it("should return a product for a valid id", () => {
    const product = getProduct("tech-free");
    expect(product).toBeDefined();
    expect(product?.id).toBe("tech-free");

    const product2 = getProduct("tech-studio");
    expect(product2).toBeDefined();
    expect(product2?.id).toBe("tech-studio");
  });

  it("should return undefined for a non-existent id", () => {
    const product = getProduct("non-existent-id");
    expect(product).toBeUndefined();
  });

  it("should handle empty inputs and boundaries", () => {
    expect(getProduct("")).toBeUndefined();
    // @ts-expect-error testing null input
    expect(getProduct(null)).toBeUndefined();
    // @ts-expect-error testing undefined input
    expect(getProduct(undefined)).toBeUndefined();
  });
});

describe("checkoutHref", () => {
  const originalEnv = process.env;

  afterEach(() => {
    process.env = { ...originalEnv };
    vi.restoreAllMocks();
  });

  it("should return productPath if billing is free", () => {
    const sku: ProductSku = {
      id: "free-sku",
      name: "Free Sku",
      kind: "saas",
      billing: "free",
      priceLabel: "0",
      summary: "summary",
      includes: [],
      cta: "cta",
      productPath: "/free-path"
    };

    expect(checkoutHref(sku)).toBe("/free-path");
  });

  it("should use checkoutEnvKey only after the release gate passes", () => {
    process.env.NEXT_PUBLIC_POLAR_TECH_STUDIO_URL = "https://example.com/checkout";

    const sku: ProductSku = {
      id: "tech-studio",
      name: "Tech Studio",
      kind: "saas",
      billing: "month",
      priceLabel: "29",
      summary: "summary",
      includes: [],
      cta: "cta",
      checkoutEnvKey: "NEXT_PUBLIC_POLAR_TECH_STUDIO_URL",
      checkoutAllowedHosts: ["example.com"],
      gatePassed: true,
      productPath: "/app"
    };

    expect(checkoutHref(sku)).toBe("https://example.com/checkout");
  });

  it("should ignore a configured payment URL while the release gate is closed", () => {
    process.env.NEXT_PUBLIC_POLAR_TECH_STUDIO_URL = "https://example.com/checkout";

    const sku: ProductSku = {
      id: "tech-studio",
      name: "Tech Studio",
      kind: "saas",
      billing: "month",
      priceLabel: "29",
      summary: "summary",
      includes: [],
      cta: "cta",
      checkoutEnvKey: "NEXT_PUBLIC_POLAR_TECH_STUDIO_URL",
      checkoutAllowedHosts: ["example.com"],
      gatePassed: false,
      productPath: "/app"
    };

    expect(checkoutHref(sku)).toBe(`/checkout/${sku.id}`);
  });

  it("should fallback to default path if checkoutEnvKey url does not start with http", () => {
    process.env.NEXT_PUBLIC_POLAR_TECH_STUDIO_URL = "invalid-url";

    const sku: ProductSku = {
      id: "tech-studio",
      name: "Tech Studio",
      kind: "saas",
      billing: "month",
      priceLabel: "29",
      summary: "summary",
      includes: [],
      cta: "cta",
      checkoutEnvKey: "NEXT_PUBLIC_POLAR_TECH_STUDIO_URL",
      checkoutAllowedHosts: ["example.com"],
      gatePassed: true,
      productPath: "/app"
    };

    expect(checkoutHref(sku)).toBe(`/checkout/${sku.id}`);
  });

  it("should fallback to default path if checkoutEnvKey is missing from process.env", () => {
    delete process.env.NEXT_PUBLIC_POLAR_TECH_STUDIO_URL;

    const sku: ProductSku = {
      id: "tech-studio",
      name: "Tech Studio",
      kind: "saas",
      billing: "month",
      priceLabel: "29",
      summary: "summary",
      includes: [],
      cta: "cta",
      checkoutEnvKey: "NEXT_PUBLIC_POLAR_TECH_STUDIO_URL",
      checkoutAllowedHosts: ["example.com"],
      gatePassed: true,
      productPath: "/app"
    };

    expect(checkoutHref(sku)).toBe(`/checkout/${sku.id}`);
  });

  it("should fallback to default path if product has no checkoutEnvKey", () => {
    const sku: ProductSku = {
      id: "no-env-key",
      name: "No Env Key",
      kind: "saas",
      billing: "month",
      priceLabel: "10",
      summary: "summary",
      includes: [],
      cta: "cta",
      checkoutAllowedHosts: ["example.com"],
      gatePassed: true,
      productPath: "/path"
    };

    expect(checkoutHref(sku)).toBe(`/checkout/${sku.id}`);
  });

  it.each([
    "http://example.com/checkout",
    "https:example.com/checkout",
    "https:payments.example/checkout",
    "https://example.com.evil.test/checkout",
    "https://user:pass@example.com/checkout",
    "https://example.com:8443/checkout",
    " https://example.com/checkout",
    "not-a-url",
  ])("should reject an unsafe or unapproved configured payment URL %s", (href) => {
    process.env.NEXT_PUBLIC_POLAR_TECH_STUDIO_URL = href;
    const sku: ProductSku = {
      id: "tech-studio",
      name: "Tech Studio",
      kind: "saas",
      billing: "month",
      priceLabel: "29",
      summary: "summary",
      includes: [],
      cta: "cta",
      checkoutEnvKey: "NEXT_PUBLIC_POLAR_TECH_STUDIO_URL",
      checkoutAllowedHosts: ["example.com"],
      gatePassed: true,
      productPath: "/app",
    };

    expect(checkoutHref(sku)).toBe(`/checkout/${sku.id}`);
  });

  it("returns the normalized approved URL instead of raw environment text", () => {
    process.env.NEXT_PUBLIC_POLAR_TECH_STUDIO_URL = "https://example.com/<checkout>";
    const sku: ProductSku = {
      id: "tech-studio",
      name: "Tech Studio",
      kind: "saas",
      billing: "month",
      priceLabel: "29",
      summary: "summary",
      includes: [],
      cta: "cta",
      checkoutEnvKey: "NEXT_PUBLIC_POLAR_TECH_STUDIO_URL",
      checkoutAllowedHosts: ["example.com"],
      gatePassed: true,
      productPath: "/app",
    };

    expect(checkoutHref(sku)).toBe("https://example.com/%3Ccheckout%3E");
  });

  it("should reject a payment URL when no reviewed host allowlist exists", () => {
    process.env.NEXT_PUBLIC_POLAR_TECH_STUDIO_URL = "https://example.com/checkout";
    const sku: ProductSku = {
      id: "tech-studio",
      name: "Tech Studio",
      kind: "saas",
      billing: "month",
      priceLabel: "29",
      summary: "summary",
      includes: [],
      cta: "cta",
      checkoutEnvKey: "NEXT_PUBLIC_POLAR_TECH_STUDIO_URL",
      gatePassed: true,
      productPath: "/app",
    };

    expect(checkoutHref(sku)).toBe(`/checkout/${sku.id}`);
  });
});

describe("offerPresentation", () => {
  it("keeps the free library actionable and labels unreleased prices", () => {
    const free = getProduct("tech-free")!;
    const paid = getProduct("tech-studio")!;
    expect(offerPresentation(free)).toEqual({ cta: free.cta, price: free.priceLabel, status: "Available" });
    expect(offerPresentation(paid)).toEqual({ cta: "View waitlist details", price: "Proposed €29", status: "Planned" });
  });

  it("shows the purchase action only with a passed gate and a payment destination", () => {
    const sku = { ...getProduct("tech-studio")!, gatePassed: true, checkoutAllowedHosts: ["example.com"] };
    vi.stubEnv(sku.checkoutEnvKey!, "https://example.com/checkout");
    try {
      expect(offerPresentation(sku)).toEqual({ cta: sku.cta, price: sku.priceLabel, status: "Available" });
    } finally {
      vi.unstubAllEnvs();
    }
  });
});
