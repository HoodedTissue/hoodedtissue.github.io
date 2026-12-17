import type { MetadataRoute } from "next";
import { getAllPostsMeta } from "@/lib/posts";
import { site } from "@/lib/site";

// Next turns this into out/sitemap.xml at build time, so search engines can
// find every page, including each blog post.
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/code", "/gallery", "/blog"].map((path) => ({
    url: `${site.url}${path}`,
  }));

  const posts = getAllPostsMeta().map((post) => ({
    url: `${site.url}/blog/${post.slug}`,
    lastModified: post.dateTime,
  }));

  return [...pages, ...posts];
}
