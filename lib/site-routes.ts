import { getAllEngineeringSlugs } from "@/lib/subpages/engineering";
import { SITE_URL } from "@/lib/seo";

/** Return the single preferred, slashless URL used by Vercel and canonicals. */
export function sitePath(path = ""): string {
  const baseUrl = SITE_URL.replace(/\/+$/, "");
  const normalizedPath = path.replace(/^\/+|\/+$/g, "");
  return normalizedPath ? `${baseUrl}/${normalizedPath}` : baseUrl;
}

export function getPublicSitePaths(): string[] {
  const staticPaths = ["", "about", "training", "consulting", "contact", "resume"];
  const engineeringPaths = getAllEngineeringSlugs().map(
    (slug) => `engineering/${slug}`,
  );

  return [...staticPaths, ...engineeringPaths];
}
