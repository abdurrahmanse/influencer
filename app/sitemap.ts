import type { MetadataRoute } from "next";
import { posts } from "@/data/blog";
import { navLinks, site } from "@/data/site";
import { destinations } from "@/data/travel";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = navLinks.map((l) => ({ url: `${site.url}${l.href === "/" ? "" : l.href}` }));
  const journeys = destinations.map((d) => ({ url: `${site.url}/travel/${d.slug}` }));
  const stories = posts.map((p) => ({ url: `${site.url}/blog/${p.slug}`, lastModified: p.date }));
  return [...pages, ...journeys, ...stories];
}
