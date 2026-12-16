# Security

## Controls implemented
| Control | Where |
|---|---|
| Server-side validation (Zod, authoritative), control-character rejection | `src/lib/enquiry-schema.ts`, `api/enquiry/route.ts` |
| Same-origin enforcement, JSON-only, 16KB body cap | `api/enquiry/route.ts` |
| Bot protection: Vercel BotID (invisible, server-verified) | `src/lib/bot-protection.ts`, `src/instrumentation-client.ts`, `api/enquiry/route.ts` |
| Spam: honeypot, timing, optional Turnstile, review flags | `api/enquiry/route.ts` |
| Rate limiting (attempts and accepted submissions) | `src/lib/rate-limit.ts` |
| No credentials in client bundles; delivery code marked `server-only` | `src/lib/enquiry-delivery.ts` |
| Outbound request timeouts (10s) | delivery + Turnstile |
| HTTP headers: CSP, HSTS, X-Content-Type-Options, X-Frame-Options DENY, frame-ancestors 'none', Referrer-Policy, COOP, Permissions-Policy, `X-Powered-By` removed | `next.config.ts` |
| `X-Robots-Tag: noindex` outside indexable production | `next.config.ts` |
| Zod JIT disabled so CSP needs no `unsafe-eval` | `enquiry-schema.ts` |
| Self-hosted fonts (no third-party requests) | Fontsource |
| Confidential-information warning on all forms | `enquiry-form.tsx` |
| Dependency audit | `npm audit`: 0 vulnerabilities at handover |

## CSP note
`script-src` includes `'unsafe-inline'` because Next.js injects inline bootstrap scripts and the site is statically generated (nonces require per-request rendering). All other directives are strict. If per-request nonces are adopted later, see `node_modules/next/dist/docs/01-app/02-guides/content-security-policy.md`.

## Operational guidance
- Store secrets only in Vercel environment variables; rotate if exposed. `.env*` files are git-ignored (except `.env.example`).
- Enable Dependabot; run `npm audit` before each release.
- Do not log full enquiry contents in production (the `log` delivery mode is for development only).
- Consider adding `/.well-known/security.txt` with an approved security contact.
