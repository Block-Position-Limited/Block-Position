# Content Guide

All content is typed TypeScript in `src/content/`. Edit, run `npm run dev` to preview, then `npm run check`.

## Golden rules
1. **Publish only verified statements.** No invented history, clients, projects, accreditations, offices, contracts, partnerships, statistics or certifications.
2. Every approval-tracked item has an `approvalRef` (e.g. `AR-012`). Keep `docs/CLIENT-APPROVAL-REGISTER.md` in step.
3. `null` or empty values render nothing. Never type placeholder text such as "TBC" into a live field.

## Company facts: `company.ts`
Set `legalName`, `registration`, `registeredAddress`, `contact.email`, `contact.phone`, `contact.offices`, `social`. Each appears automatically in the footer, contact page, About page and Organization JSON-LD once supplied. When the corporate statements are approved, set `status: "approved"`.

**Leadership:** add `{ name, role, bio }` objects to `leadership` only with each person's written consent. The section appears automatically.

## Capabilities, sectors, product categories, principles
Files: `capabilities.ts`, `sectors.ts`, `products.ts` (`productCategories`), `responsibility.ts`.

| Task | How |
|---|---|
| Rename | Edit `title` (and `navTitle` for capabilities). Keep `slug` unless you also add a redirect in `next.config.ts`. |
| Hide | `visible: false`. Removes it from pages, navigation, footer, sitemap and cross-links. |
| Add | Copy an object, give it a unique `slug` and a new `approvalRef`. Routes are generated automatically. |
| Approve | `status: "approved"` |
| Change artwork | `visual: { art: "lattice", seed: 4 }`. Try variants and seeds on `/brand-guidelines`. |
| Use a photo | `visual: { art: "city", photo: { src: "/images/x.jpg", alt: "…", width: 2400, height: 1600, credit: "…" } }`. Put files in `public/images/`; 2400px wide JPEG/WebP is enough. |

Cross-links (`relatedSectors`, `relatedCapabilities`, `relatedProductCategories`) use slugs. Unknown or hidden slugs are ignored safely.

## Publishing a product
Products are added to the `products` array in `products.ts`. **A product may be published only when all of the following are true:**

- [ ] Block Position holds the **manufacturer's written authorisation** to present the product → `compliance.manufacturerAuthorisationOnFile: true`
- [ ] Every specification has been checked against a manufacturer source document (record the document in `source`) → `compliance.dataVerified: true`
- [ ] Certifications are verified with the issuing body (`verifiedOn` date)
- [ ] A **trade-compliance / export-control review** has been completed for presenting the product → `compliance.tradeComplianceReviewed: true`, plus `reviewedBy`, `reviewedOn`
- [ ] Photography is owned or licensed for this use
- [ ] Client sign-off recorded in the approval register

Then set `published: true`. The production build **fails** if a published product does not have all three compliance flags set. There are no prices, stock levels, baskets or checkout by design. Do not add them.

Delete the `product-page-template` example once real products exist.

## Publishing an article
Articles live in `articles.ts`. Body blocks: `p`, `h2`, `h3`, `ul`, `quote`. Set `seoTitle`/`seoDescription` if the title or excerpt is not suitable for search. Drafts (`published: false`) are visible only on staging. Set `published: true` after approval. The homepage Insights section and category filters appear automatically when published articles exist. Category list: `articleCategories`.

## Navigation and enquiry categories: `site.ts`
`primaryNav`, `primaryCta`, `legalNav`, `approach` (methodology), `partnershipModels`, `partnershipCriteria`, `enquiryCategories`, `partnerTypes`. Enquiry category `value`s are part of the API contract. If you change them, update any CRM mapping.

## Legal pages
`src/app/privacy-policy/page.tsx` and `src/app/website-terms/page.tsx` are **draft templates** with bracketed items for legal counsel. Remove all brackets, then set `legalPages.status = "approved"` in `site.ts`.
