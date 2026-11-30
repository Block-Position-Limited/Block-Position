import type { MetadataRoute } from "next";
import {
  getArticleCategories,
  getArticles,
  getCapabilities,
  getProductCategories,
  getProducts,
  getSectors,
} from "@/content";
import { absoluteUrl, allowIndexing } from "@/lib/site-config";

/**
 * XML sitemap. Lists published, indexable content only. Drafts and utility
 * pages are excluded. Outside indexable production the sitemap is empty.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  if (!allowIndexing) return [];
  const now = new Date();
  const entry = (path: string, priority = 0.7): MetadataRoute.Sitemap[number] => ({
    url: absoluteUrl(path),
    lastModified: now,
    changeFrequency: "monthly",
    priority,
  });
  return [
    entry("/", 1),
    entry("/about-us", 0.8),
    entry("/capabilities", 0.9),
    ...getCapabilities().map((c) => entry(`/capabilities/${c.slug}`, 0.8)),
    entry("/products-and-systems", 0.8),
    ...getProductCategories().map((c) => entry(`/products-and-systems/${c.slug}`)),
    ...getProducts().filter((p) => p.published).map((p) => entry(`/products-and-systems/${p.categorySlug}/${p.slug}`, 0.6)),
    entry("/sectors", 0.8),
    ...getSectors().map((s) => entry(`/sectors/${s.slug}`)),
    entry("/partnerships", 0.7),
    entry("/insights", 0.6),
    ...getArticleCategories().map((c) => entry(`/insights/category/${c.slug}`, 0.4)),
    ...getArticles().filter((a) => a.published).map((a) => ({ ...entry(`/insights/${a.slug}`, 0.6), lastModified: new Date(a.date) })),
    entry("/corporate-responsibility", 0.6),
    entry("/contact", 0.7),
    entry("/privacy-policy", 0.2),
    entry("/website-terms", 0.2),
  ];
}
