import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { comparisons } from "@/lib/content";
import { getShopPhoto } from "@/lib/shop-photos";
import styles from "./pricing.module.css";
import { checkoutHref, offerPresentation, digitalProducts, saasTiers, serviceProducts } from "@/lib/products";

export const metadata: Metadata = {
  title: "Pricing",
  description: "SaaS membership, digital blueprints and fixed-scope infrastructure architecture for AI-native systems.",
  alternates: { canonical: "/pricing" },
  openGraph: {
    title: "Pricing · Starlight Technology",
    description: "Membership, decision products and fixed-scope infrastructure architecture for AI-native systems.",
    url: "/pricing"
  }
};

export default function PricingPage() {
  const example = comparisons.find((item) => item.slug === "rtx-5080-vs-5090-local-ai");
  const photo = getShopPhoto("nvidia-rtx-5090");
  return (
    <div className="shell pricing-page">
      <header className={styles.intro}>
        <div className={styles.copy}>
          <p className="eyebrow">Pricing</p>
          <h1>Buying support for your next build.</h1>
          <p>Start with a free system comparison. For a decision that needs a second pair of eyes, explore the briefs and memberships below.</p>
          <a href="#plans" className="button button-quiet">Compare plans</a>
        </div>
        {example && photo && (
          <figure className={styles.plate}>
            <div className={styles.image}>
              <Image src={photo.src} alt={photo.alt} width={photo.width} height={photo.height}
                sizes="(max-width: 760px) 90vw, 40vw" loading="eager" />
            </div>
            <figcaption>
              <p className="eyebrow">Free comparison · local AI</p>
              <Link className={styles.example} href={`/compare/${example.slug}`}>
                RTX 5080 or RTX 5090? <span aria-hidden="true">→</span>
              </Link>
              <p className={styles.credit}>
                Palit RTX 5090 photographed by <a href={photo.sourceUrl}>{photo.author}</a> · <a href={photo.licenseUrl}>{photo.license}</a>.
                {" "}{photo.changes}
              </p>
            </figcaption>
          </figure>
        )}
      </header>
      <div className="tier-grid" id="plans">
        {saasTiers.map((tier) => (
          <article className={`tier-card${tier.featured ? " is-featured" : ""}`} key={tier.id}>
            {tier.featured ? <span className="tier-badge">{offerPresentation(tier).status}</span> : null}
            <p className="eyebrow">{tier.billing === "free" ? "Free" : "Monthly"}</p>
            <h2>{tier.name}</h2>
            <p className="tier-price">{offerPresentation(tier).price}{tier.billing === "month" ? <small> / mo</small> : null}</p>
            <p>{tier.summary}</p>
            <ul>{tier.includes.map((i) => <li key={i}>{i}</li>)}</ul>
            <a className="button button-primary" href={checkoutHref(tier)}>{offerPresentation(tier).cta}</a>
          </article>
        ))}
      </div>
      <section className="sku-section">
        <h2>Digital products</h2>
        <div className="sku-grid">
          {digitalProducts.map((sku) => (
            <article className="sku-card" key={sku.id}>
              <div className="sku-meta"><span className="sku-chip digital">Digital</span><span className="sku-chip">One-time</span></div>
              <h3>{sku.name}</h3>
              <p className="tier-price">{offerPresentation(sku).price}</p>
              <p>{sku.summary}</p>
              <ul>{sku.includes.map((i) => <li key={i}>{i}</li>)}</ul>
              <a className="button button-primary" href={checkoutHref(sku)}>{offerPresentation(sku).cta}</a>
            </article>
          ))}
        </div>
      </section>
      <section className="sku-section">
        <h2>Infrastructure architecture</h2>
        <div className="sku-grid">
          {serviceProducts.map((sku) => (
            <article className="sku-card" key={sku.id}>
              <div className="sku-meta"><span className="sku-chip digital">B2B service</span><span className="sku-chip">Fixed scope</span></div>
              <h3>{sku.name}</h3>
              <p className="tier-price">{offerPresentation(sku).price}</p>
              <p>{sku.summary}</p>
              <ul>{sku.includes.map((i) => <li key={i}>{i}</li>)}</ul>
              <a className="button button-primary" href={checkoutHref(sku)}>{offerPresentation(sku).cta}</a>
              <Link className="button" href={sku.productPath}>Inspect system first</Link>
            </article>
          ))}
        </div>
      </section>
      <section className="method-callout" style={{ marginTop: "3rem" }}>
        <div>
          <p className="eyebrow">Fulfillment</p>
          <h2>What happens after an enquiry?</h2>
        </div>
        <p>A waitlist enquiry opens an email draft. For infrastructure projects, agree the scope, deliverables and acceptance criteria before commissioning work.</p>
        <Link className="button button-primary" href="/infrastructure">Inspect Infrastructure OS</Link>
      </section>
    </div>
  );
}
