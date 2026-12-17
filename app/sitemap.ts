import type { MetadataRoute } from "next";
import { posts } from "@/modules/blog/data";
import { destinations } from "@/modules/travel/data";
import { navLinks, site } from "@/shared/config/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = navLinks.map((l) => ({ url: `${site.url}${l.href === "/" ? "" : l.href}` }));
  const journeys = destinations.map((d) => ({ url: `${site.url}/travel/${d.slug}` }));
  const stories = posts.map((p) => ({ url: `${site.url}/blog/${p.slug}`, lastModified: p.date }));
  return [...pages, ...journeys, ...stories];
}
