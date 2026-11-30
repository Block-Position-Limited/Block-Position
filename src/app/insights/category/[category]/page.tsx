import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { InsightsIndex } from "@/components/sections/insights-index";
import { getArticleCategories, getArticleCategory } from "@/content";
import { pageMetadata } from "@/lib/metadata";

export const dynamicParams = false;
export const generateStaticParams = () => getArticleCategories().map((c) => ({ category: c.slug }));

export async function generateMetadata({ params }: PageProps<"/insights/category/[category]">): Promise<Metadata> {
  const c = getArticleCategory((await params).category);
  if (!c) return {};
  return pageMetadata({ title: `${c.title} | Insights`, description: c.description, path: `/insights/category/${c.slug}` });
}

export default async function CategoryPage({ params }: PageProps<"/insights/category/[category]">) {
  const { category } = await params;
  if (!getArticleCategories().some((c) => c.slug === category)) notFound();
  return <InsightsIndex category={category} />;
}
