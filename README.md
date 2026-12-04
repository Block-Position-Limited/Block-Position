# Block Position: Corporate Website

Production codebase for **https://www.blockposition.com**: the corporate website of Block Position, *Defence, Security & Strategic Technology Solutions*.

> **Status: pre-launch.** All content is approved (3–4 Dec 2026). Before launch, add the registered company details in `src/content/company.ts`; the production build stops until they are present. The production build refuses to ship unapproved content (see [Approval workflow](#approval-workflow)). Read `docs/CLIENT-APPROVAL-REGISTER.md` before launch.

| | |
|---|---|
| Framework | Next.js 16.4 (App Router), React 19.3, TypeScript 5.9 |
| Styling | Tailwind CSS 4.3 (CSS-first tokens in `src/app/globals.css`) |
| Icons | Lucide |
| Fonts | Space Grotesk + Inter, self-hosted via Fontsource (no third-party font requests) |
| Validation | Zod 4 (shared client/server schema) |
| Hosting | Vercel (any Node 20.9+ host works) |
| Runtime services | None required. Enquiry delivery via Resend **or** a webhook/CRM (configurable) |

No database, authentication, CMS or paid services are required.

---

## Quick start

```bash
nvm use                      # Node version in .nvmrc (Node ≥ 20.9 required)
npm ci
cp .env.example .env.local   # then set ENQUIRY_DELIVERY=log for local form testing
npm run dev                  # http://localhost:3000
```

## Scripts

| Command | Purpose |
|---|---|
| `npm run dev` | Local development server |
| `npm run build` | Production build (runs the approval gate first via `prebuild`) |
| `npm start` | Serve the production build |
| `npm run lint` | ESLint (Next.js core-web-vitals + TypeScript rules) |
| `npm run typecheck` | Generate route types and run `tsc --noEmit` |
| `npm run check` | Lint + typecheck + build |
| `npm run approvals` | Print the live register of unapproved content, drafts and missing company facts |
| `npm run test:forms` | Enquiry API tests against a running server (`BASE_URL=...`) |
| `npm run brand:generate` | Regenerate logo SVGs, favicon and inline logo data from `scripts/generate-brand-assets.mjs` |

## Environments

Controlled by `NEXT_PUBLIC_SITE_ENV` (see `.env.example`):

| Value | Drafts & approval markers | Indexing | Approval gate |
|---|---|---|---|
| `development` (default) | Shown | Never | Report only |
| `staging` | Shown, with a yellow environment banner | Never (`noindex`, `X-Robots-Tag`, `robots.txt` disallow, empty sitemap) | Report only |
| `production` | Hidden | Only when `NEXT_PUBLIC_ALLOW_INDEXING=true` | **Build fails** if visible content is still `proposed` |

## Project structure

```
src/
  app/                      Routes (App Router). One folder per URL.
    api/enquiry/route.ts    Server-side enquiry processing
    sitemap.ts robots.ts    SEO files (environment-aware)
    opengraph-image.tsx     Generated social share image
    icon.svg                Favicon (generated)
  components/
    brand/                  Logo + generated path data
    forms/enquiry-form.tsx  Accessible contact / partnership form
    layout/                 Header (mega-menu, mobile nav), footer, page hero, CTA band
    sections/               Cards, insights index, legal page shell
    ui/                     Primitives: Container, Section, Eyebrow, buttons, DraftMarker
    visual/                 GeoArt (generated imagery) + Visual (photo or art)
  content/                  ← ALL SITE CONTENT LIVES HERE (typed TypeScript)
    company.ts capabilities.ts products.ts sectors.ts articles.ts responsibility.ts site.ts
    index.ts                Content access layer (visibility + publication rules)
  lib/                      Config, metadata, JSON-LD, validation, rate limit, delivery
scripts/                    Approval gate, brand generator, API tests
public/brand/               Logo concept files (SVG)
brand/source-fonts/         Space Grotesk source (OFL) used to outline the wordmark
docs/                       Handover documentation (start with docs/README.md)
```

## Editing content

All copy is structured TypeScript in `src/content/`. The type system catches missing fields at build time. See **`docs/CONTENT-GUIDE.md`** for:

- renaming, hiding or adding a capability, sector or product category
- publishing a product (verification and compliance checklist)
- publishing an article
- adding contact details, leadership, social links and company registration
- replacing generated artwork with approved photography

## Approval workflow

Every business statement carries `status: "proposed" | "approved"` and an `approvalRef` that matches `docs/CLIENT-APPROVAL-REGISTER.md`.

1. Review on staging (approval markers show the reference beside each item).
2. When the client approves an item, set `status: "approved"` (or `visible: false` to drop it).
3. `npm run approvals` shows what remains.
4. A production build succeeds only when nothing visible is still `proposed`.

Products and articles use `published: true | false` instead. Unpublished items appear on staging only and are never rendered, linked or indexed in production. A published product must also pass three compliance checks (data verified, manufacturer authorisation, trade-compliance review) or the production build fails.

## Further documentation

| Document | Contents |
|---|---|
| `docs/01-STRATEGIC-DISCOVERY.md` | Reference review, positioning, information architecture |
| `docs/DESIGN-SYSTEM.md` | Brand identity, tokens, components, motion, imagery |
| `docs/CONTENT-GUIDE.md` | How to edit and publish content |
| `docs/DEPLOYMENT.md` | GitHub, Vercel, staging, production, DNS, SSL, domains, Search Console |
| `docs/INTEGRATION-CHECKLIST.md` | Enquiry delivery, Turnstile, analytics, rate limiting |
| `docs/SECURITY.md` | Security controls and operational guidance |
| `docs/CLIENT-APPROVAL-REGISTER.md` | Every item awaiting client or legal approval |
| `docs/TESTING-RESULTS.md` | QA results: build, lint, types, accessibility, Lighthouse, forms |
| `docs/KNOWN-LIMITATIONS.md` | Known limitations and recommended next steps |

The live brand guidelines page is at `/brand-guidelines` (not indexed, not linked in navigation).
