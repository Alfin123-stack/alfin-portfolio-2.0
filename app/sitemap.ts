import type { MetadataRoute } from "next";
import { projects } from "@/content/projects";
import { site, siteUrl } from "@/content/site";

// Google ignores <priority>/<changefreq>; an honest <lastmod> is what it uses.
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date(site.updated);
  return [
    { url: siteUrl, lastModified },
    { url: `${siteUrl}/projects`, lastModified },
    ...projects.map((p) => ({ url: `${siteUrl}/projects/${p.slug}`, lastModified })),
  ];
}
