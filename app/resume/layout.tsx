import type { Metadata } from "next";
import { sitePath } from "@/lib/site-routes";
import { SOCIAL_IMAGE } from "@/lib/seo";

const title =
  "Resume — Mohammad Moin | Software Engineer & Corporate Technology Trainer";
const description =
  "Professional resume of Mohammad Moin: 14+ years in full-stack engineering, enterprise application architecture and corporate technology training, with experience across React, Angular, Node.js, TypeScript, Azure and AI systems.";
const canonical = sitePath("resume");

export const metadata: Metadata = {
  title,
  description,
  authors: [{ name: "Mohammad Moin" }],
  alternates: { canonical },
  robots: { index: true, follow: true, "max-image-preview": "large" },
  openGraph: {
    type: "profile",
    title,
    description,
    url: canonical,
    siteName: "Mohammad Moin",
    images: [{ url: SOCIAL_IMAGE, width: 1200, height: 630, alt: "Mohammad Moin — Resume" }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [SOCIAL_IMAGE],
  },
};

export default function ResumeLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
