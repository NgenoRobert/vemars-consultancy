import plans from "./store/plans.json";
import { slugFor } from "./store/slugs";
import type { MetadataRoute } from "next";
import { origin, pages } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return [...Object.keys(pages),"/store/feasibility",...plans.map(p=>"/store/"+slugFor(p.id))].map(path => ({ url: origin + path }));
}
