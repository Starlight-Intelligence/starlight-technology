import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Order help", robots: { index: false, follow: false } };

export default function SuccessPage() {
  return (
    <div className="shell success-page">
      <h1>Check your order</h1>
      <p className="lede">Your payment provider’s receipt contains your order reference and payment status. For help with a charge or delivery, email us with that reference.</p>
      <div className="hero-actions">
        <a className="button button-primary" href="mailto:hello@frankx.ai?subject=Starlight%20Technology%20order">Email order support</a>
        <Link className="button button-secondary" href="/builds">Browse the build library</Link>
      </div>
    </div>
  );
}
