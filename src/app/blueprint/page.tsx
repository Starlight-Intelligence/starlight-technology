import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { shopPhotos } from "@/lib/shop-photos";
import { BriefEditor } from "./brief-editor";
import styles from "./blueprint.module.css";

const title = "Creator System Blueprint";
const description = "Prepare a private workstation brief for a human review of your workload, existing equipment, budget and upgrade path.";
const photo = shopPhotos["apple-mac-studio"];

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/blueprint" },
  openGraph: { title, description, url: "/blueprint" },
  twitter: { card: "summary", title, description },
};

export default function BlueprintPage() {
  const schema = {
    "@context": "https://schema.org", "@type": "WebPage",
    name: title, description, url: "https://starlight.technology/blueprint",
    isPartOf: { "@type": "WebSite", name: "Starlight Technology", url: "https://starlight.technology/" },
  };

  return (
    <article className={styles.page}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <header className={styles.lead}>
        <div className={styles.opening}>
          <p className={styles.label}>{title}</p>
          <h1>Which part of your studio needs to change?</h1>
          <p className={styles.intro}>Start with the session that slows you down. A model that spills out of memory, a mix that crackles, or a timeline that drops frames calls for a different purchase.</p>
          <a className={styles.primary} href="#project-brief">Build my brief <span aria-hidden="true">↓</span></a>
        </div>
        <figure className={styles.specimen}>
          <Image src={photo.src} width={photo.width} height={photo.height} alt={photo.alt} sizes="(max-width: 760px) 94vw, 40vw" preload />
          <figcaption><strong>Mac Studio, 2022</strong><span>The enclosure tells you very little. Memory, storage and the session you run determine whether a replacement earns its place.</span>
            <small><a href={photo.sourceUrl}>{photo.author} / Wikimedia Commons</a> · <a href={photo.licenseUrl}>{photo.license}</a> · Resized and re-encoded.</small>
          </figcaption>
        </figure>
      </header>

      <section className={styles.workbench} id="project-brief" aria-labelledby="brief-heading">
        <div className={styles.aside}>
          <p className={styles.label}>Workstation intake</p>
          <h2 id="brief-heading">Put one real session on the bench.</h2>
          <p>Describe the work, the kit you already own and the limit you hit. Take the brief with you or email Starlight to ask about a human review.</p>
          <p className={styles.note}>The draft stays in this browser tab. Email opens only when you choose it. Keep personal details and client files out of the brief.</p>
        </div>
        <BriefEditor />
      </section>

      <section className={styles.review} aria-labelledby="review-heading">
        <div><p className={styles.label}>Human review</p><h2 id="review-heading">What the Blueprint covers</h2><p className={styles.availability}><Link href="/checkout/creator-blueprint">Check review availability</Link></p></div>
        <dl>
          <div><dt>Keep or replace</dt><dd>A workload map showing which constraint to test first and which equipment can stay in service.</dd></div>
          <div><dt>Count the whole system</dt><dd>Component categories, compatibility checks, regional sources and costs to verify, including storage and recovery.</dd></div>
          <div><dt>Sequence the purchase</dt><dd>A base configuration, an alternative, and the evidence that would justify the next upgrade.</dd></div>
        </dl>
        <p className={styles.links}>Working through the numbers yourself? <Link href="/guides/complete-system-cost">Read the complete-system cost guide</Link> or <Link href="/builds">inspect the reference builds</Link>.</p>
      </section>
    </article>
  );
}
