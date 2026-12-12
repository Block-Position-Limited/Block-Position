import Image from "next/image";
import {
  ArrowRight,
  Boxes,
  Cpu,
  GraduationCap,
  Handshake,
  Lock,
  Network,
  Shield,
  Truck,
} from "lucide-react";
import { PageHero } from "@/components/layout/page-parts";
import { ButtonLink, Container, DraftMarker, Eyebrow, Section, TextLink } from "@/components/ui/primitives";
import { Logo, Monogram } from "@/components/brand/logo";
import { GeoArt } from "@/components/visual/geo-art";
import type { ArtVariant } from "@/content/types";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Digital Brand Guidelines",
  description: "Block Position digital brand guidelines: logo concepts, colour, typography, iconography, motifs and interaction styles.",
  path: "/brand-guidelines",
  noindex: true,
});

const palette = [
  { name: "Graphite", hex: "#16181D", role: "Primary dark surface, primary text on light", cls: "bg-graphite text-cloud", pairs: "White 17.8:1" },
  { name: "Iron", hex: "#2A2E36", role: "Secondary dark surface, CTA bands", cls: "bg-iron text-cloud", pairs: "White 13.6:1" },
  { name: "Cobalt", hex: "#1D4ED8", role: "Brand colour: primary buttons, links, labels and marks on light, the positioned block", cls: "bg-cobalt text-cloud", pairs: "on White 6.7:1" },
  { name: "Signal Blue", hex: "#5B8CFF", role: "Cobalt for labels, marks and the positioned block on dark", cls: "bg-signal text-graphite", pairs: "on Graphite 5.6:1. Not for text on light" },
  { name: "Steel", hex: "#A6ADB5", role: "Secondary text and lines on dark", cls: "bg-steel text-graphite", pairs: "on Graphite 7.8:1" },
  { name: "White", hex: "#FFFFFF", role: "Primary light surface, text on dark", cls: "bg-cloud text-graphite border border-line-light", pairs: "Graphite 17.8:1" },
  { name: "Slate", hex: "#4B5563", role: "Body copy on light", cls: "bg-slate text-cloud", pairs: "on White 7.6:1" },
  { name: "Mist", hex: "#F5F7FA", role: "Secondary light surface", cls: "bg-mist text-graphite border border-line-light", pairs: "Graphite 16.5:1" },
];

const logos = [
  { file: "block-position-primary-dark.svg", label: "Primary · dark backgrounds", bg: "bg-graphite", w: 340, h: 48 },
  { file: "block-position-primary-light.svg", label: "Primary · light backgrounds", bg: "bg-cloud border border-line-light", w: 340, h: 48 },
  { file: "block-position-secondary-dark.svg", label: "Secondary (stacked) · dark", bg: "bg-graphite", w: 220, h: 90 },
  { file: "block-position-secondary-light.svg", label: "Secondary (stacked) · light", bg: "bg-cloud border border-line-light", w: 220, h: 90 },
  { file: "block-position-monogram-dark.svg", label: "Monogram · dark", bg: "bg-graphite", w: 72, h: 72 },
  { file: "block-position-monogram-light.svg", label: "Monogram · light", bg: "bg-cloud border border-line-light", w: 72, h: 72 },
];

const icons = [
  { I: Shield, n: "Defence & security" }, { I: Boxes, n: "Equipment" }, { I: Cpu, n: "Technology" }, { I: Lock, n: "Cyber" },
  { I: GraduationCap, n: "Training" }, { I: Truck, n: "Logistics" }, { I: Network, n: "Integration" }, { I: Handshake, n: "Partnership" },
];

const arts: ArtVariant[] = ["city", "monolith", "steps", "array", "stack", "lattice", "wall", "core", "horizon"];

export default function BrandPage() {
  return (
    <>
      <PageHero
        eyebrow="Brand"
        title="Digital brand guidelines."
        intro="The visual identity concept for Block Position: built from blocks, alignment and precise positioning. All logo concepts require client approval before production use."
        crumbs={[{ label: "Brand Guidelines", href: "/brand-guidelines" }]}
        draftRef="AR-080"
      />

      <Section tone="light">
        <Container>
          <Eyebrow number="01">Logo Concept</Eyebrow>
          <div className="mt-8 grid gap-12 lg:grid-cols-2">
            <div>
              <h2 className="text-display-md">The Positioned Block.</h2>
              <div className="mt-6 space-y-4 text-slate">
                <p>The monogram is a 48-unit square built from three blocks: a stem and two bowls that read as both <strong>B</strong> and <strong>P</strong>. A single cobalt module locks into the top-right grid position, completing the square.</p>
                <p>The idea: capability is assembled from precise parts, and position is what turns parts into advantage. The wordmark is set in Space Grotesk Medium with wide tracking for an engineered, institutional voice.</p>
              </div>
              <ul className="mt-8 space-y-2 text-sm text-slate">
                <li><strong className="text-graphite">Clear space:</strong> the width of the cobalt module (⅙ of the mark) on all sides.</li>
                <li><strong className="text-graphite">Minimum size:</strong> primary logo 120px wide on screen; monogram 16px.</li>
                <li><strong className="text-graphite">Never:</strong> recolour the cobalt module, rotate, outline, add effects or place on busy imagery.</li>
              </ul>
            </div>
            <div className="flex items-center justify-center bg-graphite p-12 text-cloud">
              <Monogram className="size-40" />
            </div>
          </div>
          <div className="mt-12 grid gap-4 sm:grid-cols-2">
            {logos.map((l) => (
              <figure key={l.file} className="flex flex-col">
                <div className={`flex h-44 items-center justify-center p-8 ${l.bg}`}>
                  <Image src={`/brand/${l.file}`} alt={l.label} width={l.w} height={l.h} unoptimized className="max-h-24 w-auto" />
                </div>
                <figcaption className="mt-3 flex items-center justify-between text-sm">
                  <span>{l.label}</span>
                  <a href={`/brand/${l.file}`} download className="underline underline-offset-4">Download SVG</a>
                </figcaption>
              </figure>
            ))}
          </div>
        </Container>
      </Section>

      <Section tone="mist">
        <Container>
          <Eyebrow number="02">Colour System</Eyebrow>
          <p className="mt-6 max-w-3xl text-slate">Version 2.0 (December 2026) moves Block Position to Graphite and Cobalt, a light-led palette that is distinct from related brands. Every text pairing meets WCAG 2.2 AA contrast. Cobalt carries the brand on light surfaces; Signal Blue does the same job on dark surfaces, where Cobalt is too dark to read.</p>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {palette.map((c) => (
              <div key={c.hex} className="flex flex-col">
                <div className={`flex h-32 items-end p-4 font-display text-lg ${c.cls}`}>{c.name}</div>
                <p className="mt-3 font-mono text-sm">{c.hex}</p>
                <p className="mt-1 text-sm text-slate">{c.role}</p>
                <p className="mt-1 text-xs text-slate">Contrast: {c.pairs}</p>
              </div>
            ))}
          </div>
          <p className="mt-10 text-sm text-slate">Usage: light-led. White and Mist carry most of the page; Graphite is reserved for high-impact sections such as heroes and CTAs. Cobalt is used sparingly, for actions and the positioned block.</p>
        </Container>
      </Section>

      <Section tone="light">
        <Container>
          <Eyebrow number="03">Typography</Eyebrow>
          <div className="mt-10 grid gap-12 lg:grid-cols-2">
            <div>
              <p className="text-sm text-slate">Headlines: Space Grotesk (variable, 500)</p>
              <p className="text-display-lg mt-3">Strategic Capability.</p>
              <p className="text-display-md mt-3">Operational Confidence.</p>
              <p className="text-display-sm mt-3">Precision and reliability.</p>
            </div>
            <div>
              <p className="text-sm text-slate">Body: Inter (variable, 400/500)</p>
              <p className="text-lead mt-3">Lead text sets context with generous line height for comfortable reading on every screen size.</p>
              <p className="mt-4 text-slate">Body text is set at 16–17px with a 1.6–1.75 line height. Labels use Space Grotesk in uppercase with 0.18em tracking.</p>
              <p className="eyebrow mt-6 text-cobalt">Eyebrow label · 0.18em tracking</p>
              <p className="mt-6 text-sm text-slate">The type scale is fluid (CSS clamp), scaling smoothly from mobile to large desktop without breakpoint jumps.</p>
            </div>
          </div>
        </Container>
      </Section>

      <Section tone="dark">
        <Container>
          <Eyebrow number="04" tone="dark">Buttons & Interaction</Eyebrow>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <ButtonLink href="/brand-guidelines">Primary action</ButtonLink>
            <ButtonLink href="/brand-guidelines" variant="secondary">Secondary action</ButtonLink>
            <TextLink href="/brand-guidelines" tone="dark">Text link</TextLink>
          </div>
          <ul className="mt-10 max-w-3xl space-y-2 text-sm text-steel">
            <li>Square corners throughout: the brand is built from blocks.</li>
            <li>Arrows translate 4px on hover; colour transitions 200ms; reveals 800ms with a precise ease-out curve.</li>
            <li>Focus: 2px blue outline (Signal Blue on dark, Cobalt on light) offset 3px, always visible for keyboard users.</li>
            <li>Motion is removed entirely when the user requests reduced motion.</li>
          </ul>
        </Container>
      </Section>

      <Section tone="light">
        <Container>
          <Eyebrow number="05">Iconography</Eyebrow>
          <p className="mt-6 max-w-3xl text-slate">Lucide line icons at 1.5px stroke, used sparingly as functional markers, never decoration. No shields-with-crosshairs, flags or camouflage motifs.</p>
          <ul className="mt-10 grid grid-cols-2 gap-px border border-line-light bg-line-light sm:grid-cols-4">
            {icons.map(({ I, n }) => (
              <li key={n} className="flex flex-col items-start gap-4 bg-cloud p-6">
                <I aria-hidden className="size-6 text-cobalt" strokeWidth={1.5} />
                <span className="text-sm">{n}</span>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <Section tone="mist">
        <Container>
          <Eyebrow number="06">Graphic Motifs & Imagery</Eyebrow>
          <div className="mt-6 grid gap-6 text-slate lg:grid-cols-2">
            <p>Three motifs carry the identity: the <strong className="text-graphite">positioning grid</strong> (a 72px hairline grid behind dark sections), the <strong className="text-graphite">positioned block</strong> (a small cobalt square marking labels and list items), and <strong className="text-graphite">isometric block compositions</strong>: original generated artworks evoking industrial architecture and infrastructure.</p>
            <p>Photography direction: industrial architecture, secure infrastructure, equipment, laboratories and training environments, shot with cool, controlled light. All photography receives the same treatment: desaturated, with a graphite gradient. Conceptual imagery must never be presented as Block Position&rsquo;s own facilities, people or products.</p>
          </div>
          <div className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-3">
            {arts.map((a, i) => (
              <figure key={a}>
                <GeoArt variant={a} seed={i + 3} className="aspect-[4/3] w-full" />
                <figcaption className="mt-2 font-mono text-xs text-slate">art: &quot;{a}&quot;</figcaption>
              </figure>
            ))}
          </div>
        </Container>
      </Section>

      <Section tone="light">
        <Container className="max-w-4xl">
          <Eyebrow number="07">Voice</Eyebrow>
          <h2 className="text-display-md mt-6">Institutional, precise, restrained.</h2>
          <ul className="mt-8 space-y-3 text-slate">
            <li className="flex gap-3"><ArrowRight aria-hidden className="mt-1 size-4 shrink-0 text-cobalt" />Lead with the client&rsquo;s requirement, not our features.</li>
            <li className="flex gap-3"><ArrowRight aria-hidden className="mt-1 size-4 shrink-0 text-cobalt" />State only what is true and verifiable. No superlatives, no inflated claims.</li>
            <li className="flex gap-3"><ArrowRight aria-hidden className="mt-1 size-4 shrink-0 text-cobalt" />Prefer concrete nouns and short sentences. British English.</li>
            <li className="flex gap-3"><ArrowRight aria-hidden className="mt-1 size-4 shrink-0 text-cobalt" />Discretion is part of the brand: never name clients or engagements without written approval.</li>
          </ul>
          <div className="mt-12 flex items-center gap-6 bg-graphite p-8 text-cloud"><Logo className="h-8" /></div>
          <DraftMarker approvalRef="AR-080" className="mt-6" />
        </Container>
      </Section>
    </>
  );
}
