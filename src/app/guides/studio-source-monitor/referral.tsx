"use client";
import { track } from "@vercel/analytics";
export function ResearchReferral({ href }: { href: string }) {
  return (
    <a
      href={href}
      rel="sponsored nofollow"
      onClick={() =>
        track("studio_research_referral", {
          partner: "apify",
          guide: "studio-source-monitor",
        })
      }
    >
      Explore Apify
    </a>
  );
}
