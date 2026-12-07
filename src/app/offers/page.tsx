import type { Metadata } from "next";
import Link from "next/link";
import { checkoutHref, offerPresentation, digitalProducts, saasTiers } from "@/lib/products";

export const metadata: Metadata = {
  title: "Offers",
  description: "SaaS membership and digital products for Starlight Technology.", alternates: { canonical: "/offers" },
  openGraph: { title: "Offers", description: "SaaS membership and digital products for Starlight Technology.", url: "/offers" }
};

export default function OffersPage() {
  const paid = [...saasTiers.filter((t) => t.billing !== "free"), ...digitalProducts];
  return (
    <div className="shell page-header offers-page">
      <p className="eyebrow">Catalog</p>
      <h1>Studio memberships and decision briefs</h1>
      <p className="lede">Compare scope and availability on the <Link href="/pricing">pricing page</Link>.</p>
      <div className="offers-grid">
        {paid.map((p) => (
          <article className="offer-card" key={p.id}>
            <h2>{p.name}</h2>
            <p className="offer-price">{offerPresentation(p).price}{p.billing === "month" ? " / mo" : ""}</p>
            <p>{p.summary}</p>
            <a className="button button-primary" href={checkoutHref(p)}>{offerPresentation(p).cta}</a>
          </article>
        ))}
      </div>
    </div>
  );
}
