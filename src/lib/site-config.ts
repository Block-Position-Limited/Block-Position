/**
 * Environment-driven site configuration.
 *
 * NEXT_PUBLIC_SITE_ENV
 *   "production"  : live site. Drafts hidden. Indexing only if NEXT_PUBLIC_ALLOW_INDEXING=true.
 *   "staging"     : review site. Drafts and approval markers shown. Never indexed.
 *   "development" : local (default). Same behaviour as staging.
 */
export type SiteEnv = "production" | "staging" | "development";

const rawEnv = process.env.NEXT_PUBLIC_SITE_ENV;
export const siteEnv: SiteEnv =
  rawEnv === "production" || rawEnv === "staging" ? rawEnv : "development";

export const isProduction = siteEnv === "production";

/** Search engines may index the site only in production AND with explicit opt-in. */
export const allowIndexing = isProduction && process.env.NEXT_PUBLIC_ALLOW_INDEXING === "true";

/** Unpublished products, articles and approval markers are visible outside production only. */
export const showDrafts = !isProduction;

export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.blockposition.com").replace(
  /\/$/,
  "",
);

export const absoluteUrl = (path = "/") => `${siteUrl}${path.startsWith("/") ? path : `/${path}`}`;

export const turnstileSiteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? "";
