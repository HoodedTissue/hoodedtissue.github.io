import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

// out/robots.txt: lets every crawler in and points it at the sitemap.
export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${site.url}/sitemap.xml`,
  };
}
