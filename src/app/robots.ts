import type { MetadataRoute } from "next";
import { absoluteUrl, allowIndexing } from "@/lib/site-config";

export default function robots(): MetadataRoute.Robots {
  if (!allowIndexing) {
    // Staging, previews and pre-launch production: block all crawlers.
    return { rules: [{ userAgent: "*", disallow: "/" }] };
  }
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/api/", "/brand-guidelines"] }],
    sitemap: absoluteUrl("/sitemap.xml"),
    host: absoluteUrl("/"),
  };
}
