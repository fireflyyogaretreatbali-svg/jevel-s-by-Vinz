import type { MetadataRoute } from "next";
import { collections } from "@/lib/data";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://www.jevelbyvinza.com";
  const collectionRoutes = collections.map((c) => ({
    url: `${base}/collections/${c.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  return [
    { url: base, lastModified: new Date(), changeFrequency: "weekly", priority: 1 },
    ...collectionRoutes,
  ];
}
