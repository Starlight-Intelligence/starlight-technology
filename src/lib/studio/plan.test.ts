import { describe, expect, it } from "vitest";
import { initialStudio, studioPlan } from "./plan";
describe("studio placement", () => {
  it("includes the pair gap and the rear allowance exactly once", () => {
    expect(studioPlan(initialStudio)).toMatchObject({
      requiredWidthMm: 372,
      requiredDepthMm: 257,
      fits: true,
    });
  });
  it("accepts the exact boundary and detects a 1 mm conflict on either axis", () => {
    const exact = { ...initialStudio, widthMm: 372, depthMm: 257 };
    expect(studioPlan(exact).fits).toBe(true);
    expect(studioPlan({ ...exact, widthMm: 371 }).fits).toBe(false);
    expect(studioPlan({ ...exact, depthMm: 256 }).fits).toBe(false);
  });
  it("removes the inter-device gap for a single chassis", () => {
    expect(
      studioPlan({ ...initialStudio, configuration: "spark" }),
    ).toMatchObject({ requiredWidthMm: 150, requiredDepthMm: 210 });
  });
  it.each([0, NaN, Infinity, 1.1, 5001])(
    "rejects invalid desk width %s",
    (widthMm) => {
      expect(() => studioPlan({ ...initialStudio, widthMm })).toThrow();
    },
  );
});
