import type { Metadata } from "next";
import { company } from "@/content/company";
import { allowIndexing } from "./site-config";

/**
 * Per-page metadata helper: unique title and description, canonical URL,
 * Open Graph and Twitter cards. `noindex` forces exclusion (drafts, utility pages).
 */
export function pageMetadata({
  title,
  description,
  path,
  noindex = false,
  type = "website",
  publishedTime,
}: {
  title: string;
  description: string;
  path: string;
  noindex?: boolean;
  type?: "website" | "article";
  publishedTime?: string;
}): Metadata {
  const index = allowIndexing && !noindex;
  return {
    title,
    description,
    alternates: { canonical: path },
    robots: index
      ? { index: true, follow: true }
      : { index: false, follow: false, googleBot: { index: false, follow: false } },
    openGraph: {
      title: `${title} | ${company.name}`,
      description,
      url: path,
      siteName: company.name,
      locale: "en_GB",
      type,
      ...(publishedTime ? { publishedTime } : {}),
    },
    twitter: { card: "summary_large_image", title: `${title} | ${company.name}`, description },
  };
}
