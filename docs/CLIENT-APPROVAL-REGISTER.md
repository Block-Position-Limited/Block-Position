# Client Approval Register

**Status at 4 Dec 2026:** the client (Ariyo) approved the website copy and designs in a first-pass review on 3 Dec 2026. Outstanding: legal approval of the responsibility principles (AR-060–068) and legal pages (AR-070), plus the company information listed below. The live register is printed by `npm run approvals`; references appear beside each item on staging.

**Approver key:** C = client (Block Position) · L = legal counsel · C+L = both

| Ref | Item | Location | Approver | Status | Notes |
|---|---|---|---|---|---|
| AR-001 | Proposition, tagline, homepage headline and supporting statement | `company.ts` | C | Approved (client, 3 Dec 2026) | From the brief |
| AR-002 | Corporate introduction (two paragraphs + three pillars) | `company.ts` → `introduction` | C | Approved (client, 3 Dec 2026) | Describes intent, not track record |
| AR-003 | Purpose, mission, vision | `company.ts` | C | Approved (client, 3 Dec 2026) | Original drafts |
| AR-004 | Strategic priorities (5) and values (5) | `company.ts` | C | Approved (client, 3 Dec 2026) | |
| AR-005 | Governance and professional standards text | `about-us/page.tsx` | C+L | Approved by client; **legal review pending** | |
| AR-006 | Response commitment ("acknowledge within two working days") | `company.ts` → `contact` | C | Approved (client, 3 Dec 2026) | Confirm operationally achievable |
| AR-007 | Legal entity, registration number, registered office | `company.ts` | C | **Not supplied** | Hidden until provided |
| AR-010–015 | Six capability pillars: titles, summaries, intros, areas, outcomes | `capabilities.ts` | C | Approved (client, 3 Dec 2026) | Hide any not offered (`visible: false`) |
| AR-020 | Delivery methodology (5 steps) | `site.ts` → `approach` | C | Approved (client, 3 Dec 2026) | |
| AR-030–035 | Six product categories: scope, applications, considerations | `products.ts` | C | Approved (client, 3 Dec 2026) | Confirm categories are genuinely offered |
| AR-040–045 | Six sectors | `sectors.ts` | C | Approved (client, 3 Dec 2026) | **Publish only confirmed sectors** |
| AR-050 | Technology & Partnerships section; four partnership models; criteria; process | `page.tsx`, `site.ts`, `partnerships/page.tsx` | C | Approved (client, 3 Dec 2026) | Does not imply existing partnerships |
| AR-051 | Partnership form wording | `partnerships/page.tsx` | C | Approved (client, 3 Dec 2026) | |
| AR-060–068 | Nine corporate responsibility principles and commitments | `responsibility.ts` | **C+L** | Client reviewed; **legal approval pending** | No standards or certifications claimed. Each commitment must reflect a real policy or practice before publication |
| AR-070 | Privacy policy and website terms (templates with bracketed gaps) | `privacy-policy/`, `website-terms/` | **L** | Draft template | Controller, lawful basis, retention, processors, jurisdiction |
| AR-080 | Visual identity: logo concepts, palette refinements, typography | `public/brand/`, `globals.css` | C | Approved (client, 3 Dec 2026) | Trademark clearance recommended before adoption |
| AR-090 | Draft articles (3) | `articles.ts` | C | Unpublished draft | Dates are placeholders |
| AR-091 | Product page template example | `products.ts` | — | Unpublished | Delete when real products exist |
| AR-092 | Generated imagery (GeoArt) as interim visual language | site-wide | C | Approved (client, 3 Dec 2026) | Replace with licensed photography if desired |

## Information required from Block Position
| # | Item | Used on |
|---|---|---|
| 1 | Registered legal entity name, registration number, jurisdiction, registered office | Footer, About, privacy policy, JSON-LD |
| 2 | Approved enquiries email, telephone, office address(es) for publication | Footer, Contact |
| 3 | Approved social media profile URLs | Footer, JSON-LD |
| 4 | Leadership names, roles, bios, photos (with written consent), if desired | About |
| 5 | Confirmation of which capabilities, sectors and product categories to publish | Site-wide |
| 6 | Product data with manufacturer authorisation and source documents | Product pages |
| 7 | Approved photography (owned or licensed) | Site-wide (optional) |
| 8 | Enquiry recipients and delivery method (email or CRM) | Contact, Partnerships |
| 9 | Analytics decision | Privacy policy, config |
| 10 | Legal counsel contact for AR-060–070 | Policies |

## Sign-off log
| Date | Ref(s) | Approved by | Method (email/meeting) | Changes requested |
|---|---|---|---|---|
| 3 Dec 2026 | AR-001–006, AR-010–015, AR-020, AR-030–035, AR-040–045, AR-050–051, AR-080 | Ariyo (client), first-pass review with Victor | Review meeting | None. Copy accepted as drafted |
| 3 Dec 2026 | AR-060–068 | Ariyo (client), copy accepted | Review meeting | Legal approval still required before publication |
| | | | | |
