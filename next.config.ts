import type { NextConfig } from "next";

/**
 * Block Position: Next.js configuration.
 *
 * The site is fully static (every route is prerendered at build time), with a
 * single server route for enquiry processing (/api/enquiry). Cache Components
 * is intentionally left off: nothing on this site depends on request data, and
 * classic static generation with `dynamicParams = false` is the simplest,
 * most predictable model for a content-led corporate site.
 */

const isDev = process.env.NODE_ENV !== "production";
// Mirrors src/lib/site-config.ts: an unset NEXT_PUBLIC_SITE_ENV follows Vercel's environment.
const vercelEnv = process.env.NEXT_PUBLIC_VERCEL_ENV ?? process.env.VERCEL_ENV;
const siteEnv =
  process.env.NEXT_PUBLIC_SITE_ENV ||
  (vercelEnv === "production" ? "production" : vercelEnv === "preview" ? "staging" : "development");
const allowIndexing = siteEnv === "production" && process.env.NEXT_PUBLIC_ALLOW_INDEXING !== "false";
const turnstileEnabled = Boolean(process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY);

const csp = [
  "default-src 'self'",
  // Next.js injects inline bootstrap scripts; without per-request nonces (which
  // would force dynamic rendering) 'unsafe-inline' is required for scripts.
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}${turnstileEnabled ? " https://challenges.cloudflare.com" : ""} https://va.vercel-scripts.com`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  `connect-src 'self'${turnstileEnabled ? " https://challenges.cloudflare.com" : ""} https://vitals.vercel-insights.com`,
  `frame-src ${turnstileEnabled ? "https://challenges.cloudflare.com" : "'none'"}`,
  "frame-ancestors 'none'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  ...(isDev ? [] : ["upgrade-insecure-requests"]),
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()",
  },
  ...(allowIndexing ? [] : [{ key: "X-Robots-Tag", value: "noindex, nofollow" }]),
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  async redirects() {
    // Apex → www is configured at the Vercel domain level (see docs/DEPLOYMENT.md).
    // These redirects cover common alternative paths.
    return [
      { source: "/about", destination: "/about-us", permanent: true },
      { source: "/products", destination: "/products-and-systems", permanent: true },
      { source: "/news", destination: "/insights", permanent: true },
      { source: "/responsibility", destination: "/corporate-responsibility", permanent: true },
    ];
  },
};

export default nextConfig;
