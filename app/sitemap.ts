import type { MetadataRoute } from "next";
import { serviceCategories, siteUrl } from "@/lib/site-data";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/uslugi",
    "/proces",
    "/pakiety",
    "/portfolio",
    "/kontakt",
    "/zbuduj-strone",
    ...serviceCategories.map((service) => `/uslugi/${service.slug}`)
  ];

  return routes.map((route) => ({
    url: `${siteUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.8
  }));
}
