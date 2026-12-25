import type { MetadataRoute } from "next";
import { origin, pages } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return Object.keys(pages).map(path => ({ url: origin + path }));
}
