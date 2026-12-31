import type { MetadataRoute } from "next";
import { getPublicSiteData } from "@/lib/data";
import { getSiteUrl } from "@/lib/site-url";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = getSiteUrl();
  const entries: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 1,
    },
  ];

  const data = await getPublicSiteData();
  if (data.configured && data.services.length > 0) {
    for (const service of data.services) {
      entries.push({
        url: `${baseUrl}/services/${service.slug}`,
        lastModified: new Date(service.updated_at || Date.now()),
        changeFrequency: "weekly",
        priority: 0.8,
      });
    }
  }

  return entries;
}
