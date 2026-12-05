import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { galaxyCatalog, getGalaxyOfferReadiness } from "@/lib/galaxy-catalog";
import { resolveShopOffer } from "@/lib/shop-offers";
import { getShopPhoto } from "@/lib/shop-photos";
import { GalaxyExplorer } from "./explorer";
import styles from "./galaxy.module.css";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Gaming Galaxy — Gaming, creation and streaming hardware",
  description: "Compare source-backed gaming, local AI and creator hardware. Build a shortlist around your workload and check the manufacturer before buying.",
  alternates: { canonical: "/gaming-galaxy" },
  openGraph: {
    title: "Gaming Galaxy — Play. Create. Stream.",
    description: "An evidence-led hardware showroom by Starlight Technology.",
    url: "/gaming-galaxy",
  },
};

export default function GamingGalaxyPage() {
  const now = new Date();
  const entries = galaxyCatalog.map(({ product }) => {
    const offer = resolveShopOffer(product, undefined, undefined, now);
    const photo = getShopPhoto(product.slug);
    return {
      slug: product.slug,
      offer,
      readiness: getGalaxyOfferReadiness(offer, now),
      photo: photo?.variantNote ? undefined : photo,
    };
  });

  const featured = entries.find(({ slug }) => slug === "nvidia-dgx-spark");
  const featuredPhoto = featured?.photo;
  const itemList = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Gaming Galaxy by Starlight Technology",
    itemListElement: galaxyCatalog.map(({ product }, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: `${product.brand} ${product.name}`,
      url: `https://starlight.technology/shop/${product.slug}`,
    })),
  };

  return (
    <div className={styles.galaxy}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemList).replace(/</g, "\\u003c") }}
      />
      <section className={`shell ${styles.hero}`} aria-labelledby="galaxy-heading">
        <div className={styles.heroCopy}>
          <p className={styles.kicker}>Starlight Technology / Gaming Galaxy</p>
          <h1 id="galaxy-heading">Play. Create.<br /><em>Stream.</em></h1>
          <p className={styles.intro}>
            Build around the work you do. Compare compact AI workstations, gaming
            hardware and the tools that make the whole desk work.
          </p>
          <div className={styles.actions}>
            <Link className={styles.primary} href="#galaxy-kit">Explore hardware</Link>
            <Link className={styles.secondary} href="/builds">Explore system builds</Link>
          </div>
        </div>
        {featuredPhoto && featured && (
          <figure className={styles.feature}>
            <div className={styles.featureMedia}>
              <Image
                src={featuredPhoto.src}
                width={featuredPhoto.width}
                height={featuredPhoto.height}
                alt={featuredPhoto.alt}
                preload
                sizes="(max-width: 760px) calc(100vw - 40px), (max-width: 1300px) 57vw, 710px"
              />
            </div>
            <figcaption className={styles.featureCaption}>
              <Link href={`/shop/${featured.slug}`}>NVIDIA DGX Spark</Link>
              <span>
                <a href={featuredPhoto.sourceUrl} title={featuredPhoto.title}>{featuredPhoto.author}</a>
                {" · "}<a href={featuredPhoto.licenseUrl} rel="license">{featuredPhoto.license}</a>
                {" · resized and cropped for display"}
              </span>
            </figcaption>
          </figure>
        )}
      </section>

      <GalaxyExplorer entries={entries} />

      <section className={`shell ${styles.journeys}`} aria-labelledby="galaxy-research-heading">
        <div>
          <p className={styles.kicker}>System planning</p>
          <h2 id="galaxy-research-heading">Know what to check before you buy.</h2>
        </div>
        <div className={styles.journeyLinks}>
          <Link href="/compare/rtx-5080-vs-5090-local-ai">Compare RTX 5080 and RTX 5090 for local AI</Link>
          <Link href="/guides">Read the buying guides</Link>
          <Link href="/workstation-lab">Open the workstation lab</Link>
        </div>
      </section>
      <footer className={`shell ${styles.disclosure}`}>
        <p>Product facts come from manufacturer records. Prices, stock, delivery and warranty are confirmed at the destination.</p>
        <Link href="/disclosure">How we earn</Link>
      </footer>
    </div>
  );
}
