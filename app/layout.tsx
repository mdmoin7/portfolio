import type { Metadata, Viewport } from "next";
import { Nunito, Playfair_Display } from "next/font/google";
import { GeistMono } from "geist/font/mono";
import { getJsonLd, siteMetadata, SITE_URL, SOCIAL_IMAGE } from "@/lib/seo";
import { SmoothScrollProvider } from "@/components/providers/SmoothScroll";
import "./globals.css";
import "./reimagine-fixes.css";
import "./reimagine-performance.css";
import "./mo-os.css";

const nunito = Nunito({ subsets: ["latin"], variable: "--font-nunito", display: "swap" });
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair", display: "swap" });

export const viewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover" };

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: siteMetadata.title,
  description: siteMetadata.description,
  keywords: siteMetadata.keywords,
  authors: [{ name: "Mohammad Moin" }],
  robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  alternates: { canonical: SITE_URL },
  openGraph: {
    type: "website",
    title: siteMetadata.title,
    description: siteMetadata.description,
    url: SITE_URL,
    siteName: "Mohammad Moin",
    locale: "en_IN",
    images: [{ url: SOCIAL_IMAGE, width: 1200, height: 630, alt: "Mohammad Moin — Software Engineering Consultant & Corporate Technology Trainer" }],
  },
  twitter: {
    card: "summary_large_image",
    title: siteMetadata.title,
    description: siteMetadata.description,
    images: [SOCIAL_IMAGE],
  },
  icons: { icon: "/favicon.svg" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const jsonLd = getJsonLd();
  return (
    <html lang="en" className={`${playfair.variable} ${nunito.variable} ${GeistMono.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}
