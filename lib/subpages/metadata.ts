import type { Metadata } from "next";
import { SOCIAL_IMAGE } from "@/lib/seo";
import { sitePath } from "@/lib/site-routes";
import type { SubpageContent } from "./types";

export function buildSubpageMetadata(page: SubpageContent): Metadata {
  const url = sitePath(page.path);

  return {
    title: page.metadata.title,
    description: page.metadata.description,
    authors: [{ name: "Mohammad Moin" }],
    alternates: { canonical: url },
    openGraph: {
      type: page.metadata.ogType ?? "website",
      title: page.metadata.title,
      description: page.metadata.description,
      url,
      siteName: "Mohammad Moin",
      images: [{ url: SOCIAL_IMAGE, width: 1200, height: 630, alt: "Mohammad Moin — Software Engineering Consultant & Corporate Technology Trainer" }],
    },
    twitter: {
      card: "summary_large_image",
      title: page.metadata.title,
      description: page.metadata.description,
      images: [SOCIAL_IMAGE],
    },
  };
}
