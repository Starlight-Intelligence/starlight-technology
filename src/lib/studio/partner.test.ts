import { expect, it } from "vitest";
import { researchOffer } from "./partner";
it("uses the issued referral only on the untagged editorial route with fresh approval", () => {
  const now = new Date("2026-11-29T00:00:00Z");
  expect(researchOffer({}, now)).toMatchObject({
    href: "https://www.apify.com?fpr=vzmwk5",
    relationship: "affiliate",
  });
  for (const query of [
    { utm_medium: "cpc" },
    { gclid: "x" },
    { msclkid: "x", utm_source: "bing" },
  ])
    expect(researchOffer(query, now).relationship).toBe("official");
  expect(researchOffer({}, new Date("2027-01-01")).relationship).toBe(
    "official",
  );
});
