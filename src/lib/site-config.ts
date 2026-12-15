/**
 * Environment-driven site configuration.
 *
 * NEXT_PUBLIC_SITE_ENV
 *   "production"  : live site. Drafts hidden. Indexed unless NEXT_PUBLIC_ALLOW_INDEXING=false.
 *   "staging"     : review site. Drafts and approval markers shown. Never indexed.
 *   "development" : local. Same behaviour as staging.
 *
 * If NEXT_PUBLIC_SITE_ENV is not set, the mode follows Vercel's own environment:
 * a Vercel Production deployment is "production", a Vercel Preview deployment is
 * "staging", and anything else (local) is "development". This prevents the live
 * domain from going out in staging mode when the variable is forgotten.
 */
export type SiteEnv = "production" | "staging" | "development";

const rawEnv = process.env.NEXT_PUBLIC_SITE_ENV;
const vercelEnv = process.env.NEXT_PUBLIC_VERCEL_ENV ?? process.env.VERCEL_ENV;
export const siteEnv: SiteEnv =
  rawEnv === "production" || rawEnv === "staging" || rawEnv === "development"
    ? rawEnv
    : vercelEnv === "production"
      ? "production"
      : vercelEnv === "preview"
        ? "staging"
        : "development";

export const isProduction = siteEnv === "production";

/** Search engines may index the site only in production, unless indexing is explicitly switched off. */
export const allowIndexing = isProduction && process.env.NEXT_PUBLIC_ALLOW_INDEXING !== "false";

/** Unpublished products, articles and approval markers are visible outside production only. */
export const showDrafts = !isProduction;

export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.blockposition.com").replace(
  /\/$/,
  "",
);

export const absoluteUrl = (path = "/") => `${siteUrl}${path.startsWith("/") ? path : `/${path}`}`;

export const turnstileSiteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? "";
