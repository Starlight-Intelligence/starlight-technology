import type { Metadata } from "next";
import Link from "next/link";
import { researchOffer } from "@/lib/studio/partner";
import { ResearchReferral } from "./referral";
import css from "../../studio-architect/studio.module.css";
export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "Keep a studio equipment list current",
  description:
    "Compare a direct source check with a managed Apify crawl. Follow one measured equipment decision from the manufacturer specification to a repeatable review.",
  alternates: { canonical: "/guides/studio-source-monitor" },
};
export default async function ResearchGuide({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const offer = researchOffer(await searchParams);
  return (
    <article className={`shell ${css.guide}`}>
      <header className={css.header}>
        <p className="eyebrow">Buying field guide</p>
        <h1>Keep a studio equipment list current.</h1>
        <p>
          Two computers, one shelf. Apple publishes a 197 mm width for Mac
          Studio. NVIDIA publishes 150 mm for DGX Spark. With 25 mm between
          them, the pair needs 372 mm before you consider rear clearance.
        </p>
      </header>
      <p>
        <a href="https://www.apple.com/mac-studio/specs/">
          Apple specifications
        </a>{" "}
        ·{" "}
        <a href="https://docs.nvidia.com/dgx/dgx-spark/hardware.html">
          NVIDIA hardware guide
        </a>{" "}
        · Checked 29 November 2026.
      </p>
      <p>
        <Link href="/studio-architect">
          Test those dimensions on your desk and download the plan →
        </Link>
      </p>
      <h2>Start with the change you can act on</h2>
      <p>
        For two machines, a manufacturer specification and a dated review are
        enough. Record the exact model, unit and source beside each measurement.
        Recheck when a new chassis appears. A change in the page title alone
        tells you nothing about the width.
      </p>
      <h2>Direct check or managed crawl?</h2>
      <p>
        <strong>Use a direct check</strong> for a small set of pages you
        control. Our check reads the mobile creator kit, confirms its canonical
        URL and records a digest of its page heading. You can reproduce it with
        the source linked below. A digest change sends an editor back to the
        page. Product dimensions and prices require their own review.
      </p>
      <p>
        <strong>Consider a managed crawl</strong> when you have permission for a
        larger source list and need scheduling, datasets and run-completion
        events. For a one-page pilot, supply your own URL, set the page limit to
        one, disable link traversal and respect robots rules. Measure cost per
        usable change before extending the list.
      </p>
      <p>
        We inspected the input schema of Apify’s Website Content Crawler. The
        connected account’s plan declined a public Actor run. The successful
        direct check and the managed option therefore have different evidence.
      </p>
      <p>
        <a href="https://apify.com/apify/website-content-crawler">
          Actor and input options
        </a>{" "}
        ·{" "}
        <a href="https://docs.apify.com/platform/integrations/webhooks">
          Run-completion webhooks
        </a>{" "}
        ·{" "}
        <a href="https://github.com/Starlight-Intelligence/starlight-technology/blob/main/scripts/studio/check-source.mjs">
          Direct check source
        </a>
      </p>
      <aside>
        {offer.relationship === "affiliate" ? (
          <>
            We earn a commission when an eligible reader subscribes through this
            link. <ResearchReferral href={offer.href} />.
          </>
        ) : (
          <a href={offer.href}>Explore Apify</a>
        )}
      </aside>
    </article>
  );
}
