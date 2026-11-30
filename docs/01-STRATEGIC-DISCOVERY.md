# Stage 1: Strategic Discovery

## 1. Reference review

| Reference | Reviewed for | What we took (principles only, no content or design copied) |
|---|---|---|
| **Quantum Intel** (primary benchmark) | Corporate storytelling, capability presentation | Numbered capability domains (01–05) introduced before proof; modular-to-integrated story; formal, restrained institutional tone; confidentiality as a recurring theme; CTAs repeated top and bottom; footer grouped into capability, engagement and trust/legal links. |
| **BAE Systems** | Enterprise architecture, mega-menus | Mega-menus grouped by "who we are / what we do"; capabilities organised by domain, then by cross-cutting enablers; sustainability and ethics given prominent, first-class placement; footer repeats navigation plus utility pages. |
| **Rheinmetall** | Product portfolio architecture | Portfolio grouped into a small number of domain categories, each with its own overview page; card teasers (image, short headline, "learn more"); responsibility as a homepage section. |
| **Anduril** | Visual sophistication, tone | Mission-driven, confident, short copy. *Note: the site renders client-side only and its body content could not be retrieved by our review tooling; assessment limited to metadata and general familiarity.* |
| **Thales** | Market/sector organisation | *Note: the site served a bot-protection challenge to our review tooling; assessment relies on general familiarity with its market-led (sector-first) navigation.* |
| **Leonardo** | Visual sophistication | General familiarity: large editorial imagery, restrained palettes, sector-led navigation. |

**Recommendation for the developer:** before launch, have a person review the Anduril, Thales and Leonardo sites in a browser to confirm nothing in this design inadvertently resembles them. The design here was developed independently from these principles.

### Patterns adopted
1. **Capability-first storytelling** with numbered sections (Quantum Intel).
2. **Mega-menus** for the two deepest areas, Capabilities and Products & Systems (BAE).
3. **Category-led portfolio** with overview pages, not a catalogue (Rheinmetall).
4. **Responsibility as a first-class section**, not a footer link (BAE, Rheinmetall).
5. **Repeated, low-pressure engagement CTAs** ending in a business conversation.

### Patterns deliberately avoided
- Headline statistics, case studies, client logos, office maps and "selected engagements". Block Position has no verified data for these, and inventing them is prohibited by the brief. The architecture supports adding them once evidence exists.
- Hero carousels (poor accessibility and performance).
- Militaristic imagery: shields, crosshairs, camouflage, flags.

## 2. Positioning (proposed, subject to approval)

- **Proposition:** Defence, Security & Strategic Technology Solutions
- **Tagline:** Strategic Capability. Operational Confidence.
- **Headline:** Strengthening Security. Advancing Capability.
- **Core idea:** *One accountable partner across advice, technology and equipment.* The differentiator for a new entrant is not scale or heritage, which it cannot yet claim, but **integration**: requirements understood once and delivered coherently across six practices.
- **Credibility without overstatement:** copy uses "is established to", "intends to", "is designed to" and describes approach and standards rather than track record.

## 3. Information architecture

```
Home
├── About Us             overview · purpose · mission & vision · priorities · values · leadership* · governance · company facts*
├── Capabilities         overview → 6 capability pages
├── Products & Systems   overview → 6 category pages → product pages* (template)
├── Sectors              overview → 6 sector pages
├── Partnerships         models · criteria · process · enquiry form
├── Insights             index → category pages → article pages*
├── Contact              enquiry form · approved contact details*
└── Utility              Corporate Responsibility · Privacy Policy · Website Terms · Brand Guidelines (noindex)
* rendered only when approved data exists
```

Cross-linking: capability ↔ sector ↔ product category relationships are defined in content and rendered automatically on each page.

## 4. Content requirements (to be supplied by client)

See `CLIENT-APPROVAL-REGISTER.md` → "Information required". In summary: legal entity name and registration, registered office, approved contact email/phone/addresses, social profiles, leadership profiles (with consent), sector confirmation, product data (with manufacturer authorisation), approved photography, and legal review of policy and privacy text.
