# Design System

The interactive version is the `/brand-guidelines` page. Tokens live in `src/app/globals.css` (`@theme`).

## Identity concept: "The Positioned Block"
A 48-unit square monogram built from a stem and two bowls (reading as **B** and **P**), with one cobalt module locked into the top-right grid position. Capability is assembled from precise parts; position turns parts into advantage.

- **Primary logo:** horizontal lockup (monogram + `BLOCK POSITION`, Space Grotesk SemiBold, wide tracking, outlined to paths).
- **Secondary logo:** stacked lockup.
- **Monogram:** favicon, app icon, small spaces.
- **Variants:** `-dark` (white with Signal Blue block, on dark), `-light` (graphite with Cobalt block, on light), `-mono` (single colour), in `public/brand/`.
- **Clear space:** one accent-module width (⅙ of the mark). **Minimum:** 120px wide (primary), 16px (monogram).
- Regenerate with `npm run brand:generate`. Geometry is defined at the top of `scripts/generate-brand-assets.mjs`.
- **All logo concepts require client approval (AR-080).** Before print or signage use, a designer should produce final artwork (CMYK/Pantone values, EPS/PDF) from the approved SVGs and confirm trademark clearance for the name and mark.

## Colour (v2.0, Graphite and Cobalt, December 2026)
The palette changed in December 2026 at the client's request so that Block Position stands apart from related brands (navy, gold and ivory). The logo geometry did not change.

| Token | Hex | Use | Key contrast |
|---|---|---|---|
| `graphite` | #16181D | Dark surfaces, text on light | White 17.8:1 |
| `iron` | #2A2E36 | CTA bands, secondary dark | White 13.6:1 |
| `cobalt` | #1D4ED8 | Brand colour: primary buttons, links, labels and marks on light | on White 6.7:1; White text on it 6.7:1 |
| `cobalt-dark` | #1E40AF | Hover and pressed states | on White 8.7:1 |
| `signal` | #5B8CFF | Cobalt's role on dark surfaces (labels, marks, logo block) | on Graphite 5.6:1 (**not for text on light**) |
| `steel` | #A6ADB5 | Secondary text on dark | on Graphite 7.8:1 |
| `cloud` | #FFFFFF | Main light surface, text on dark | Graphite 17.8:1 |
| `mist` | #F5F7FA | Secondary light surface | Graphite 16.5:1 |
| `slate` | #4B5563 | Body text on light | on White 7.6:1 |
| `steel-dim` | #7D8691 | Tertiary text, graphite only | on Graphite 4.8:1 |

Superseded v1.0 palette: Obsidian #0B1119, Gunmetal #1F2B38, Muted Olive #899780, Deep Olive #56624F, Warm Ivory #F3F2EE, Paper #E7E6E0. Do not use.

Pattern: dark (graphite) header, heroes and closing bands for impact; white and mist sections for reading. Cobalt is used sparingly, for actions and the positioned block.

## Typography
- **Display:** Space Grotesk Variable, weight 500, tight tracking. Fluid utilities `text-display-xl | lg | md | sm` (CSS `clamp`).
- **Body:** Inter Variable, 16–17px, line height 1.6–1.75. `text-lead` for intros.
- **Labels:** `.eyebrow`: Space Grotesk, 12px, uppercase, 0.18em tracking, preceded by the cobalt square.

## Components
| Component | File | Notes |
|---|---|---|
| `Section` | `ui/primitives.tsx` | `tone`: dark · iron · light · mist; optional grid motif |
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
2. **Positioned block:** small cobalt square marking labels and list items.
3. **Isometric block compositions (`GeoArt`):** original, deterministic SVG artworks (nine variants: city, monolith, steps, array, stack, lattice, wall, core, horizon). Zero image weight, consistent palette, one cobalt "positioned" block per composition. They are conceptual graphics, not depictions of real facilities or products.

## Imagery and photography
Direction: industrial architecture, secure infrastructure, protective equipment, labs, rugged devices, training environments; cool, controlled light; no faces implying staff. All photography is treated identically by `Visual` (desaturated 55%, graphite gradient). Supply photos via the `photo` field of any `visual` in content (see CONTENT-GUIDE). Use only owned or licensed images, and **never** present stock or generated imagery as Block Position's own facilities, people, products or operations.

## Motion
- Scroll reveal: 800ms ease-out, 18px rise, staggered by `--reveal-delay`. Progressive enhancement: content is visible without JS.
- Hero: one-off rise on load + slow ambient scan line.
- Page transitions: View Transitions API cross-fade (where supported).
- `prefers-reduced-motion: reduce` removes all of the above.

## Interaction
Square corners throughout. Hover: arrow nudges 4px, borders shift to blue or graphite. Focus: 2px blue outline (Signal Blue on dark, Cobalt on light), 3px offset.
