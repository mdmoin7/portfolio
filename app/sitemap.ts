import type { MetadataRoute } from "next";
import { getPublicSitePaths, sitePath } from "@/lib/site-routes";

export default function sitemap(): MetadataRoute.Sitemap {
  return getPublicSitePaths().map((path) => ({
    url: sitePath(path),
  }));
}
