# Client Approval Register

**Status at 8 Dec 2026: complete.** All content is approved and all information required for launch has been supplied. Ariyo (client) approved the copy and designs on 3 Dec 2026 and delegated approval authority to Victor Sonde, who approved the remaining business and legal content on 4 Dec 2026 and supplied the company details on 8 Dec 2026. Optional items still open: telephone, social links, leadership profiles.

**Approver key:** C = client (Block Position) · L = legal counsel · C+L = both

| Ref | Item | Location | Approver | Status | Notes |
|---|---|---|---|---|---|
| AR-001 | Proposition, tagline, homepage headline and supporting statement | `company.ts` | C | Approved (client, 3 Dec 2026) | From the brief |
| AR-002 | Corporate introduction (two paragraphs + three pillars) | `company.ts` → `introduction` | C | Approved (client, 3 Dec 2026) | Describes intent, not track record |
| AR-003 | Purpose, mission, vision | `company.ts` | C | Approved (client, 3 Dec 2026) | Original drafts |
| AR-004 | Strategic priorities (5) and values (5) | `company.ts` | C | Approved (client, 3 Dec 2026) | |
| AR-005 | Governance and professional standards text | `about-us/page.tsx` | C+L | Approved (4 Dec 2026, delegated authority) | |
| AR-006 | Response commitment ("acknowledge within two working days") | `company.ts` → `contact` | C | Approved (client, 3 Dec 2026) | Confirm operationally achievable |
| AR-007 | Legal entity, registration number, registered office | `company.ts` | C | Supplied (8 Dec 2026) | Block Position Limited, RC 8546088, 598 Sunrise Estate, Asokoro, Abuja |
| AR-010–015 | Six capability pillars: titles, summaries, intros, areas, outcomes | `capabilities.ts` | C | Approved (client, 3 Dec 2026) | Hide any not offered (`visible: false`) |
| AR-020 | Delivery methodology (5 steps) | `site.ts` → `approach` | C | Approved (client, 3 Dec 2026) | |
| AR-030–035 | Six product categories: scope, applications, considerations | `products.ts` | C | Approved (client, 3 Dec 2026) | Confirm categories are genuinely offered |
| AR-040–045 | Six sectors | `sectors.ts` | C | Approved (client, 3 Dec 2026) | **Publish only confirmed sectors** |
| AR-050 | Technology & Partnerships section; four partnership models; criteria; process | `page.tsx`, `site.ts`, `partnerships/page.tsx` | C | Approved (client, 3 Dec 2026) | Does not imply existing partnerships |
| AR-051 | Partnership form wording | `partnerships/page.tsx` | C | Approved (client, 3 Dec 2026) | |
| AR-060–068 | Nine corporate responsibility principles and commitments | `responsibility.ts` | **C+L** | Approved (4 Dec 2026, delegated authority) | No standards or certifications claimed. Each commitment must reflect a real policy or practice before publication |
| AR-070 | Privacy policy and website terms | `privacy-policy/`, `website-terms/` | **L** | Approved (4 Dec 2026, delegated authority) | Rewritten for a Nigerian company under the NDPA 2023; Nigerian governing law; 24-month retention. Company facts still required (see below) |
| AR-080 | Visual identity: logo concepts, palette refinements, typography | `public/brand/`, `globals.css` | C | Approved (client, 3 Dec 2026); palette changed to Teal and Signal v3.0 (12 Dec 2026; v2.0 Graphite and Cobalt superseded same day) | Trademark clearance recommended before adoption |
| AR-090 | Launch articles (3) | `articles.ts` | C | Approved and published (4 Dec 2026) | Set dates to the launch day |
| AR-091 | Product page template example | `products.ts` | — | Unpublished | Delete when real products exist |
| AR-092 | Generated imagery (GeoArt) as interim visual language | site-wide | C | Approved (client, 3 Dec 2026) | Replace with licensed photography if desired |

## Information required from Block Position
| # | Item | Used on |
|---|---|---|
| 1 | ~~Registered entity, CAC number, registered office~~ Supplied 8 Dec 2026 | Footer, About, privacy policy, terms, JSON-LD |
| 2 | ~~Public contact email and office address~~ Supplied 8 Dec 2026. Still optional: telephone | Footer, Contact, privacy policy |
| 3 | Approved social media profile URLs | Footer, JSON-LD |
| 4 | Leadership names, roles, bios, photos (with written consent), if desired | About |
| 5 | Confirmation of which capabilities, sectors and product categories to publish | Site-wide |
| 6 | Product data with manufacturer authorisation and source documents | Product pages |
| 7 | Approved photography (owned or licensed) | Site-wide (optional) |
| 8 | ~~Enquiry recipients~~ Agreed: corporate@blockposition.com by email (Resend) | Contact, Partnerships |
| 9 | ~~Analytics decision~~ Agreed: Vercel Web Analytics now, GA4 later | Privacy policy, config |
| 10 | ~~Legal approval~~ Approved under delegated authority | Policies |

## Sign-off log
| Date | Ref(s) | Approved by | Method (email/meeting) | Changes requested |
|---|---|---|---|---|
| 3 Dec 2026 | AR-001–006, AR-010–015, AR-020, AR-030–035, AR-040–045, AR-050–051, AR-080 | Ariyo (client), first-pass review with Victor | Review meeting | None. Copy accepted as drafted |
| 3 Dec 2026 | AR-060–068 | Ariyo (client), copy accepted | Review meeting | Legal approval still required before publication |
| 4 Dec 2026 | — | Ariyo (client) | Verbal, relayed by Victor | Approval authority for business and legal content delegated to Victor Sonde |
| 4 Dec 2026 | AR-005, AR-060–068, AR-070, AR-090 | Victor Sonde (delegated authority) | Written instruction in project chat | Legal pages rewritten for a Nigerian company (NDPA 2023); articles published |
| 8 Dec 2026 | AR-007, decisions | Victor Sonde (delegated authority) | Outstanding-items form | Company details supplied; enquiries to corporate@blockposition.com; lawyer review not required; articles dated 6 Dec 2026; product template kept hidden |
| 4 Dec 2026 | Decisions | Victor Sonde (delegated authority) | Written instruction in project chat | Enquiries to corporate@quantumintel.co (superseded 8 Dec); Vercel Web Analytics on, GA4 later; Victor Sonde or Levi Udoh authorised for DNS changes |
| 26 Dec 2026 | AR-083 (logo v3.1) | Chidi, Chairman, Block Position Limited; colour treatment chosen by Victor Sonde (delegated authority) | Instruction and master artwork (SVG, AI, PDF) relayed in project chat | Logo replaced with the Block Mark and two-line wordmark; mark always Signal Orange, wordmark Deep Teal on light and White on dark; palette unchanged |
| 15 Dec 2026 | AR-082 (launch) | Ariyo, Block Position Limited, with Victor Sonde and Levi Udoh | Joint website review | Teal and Signal (v3.0) website and brand approved for production launch; no staging or draft content to appear on the live site |
| 12 Dec 2026 | AR-081 (palette v3.0) | Ariyo, Block Position Limited, after previewing v2.0 | Instruction relayed by Victor Sonde in project chat | Palette changed to Teal and Signal (v3.0); Graphite and Cobalt (v2.0) superseded before deployment |
| 12 Dec 2026 | AR-080 (palette) | Block Position Limited request, direction chosen by Victor Sonde (delegated authority) | Written instruction in project chat | Palette changed from Obsidian, Olive and Ivory to Graphite and Cobalt (v2.0) to stand apart from Quantum Intel; logo geometry unchanged |
| | | | | |
