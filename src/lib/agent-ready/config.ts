import type { SiteConfig } from './index'

/**
 * Site config for agent-ready. Fields marked _generated are seeds from
 * properties.graph.json and the live page. A human owns the summary and the
 * contact; a guessed inbox here becomes a false disclosure on every manifest.
 */
const config: SiteConfig = {
  "id": "starlight-technology",
  "name": "Starlight Technology",
  "canonical": "https://starlight.technology",
  "summary": "Evidence-led comparisons, complete system builds and infrastructure operating architectures for AI-native creators, teams and operating companies.",
  "summarySource": "measured:meta-description",
  "audience": "internal operators, sovereign-user open source, and downstream brand agents",
  "status": "live",
  "contact": null,
  "contactSource": "unpublished",
  "offers": [
    {
      "id": "starlight-technology-build-sheets",
      "name": "Build sheet packs",
      "state": "waitlist",
      "priceBand": "unpriced",
      "url": "/#waitlist",
      "note": "UNGATED - no PRODUCT-RELEASE-GATE run yet. Waitlist only; no checkout exists."
    }
  ],
  "pages": [],
  "surfaces": {},
  "_generated": {
    "at": "2026-12-09",
    "from": "properties.graph.json + logs/readiness/latest.json",
    "tier": "tier-3",
    "brand": "Starlight",
    "repo": "repos/starlight-technology",
    "readinessPct": 65,
    "readinessGrade": "C",
    "note": "summary, audience and contact are seeds. Replace contact with a real inbox before deploying; a config with an unmonitored address is a disclosure that fails."
  }
}

export default config
