# Design System

The interactive version is the `/brand-guidelines` page. Tokens live in `src/app/globals.css` (`@theme`).

## Identity concept: "The Positioned Block"
A 48-unit square monogram built from a stem and two bowls (reading as **B** and **P**), with one olive module locked into the top-right grid position. Capability is assembled from precise parts; position turns parts into advantage.

- **Primary logo:** horizontal lockup (monogram + `BLOCK POSITION`, Space Grotesk SemiBold, wide tracking, outlined to paths).
- **Secondary logo:** stacked lockup.
- **Monogram:** favicon, app icon, small spaces.
- **Variants:** `-dark` (ivory on dark), `-light` (obsidian on light), `-mono` (single colour), in `public/brand/`.
- **Clear space:** one olive-module width (⅙ of the mark). **Minimum:** 120px wide (primary), 16px (monogram).
- Regenerate with `npm run brand:generate`. Geometry is defined at the top of `scripts/generate-brand-assets.mjs`.
- **All logo concepts require client approval (AR-080).** Before print or signage use, a designer should produce final artwork (CMYK/Pantone values, EPS/PDF) from the approved SVGs and confirm trademark clearance for the name and mark.

## Colour
| Token | Hex | Use | Key contrast |
|---|---|---|---|
| `obsidian` | #0B1119 | Dark surfaces, text on light | Ivory 16.9:1 |
| `gunmetal` | #1F2B38 | CTA bands, secondary dark | Ivory 12.8:1 |
| `olive` | #899780 | Accent, primary buttons on dark | Obsidian 6.1:1 (**fails as text on light**, 2.8:1) |
| `steel` | #A6ADB5 | Secondary text on dark | on Obsidian 8.4:1 |
| `ivory` | #F3F2EE | Light surfaces, text on dark | — |
| `olive-deep` *(added)* | #56624F | Olive role on light surfaces | on Ivory 5.8:1 |
| `slate` *(added)* | #4B5663 | Body text on light | on Ivory 6.7:1 |
| `steel-dim` *(added)* | #7D8691 | Tertiary text, obsidian only | on Obsidian 5.1:1 |
| `paper` *(added)* | #E7E6E0 | Secondary light surface | Obsidian 15.2:1 |

Pattern: dark sections for impact (hero, capabilities, sectors, partnerships, CTA), light sections for reading. Alternate by section.

## Typography
- **Display:** Space Grotesk Variable, weight 500, tight tracking. Fluid utilities `text-display-xl | lg | md | sm` (CSS `clamp`).
- **Body:** Inter Variable, 16–17px, line height 1.6–1.75. `text-lead` for intros.
- **Labels:** `.eyebrow`: Space Grotesk, 12px, uppercase, 0.18em tracking, preceded by the olive square.

## Components
| Component | File | Notes |
|---|---|---|
| `Section` | `ui/primitives.tsx` | `tone`: dark · gunmetal · light · paper; optional grid motif |
| `SectionHeader`, `Eyebrow` | `ui/primitives.tsx` | Numbered section labels (01, 02…) |
| `ButtonLink` | `ui/primitives.tsx` | primary · secondary · ghost-dark · dark; 48px min target |
| `TextLink` | `ui/primitives.tsx` | Underlined with arrow |
| `DraftMarker` | `ui/primitives.tsx` | Approval reference; renders only outside production |
| `PageHero`, `Breadcrumbs`, `CtaBand` | `layout/page-parts.tsx` | Breadcrumbs emit BreadcrumbList JSON-LD |
| `Header` | `layout/header.tsx` | Mega-menus (hover + click + keyboard, Esc returns focus), modal mobile nav with focus trap |
| `CapabilityCard`, `CategoryCard`, `SectorRow`, `ArticleCard` | `sections/cards.tsx` | |
| `EnquiryForm` | `forms/enquiry-form.tsx` | Error summary, inline errors, success/failure states |
| `Visual`, `GeoArt` | `visual/` | Photo when supplied, otherwise generated composition |

## Graphic motifs
1. **Positioning grid:** 72px hairline grid (`bg-grid-dark`, `bg-grid-light`).
2. **Positioned block:** small olive square marking labels and list items.
3. **Isometric block compositions (`GeoArt`):** original, deterministic SVG artworks (nine variants: city, monolith, steps, array, stack, lattice, wall, core, horizon). Zero image weight, consistent palette, one olive "positioned" block per composition. They are conceptual graphics, not depictions of real facilities or products.

## Imagery and photography
Direction: industrial architecture, secure infrastructure, protective equipment, labs, rugged devices, training environments; cool, controlled light; no faces implying staff. All photography is treated identically by `Visual` (desaturated 55%, obsidian gradient). Supply photos via the `photo` field of any `visual` in content (see CONTENT-GUIDE). Use only owned or licensed images, and **never** present stock or generated imagery as Block Position's own facilities, people, products or operations.

## Motion
- Scroll reveal: 800ms ease-out, 18px rise, staggered by `--reveal-delay`. Progressive enhancement: content is visible without JS.
- Hero: one-off rise on load + slow ambient scan line.
- Page transitions: View Transitions API cross-fade (where supported).
- `prefers-reduced-motion: reduce` removes all of the above.

## Interaction
Square corners throughout. Hover: arrow nudges 4px, borders shift to olive/obsidian. Focus: 2px olive outline, 3px offset (deep olive on light surfaces).
