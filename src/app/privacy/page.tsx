import type { Metadata } from "next";
export const metadata: Metadata = { title: "Privacy", description: "Starlight Technology launch privacy posture.", alternates: { canonical: "/privacy" },
  openGraph: { title: "Privacy", description: "Starlight Technology launch privacy posture.", url: "/privacy" }
};
export default function PrivacyPage() {
  return (
    <article className="article shell">
      <header className="article-header">
        <p className="eyebrow">Privacy</p>
        <h1>Privacy and website measurement</h1>
        <p className="article-summary">Frank Riemer, proprietor of Starlight Intelligence, a Dutch eenmanszaak in Amsterdam, operates this site and is responsible for the personal data this notice covers. <a href="https://www.frankx.ai/legal/imprint">Business registration and contact details</a>.</p>
      </header>
      <section className="article-section">
        <h2>Hosting and measurement</h2>
        {process.env.STARLIGHT_ON_CLOUDFLARE ? (
          <p>Cloudflare handles technical requests needed to deliver and protect the site. We use Cloudflare Web Analytics to understand aggregate use and measure page performance. It sets no cookies. See Cloudflare&apos;s <a href="https://www.cloudflare.com/web-analytics/">Web Analytics page</a>.</p>
        ) : (
          <p>Vercel handles technical requests needed to deliver and protect the site. We use Vercel Web Analytics to understand aggregate use and Speed Insights to measure page performance. These services process visit and performance information to help us operate and improve the site. See Vercel&apos;s <a href="https://vercel.com/docs/analytics/privacy-policy">Web Analytics privacy documentation</a> and <a href="https://vercel.com/docs/speed-insights/privacy-policy">Speed Insights privacy documentation</a>.</p>
        )}
      </section>
      <section className="article-section">
        <h2>Support and privacy requests</h2>
        <p>When you email us, we process the information you send to respond and retain the correspondence as needed for follow-up. <a href="mailto:frank@frankx.ai?subject=Starlight%20Technology%20support">Email customer support</a> for site or product questions.</p>
        <p>For a privacy request, <a href="mailto:frank@frankx.ai?subject=Starlight%20Technology%20privacy%20request">email Frank Riemer</a>. You can request access, correction, erasure, restriction or portability where applicable, object to processing or withdraw consent. You may lodge a complaint with the <a href="https://www.autoriteitpersoonsgegevens.nl/">Dutch Data Protection Authority</a>.</p>
      </section>
    </article>
  );
}
