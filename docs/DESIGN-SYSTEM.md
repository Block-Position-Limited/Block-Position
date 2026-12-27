# Design System

The interactive version is the `/brand-guidelines` page. Tokens live in `src/app/globals.css` (`@theme`).

## Logo: the Block Mark (v3.1, December 2026)
The logo was replaced in December 2026 at the request of the Block Position Chairman. Master artwork supplied by Block Position is stored in `brand-source/block-position-logo-2026-12.svg` (Illustrator and PDF originals are held in the brand pack). The colour palette did not change.

- **Primary logo:** a solid square block mark with interlocking arcs cut into it, beside a heavy two-line wordmark (`BLOCK` / `POSITION`). Use as supplied; do not reset the type or rearrange the lines.
- **Block mark:** the square on its own, for the favicon, social avatars and small spaces.
- **Colour rule:** the block mark is always Signal Orange (#E8612C). The wordmark is Deep Teal (#0D3B3F) on light backgrounds and White on dark backgrounds. One-colour (black) versions exist for single-colour print.
- **Files:** `public/brand/block-position-primary-{light,dark,mono}.svg`, `block-position-monogram-{light,dark,mono}.svg` (block mark), `block-position-favicon.svg`.
- **Clear space:** a quarter of the block mark's width on all sides. **Minimum:** 140px wide (primary, screen), 35mm (print); 16px (block mark).
- Regenerate all logo assets with `node scripts/generate-brand-assets.mjs`; it reads the master SVG.
- The previous "Positioned Block" logo (v1.0 to v3.0) is superseded. The small orange square used for labels and in the isometric artwork remains as a graphic motif.

## Colour (v3.0, Teal and Signal, December 2026)
The palette changed in December 2026 at the client's request so that Block Position stands apart from related brands (navy, gold and ivory). The logo geometry did not change. Token names are semantic (`ink`, `accent`, `brand`, `signal`), so a future palette change only edits the values in `src/app/globals.css`.

| Token | Name | Hex | Use | Key contrast |
|---|---|---|---|---|
| `ink` | Deep Teal | #0D3B3F | Dark surfaces, text on light | White 12.3:1 |
| `ink-2` | Raised Teal | #0F4246 | Raised surface on Deep Teal | White 11.1:1 |
| `ink-3` | Teal | #134B50 | CTA bands, secondary dark | White 9.8:1 |
| `brand` | Signal Orange | #E8612C | Logo block, fills, graphic marks only | Graphic 3.6:1 on Deep Teal |
| `accent` | Burnt Orange | #C2410C | Buttons, links, labels on light | on White 5.2:1; White text on it 5.2:1 |
| `accent-dark` | Rust | #9A3412 | Hover and pressed states | on White 7.3:1 |
| `signal` | Ember | #F79A6B | Labels and marks on dark | on Deep Teal 5.7:1 (**not for text on light**) |
| `steel` | Sea Grey | #B5CACC | Secondary text on dark | on Deep Teal 7.2:1 |
| `steel-dim` | Dim Sea Grey | #97B4B7 | Tertiary text, Deep Teal only | 5.6:1 |
| `cloud` | White | #FFFFFF | Main light surface, text on dark | Deep Teal 12.3:1 |
| `mist` | Mist | #F4F7F6 | Secondary light surface | Deep Teal 11.4:1 |
| `slate` | Slate | #3F5A5D | Body text on light | on White 7.4:1 |

Superseded palettes, do not use: v1.0 Obsidian, Olive and Ivory (#0B1119, #899780, #F3F2EE); v2.0 Graphite and Cobalt (#16181D, #1D4ED8, #5B8CFF), which was previewed on 12 December 2026 and replaced the same day.

Pattern: Deep Teal header, heroes and closing bands for impact; white and mist sections for reading. Orange is used sparingly, for actions and the positioned block.

## Typography
- **Display:** Space Grotesk Variable, weight 500, tight tracking. Fluid utilities `text-display-xl | lg | md | sm` (CSS `clamp`).
- **Body:** Inter Variable, 16–17px, line height 1.6–1.75. `text-lead` for intros.
- **Labels:** `.eyebrow`: Space Grotesk, 12px, uppercase, 0.18em tracking, preceded by the orange square.

## Components
| Component | File | Notes |
|---|---|---|
| `Section` | `ui/primitives.tsx` | `tone`: dark · band · light · mist; optional grid motif |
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
2. **Positioned block:** small orange square marking labels and list items.
3. **Isometric block compositions (`GeoArt`):** original, deterministic SVG artworks (nine variants: city, monolith, steps, array, stack, lattice, wall, core, horizon). Zero image weight, consistent palette, one orange "positioned" block per composition. They are conceptual graphics, not depictions of real facilities or products.

## Imagery and photography
Direction: industrial architecture, secure infrastructure, protective equipment, labs, rugged devices, training environments; cool, controlled light; no faces implying staff. All photography is treated identically by `Visual` (desaturated 55%, deep teal gradient). Supply photos via the `photo` field of any `visual` in content (see CONTENT-GUIDE). Use only owned or licensed images, and **never** present stock or generated imagery as Block Position's own facilities, people, products or operations.

## Motion
- Scroll reveal: 800ms ease-out, 18px rise, staggered by `--reveal-delay`. Progressive enhancement: content is visible without JS.
- Hero: one-off rise on load + slow ambient scan line.
- Page transitions: View Transitions API cross-fade (where supported).
- `prefers-reduced-motion: reduce` removes all of the above.

## Interaction
Square corners throughout. Hover: arrow nudges 4px, borders shift to orange or deep teal. Focus: 2px orange outline (Ember on dark, Burnt Orange on light), 3px offset.
