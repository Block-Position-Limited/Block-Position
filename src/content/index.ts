/**
 * Content access layer. Pages read content ONLY through these functions, so
 * that visibility and publication rules are applied in one place.
 */
import { showDrafts } from "@/lib/site-config";
import { articleCategories, articles } from "./articles";
import { capabilities } from "./capabilities";
import { productCategories, products } from "./products";
import { principles } from "./responsibility";
import { sectors } from "./sectors";
import type { Reviewable } from "./types";

export { company } from "./company";
export * from "./site";
export type * from "./types";

const isVisible = <T extends Reviewable>(item: T) => item.visible;

export const getCapabilities = () => capabilities.filter(isVisible);
export const getCapability = (slug: string) => getCapabilities().find((c) => c.slug === slug);

export const getSectors = () => sectors.filter(isVisible);
export const getSector = (slug: string) => getSectors().find((s) => s.slug === slug);

export const getProductCategories = () => productCategories.filter(isVisible);
export const getProductCategory = (slug: string) => getProductCategories().find((c) => c.slug === slug);

/** Published products; drafts are included on staging/development only. */
export const getProducts = () =>
  products.filter(
    (p) => (p.published || showDrafts) && getProductCategory(p.categorySlug) !== undefined,
  );
export const getProductsInCategory = (slug: string) => getProducts().filter((p) => p.categorySlug === slug);
export const getProduct = (category: string, slug: string) =>
  getProducts().find((p) => p.categorySlug === category && p.slug === slug);

/** Published articles, newest first; drafts are included on staging/development only. */
export const getArticles = () =>
  articles
    .filter((a) => a.published || showDrafts)
    .sort((a, b) => b.date.localeCompare(a.date));
export const getArticle = (slug: string) => getArticles().find((a) => a.slug === slug);
export const getArticleCategories = () =>
  articleCategories.filter((c) => getArticles().some((a) => a.category === c.slug));
export const getArticleCategory = (slug: string) => articleCategories.find((c) => c.slug === slug);
export const getRelatedArticles = (slug: string, limit = 3) => {
  const current = getArticle(slug);
  if (!current) return [];
  const others = getArticles().filter((a) => a.slug !== slug);
  return [
    ...others.filter((a) => a.category === current.category),
    ...others.filter((a) => a.category !== current.category),
  ].slice(0, limit);
};

export const getPrinciples = () => principles.filter(isVisible);

/** Raw collections for tooling (approval gate, sitemap checks). */
export const allContent = { capabilities, sectors, productCategories, products, articles, principles };
