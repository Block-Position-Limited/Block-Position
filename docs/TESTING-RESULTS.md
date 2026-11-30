# Testing Results

**Date:** 30 November 2026 · **Environment:** local production builds (`next build` + `next start`), Node 22, headless Chrome. Re-run against the live staging and production URLs after deployment. Real-network results will differ from local results.

## 1. Build, lint, types, dependencies
| Check | Command | Result |
|---|---|---|
| Production build (staging config) | `NEXT_PUBLIC_SITE_ENV=staging npm run build` | ✅ Pass: 44 static pages + 1 server route |
| Production build (production config, content unapproved) | `NEXT_PUBLIC_SITE_ENV=production npm run build` | ✅ **Correctly blocked** by the approval gate |
| Production build (launch rehearsal) | `…production NEXT_PUBLIC_ALLOW_INDEXING=true APPROVAL_GATE=warn npm run build` | ✅ Pass: drafts excluded (draft article and template product return 404), no banner |
| Lint | `npm run lint` | ✅ 0 errors, 0 warnings |
| Types | `npm run typecheck` | ✅ 0 errors |
| Dependency audit | `npm audit` | ✅ 0 vulnerabilities |

## 2. Accessibility: axe-core 4 (WCAG 2.0/2.1/2.2 A and AA + best-practice rules)
20 routes × 2 viewports (1440px, 390px) = **40 page loads, 0 violations**. Every page has exactly one `<h1>`, no horizontal overflow, and no console errors (the only console entry is the expected 404 on the not-found test route).

Routes tested: `/`, `/about-us`, `/capabilities`, two capability pages, `/products-and-systems`, a category page, the product template page, `/sectors`, a sector page, `/partnerships`, `/insights`, an insights category, an article, `/corporate-responsibility`, `/contact`, `/privacy-policy`, `/website-terms`, `/brand-guidelines`, a 404.

Issues found and fixed during QA: staging marker text contrast, environment banner outside a landmark, heading order on the insights index.

Automated tools catch roughly a third of WCAG issues. **A manual screen-reader pass (NVDA + Firefox, VoiceOver + Safari iOS) is still recommended** before launch.

## 3. Keyboard and navigation (scripted)
| Test | Result |
|---|---|
| First Tab focuses "Skip to main content" | ✅ |
| Mega-menu opens with Enter (`aria-expanded=true`, panel visible) | ✅ |
| Escape closes mega-menu and returns focus to trigger | ✅ |
| Mobile menu opens as modal dialog, focus moves to Close | ✅ |
| Mobile disclosure reveals sub-links (14) | ✅ |
| Escape closes mobile menu | ✅ |
| Focus trap inside mobile menu (Tab / Shift+Tab wrap) | Implemented; verify manually |

## 4. Forms
### API (`npm run test:forms`): 13/13 pass
Valid contact ✅ · valid partnership ✅ · missing/invalid fields → 422 with field errors ✅ · partnership without organisation type → 422 ✅ · consent required → 422 ✅ · honeypot → 400 ✅ · too-fast submission → 400 ✅ · cross-origin → 403 ✅ · wrong content type → 415 ✅ · oversized body → 413 ✅ · malformed JSON → 400 ✅ · GET → 405 ✅ · rate limit → 429 ✅
Additionally: with no delivery provider configured, a valid submission returns **503** with a user-facing "temporarily unavailable" message ✅

### Browser end-to-end
| Test | Result |
|---|---|
| `?category=product` preselects the enquiry category | ✅ |
| Empty submit shows error summary (focused, `role=alert`) and 7 invalid fields with `aria-invalid` | ✅ |
| Valid submit shows success state with reference number | ✅ |
| Delivered message logged by server (`ENQUIRY_DELIVERY=log`) | ✅ |

## 5. Lighthouse 12 (production configuration, local server)
| Page | Device | Perf | A11y | Best practices | SEO | LCP | CLS | TBT |
|---|---|---|---|---|---|---|---|---|
| `/` | Mobile | 92 | 100 | 100 | 100 | 3.1 s | 0 | 60 ms |
| `/` | Desktop | 100 | 100 | 100 | 100 | 0.7 s | 0 | 50 ms |
| `/about-us` | Mobile | 95 | 100 | 100 | 100 | 2.8 s | 0 | 50 ms |
| `/about-us` | Desktop | 100 | 100 | 100 | 100 | 0.5 s | 0 | 0 ms |
| `/capabilities/cyber-and-digital-security` | Mobile | 94 | 100 | 100 | 100 | 2.9 s | 0 | 70 ms |
| `/capabilities/cyber-and-digital-security` | Desktop | 100 | 100 | 100 | 100 | 0.7 s | 0 | 10 ms |
| `/products-and-systems` | Mobile | 95 | 100 | 100 | 100 | 2.6 s | 0.009 | 170 ms |
| `/products-and-systems` | Desktop | 100 | 100 | 100 | 100 | 0.7 s | 0 | 0 ms |
| `/sectors` | Mobile | 97 | 100 | 100 | 100 | 2.6 s | 0 | 50 ms |
| `/sectors` | Desktop | 100 | 100 | 100 | 100 | 0.6 s | 0 | 0 ms |
| `/contact` | Mobile | 96 | 100 | 100* | 100 | 2.5 s | 0 | 100 ms |
| `/contact` | Desktop | 100 | 100 | 100* | 100 | 0.7 s | 0 | 0 ms |

\* The first run scored 96 on best practices: Zod's eval-based feature detection triggered a CSP report. It was fixed with `z.config({ jitless: true })`, and the re-run scored 100.

**Targets (perf ≥ 90; a11y, best practices, SEO ≥ 95): met on every page tested.** On staging, SEO scores 66 by design, because staging is `noindex`.

## 6. Production behaviour checks
`robots.txt` allows crawling with sitemap reference ✅ · `sitemap.xml` lists 29 URLs (no drafts, no brand page) ✅ · security headers present (CSP, HSTS…) ✅ · no `X-Robots-Tag` when indexing is enabled ✅ · staging/preview: `X-Robots-Tag: noindex`, robots disallow, empty sitemap ✅

## 7. Not yet tested (requires deployment or client input)
- Real email/CRM delivery (needs credentials)
- Turnstile challenge (needs keys)
- Cross-browser manual pass: Safari (macOS/iOS), Firefox, Edge
- Tablet breakpoints by hand (768–1024px). Layouts are fluid; spot-check recommended
- Live Core Web Vitals (field data) after launch
