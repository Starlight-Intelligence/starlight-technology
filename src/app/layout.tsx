import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { IBM_Plex_Mono, Inter, Playfair_Display, Space_Grotesk, Syne } from "next/font/google";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import "./globals.css";

const syne = Syne({ subsets: ["latin"], variable: "--font-display", display: "swap" });
const grotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-body", display: "swap" });
const inter = Inter({ subsets: ["latin"], variable: "--font-infra-body", display: "swap" });
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-infra-serif", display: "swap" });
const mono = IBM_Plex_Mono({
  weight: ["400", "500", "600"],
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap"
});

const SITE_URL = "https://starlight.technology";

const siteJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: "Starlight Technology",
      url: SITE_URL,
      description:
        "Evidence-led comparisons, complete system builds and infrastructure operating architectures for AI-native creators, teams and operating companies."
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "Starlight Technology",
      description: "Buying intelligence and operating architecture for AI-native systems.",
      inLanguage: "en",
      publisher: { "@id": `${SITE_URL}/#organization` }
    }
  ]
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Starlight Technology — Buying intelligence for AI-native studios",
    template: "%s | Starlight Technology"
  },
  description:
    "Evidence-led comparisons, complete system builds and infrastructure operating architectures for AI-native creators, teams and operating companies.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: "Starlight Technology",
    title: "Build the right system, not the most expensive one.",
    description: "Buying intelligence and operating architecture for AI-native systems.",
    url: "/"
  },
  twitter: {
    card: "summary_large_image",
    title: "Starlight Technology",
    description: "Buying intelligence and operating architecture for AI-native systems."
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${syne.variable} ${grotesk.variable} ${inter.variable} ${playfair.variable} ${mono.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(siteJsonLd).replace(/</g, "\\u003c") }}
        />
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <SiteHeader />
        <main id="main" tabIndex={-1}>{children}</main>
        <SiteFooter />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
