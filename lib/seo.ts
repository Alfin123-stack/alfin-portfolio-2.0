import type { Metadata } from "next";
import { site, siteUrl } from "@/content/site";

/** Trim to ≤ max chars on a word boundary (for meta descriptions). */
export function clip(text: string, max = 158) {
  const t = text.replace(/\s+/g, " ").trim();
  if (t.length <= max) return t;
  return t.slice(0, max - 1).replace(/\s+\S*$/, "") + "…";
}

export const abs = (path = "/") => `${siteUrl}${path === "/" ? "" : path}`;

/**
 * Per-page metadata. Next.js merges `openGraph` / `twitter` SHALLOWLY, so each page must
 * restate them — otherwise child pages inherit the home page's title and description.
 */
export function pageMeta({
  title,
  description,
  path,
  type = "website",
  absoluteTitle = false,
  image = true,
}: {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article" | "profile";
  absoluteTitle?: boolean;
  /** Attach the site-wide share image. Turn off when the route has its own opengraph-image file. */
  image?: boolean;
}): Metadata {
  const images = image
    ? [{ url: "/opengraph-image", width: 1200, height: 630, alt: `${site.name} — ${site.role}` }]
    : undefined;
  const fullTitle = absoluteTitle ? title : `${title} | ${site.shortName}`;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type,
      url: path,
      title: fullTitle,
      description,
      siteName: site.name,
      locale: site.locale,
      ...(images ? { images } : {}),
    },
    twitter: { card: "summary_large_image", title: fullTitle, description, ...(images ? { images } : {}) },
  };
}
