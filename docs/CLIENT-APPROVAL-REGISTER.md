# Client Approval Register

Every business statement on the site is **proposed draft content**, written for review. Nothing below has been verified with Block Position. The live register is printed by `npm run approvals`; references appear beside each item on staging.

**Approver key:** C = client (Block Position) · L = legal counsel · C+L = both

| Ref | Item | Location | Approver | Status | Notes |
|---|---|---|---|---|---|
| AR-001 | Proposition, tagline, homepage headline and supporting statement | `company.ts` | C | Proposed | From the brief |
| AR-002 | Corporate introduction (two paragraphs + three pillars) | `company.ts` → `introduction` | C | Proposed | Describes intent, not track record |
| AR-003 | Purpose, mission, vision | `company.ts` | C | Proposed | Original drafts |
| AR-004 | Strategic priorities (5) and values (5) | `company.ts` | C | Proposed | |
| AR-005 | Governance and professional standards text | `about-us/page.tsx` | C+L | Proposed | |
| AR-006 | Response commitment ("acknowledge within two working days") | `company.ts` → `contact` | C | Proposed | Confirm operationally achievable |
| AR-007 | Legal entity, registration number, registered office | `company.ts` | C | **Not supplied** | Hidden until provided |
| AR-010–015 | Six capability pillars: titles, summaries, intros, areas, outcomes | `capabilities.ts` | C | Proposed | Hide any not offered (`visible: false`) |
| AR-020 | Delivery methodology (5 steps) | `site.ts` → `approach` | C | Proposed | |
| AR-030–035 | Six product categories: scope, applications, considerations | `products.ts` | C | Proposed | Confirm categories are genuinely offered |
| AR-040–045 | Six sectors | `sectors.ts` | C | Proposed | **Publish only confirmed sectors** |
| AR-050 | Technology & Partnerships section; four partnership models; criteria; process | `page.tsx`, `site.ts`, `partnerships/page.tsx` | C | Proposed | Does not imply existing partnerships |
| AR-051 | Partnership form wording | `partnerships/page.tsx` | C | Proposed | |
| AR-060–068 | Nine corporate responsibility principles and commitments | `responsibility.ts` | **C+L** | Proposed | No standards or certifications claimed. Each commitment must reflect a real policy or practice before publication |
| AR-070 | Privacy policy and website terms (templates with bracketed gaps) | `privacy-policy/`, `website-terms/` | **L** | Draft template | Controller, lawful basis, retention, processors, jurisdiction |
| AR-080 | Visual identity: logo concepts, palette refinements, typography | `public/brand/`, `globals.css` | C | Proposed | Trademark clearance recommended before adoption |
| AR-090 | Draft articles (3) | `articles.ts` | C | Unpublished draft | Dates are placeholders |
| AR-091 | Product page template example | `products.ts` | — | Unpublished | Delete when real products exist |
| AR-092 | Generated imagery (GeoArt) as interim visual language | site-wide | C | Proposed | Replace with licensed photography if desired |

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
| | | | | |
