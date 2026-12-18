import { ContactCard } from "@/components/subpage/ContactCard";
import { SOCIAL_IMAGE } from "@/lib/seo";
import { sitePath } from "@/lib/site-routes";
import type { Metadata } from "next";

const title = "Connect with Mohammad Moin — Digital Professional Card";
const description =
  "Connect with Mohammad Moin and save his professional details, portfolio, LinkedIn and GitHub from a digital professional card.";
const canonical = sitePath("contact");

export const metadata: Metadata = {
  title,
  description,
  authors: [{ name: "Mohammad Moin" }],
  alternates: { canonical },
  robots: { index: false, follow: true },
  openGraph: {
    type: "profile",
    title,
    description,
    url: canonical,
    siteName: "Mohammad Moin",
    images: [{ url: SOCIAL_IMAGE, width: 1200, height: 630, alt: "Mohammad Moin — Professional profile" }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [SOCIAL_IMAGE],
  },
};

export default function ContactPage() {
  return <ContactCard />;
}
