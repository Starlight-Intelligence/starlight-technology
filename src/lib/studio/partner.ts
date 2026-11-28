import { resolveShopOffer, type ApprovedAffiliateOffer } from "../shop-offers";

const record: ApprovedAffiliateOffer = {
  productSlug: "apify",
  merchant: "Apify",
  programme: "Apify Affiliate Program",
  region: "Online",
  envKey: "APIFY_ORGANIC_REFERRAL",
  allowedHosts: ["www.apify.com"],
  approvedAt: "2026-11-11T19:32:15Z",
  verifiedAt: "2026-11-28T23:00:00Z",
  validUntil: "2026-12-29T00:00:00Z",
};
// Public, partner-issued destination. Scope is this organic editorial page only.
// A successful HTTP check cannot renew programme approval.
const issuedUrl = "https://www.apify.com?fpr=vzmwk5";
export function researchOffer(
  query: Record<string, string | string[] | undefined>,
  now = new Date(),
) {
  const hasCampaign = Object.keys(query).some((k) =>
    /^(utm_|.*clid$|msclkid$|dclid$|ref$|campaign)/i.test(k),
  );
  return resolveShopOffer(
    {
      slug: record.productSlug,
      brand: "Apify",
      region: record.region,
      sourceUrl: "https://apify.com/",
      affiliateEnvKey: record.envKey,
      verifiedOn: "2026-11-28",
    },
    hasCampaign ? [] : [record],
    { [record.envKey]: issuedUrl },
    now,
  );
}
