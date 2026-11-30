import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { ReactNode } from "react";
import { ButtonLink, Container, DraftMarker, Eyebrow } from "@/components/ui/primitives";
import { GeoArt } from "@/components/visual/geo-art";
import type { Visual as VisualType } from "@/content/types";
import { absoluteUrl, showDrafts, siteEnv } from "@/lib/site-config";
import { JsonLd, breadcrumbJsonLd } from "@/lib/jsonld";
import { Visual } from "@/components/visual/visual";

export type Crumb = { label: string; href: string };

export function Breadcrumbs({ items }: { items: Crumb[] }) {
  const all = [{ label: "Home", href: "/" }, ...items];
  return (
    <>
      <nav aria-label="Breadcrumb">
        <ol className="flex flex-wrap items-center gap-1.5 text-sm text-steel">
          {all.map((c, i) => {
            const last = i === all.length - 1;
            return (
              <li key={c.href} className="flex items-center gap-1.5">
                {last ? (
                  <span aria-current="page" className="text-ivory">{c.label}</span>
                ) : (
                  <>
                    <Link href={c.href} className="hover:text-ivory">{c.label}</Link>
                    <ChevronRight aria-hidden className="size-3.5 text-steel-dim" />
                  </>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
      <JsonLd data={breadcrumbJsonLd(all.map((c) => ({ name: c.label, url: absoluteUrl(c.href) })))} />
    </>
  );
}

/** Dark page hero for interior pages, with optional visual. */
export function PageHero({
  eyebrow,
  number,
  title,
  intro,
  crumbs,
  visual,
  draftRef,
  children,
}: {
  eyebrow: string;
  number?: string;
  title: ReactNode;
  intro?: ReactNode;
  crumbs: Crumb[];
  visual?: VisualType;
  draftRef?: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-obsidian text-ivory">
      <div aria-hidden className="bg-grid-dark absolute inset-0 opacity-60" />
      <Container className="relative pt-10 pb-16 sm:pb-20 lg:pt-12 lg:pb-24">
        <Breadcrumbs items={crumbs} />
        <div className="mt-12 grid items-end gap-12 lg:mt-16 lg:grid-cols-12">
          <div className={visual ? "lg:col-span-7" : "lg:col-span-9"}>
            <Eyebrow number={number} tone="dark">{eyebrow}</Eyebrow>
            <h1 className="text-display-lg bp-rise mt-6">{title}</h1>
            {intro && <div className="text-lead mt-8 max-w-2xl text-steel">{intro}</div>}
            {draftRef && <DraftMarker approvalRef={draftRef} className="mt-6" />}
            {children}
          </div>
          {visual && (
            <div className="lg:col-span-5">
              <Visual visual={visual} priority className="aspect-[4/3] w-full" sizes="(min-width: 1024px) 40vw, 100vw" />
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}

export function CtaBand({
  title = "Let's Discuss Your Strategic Requirements.",
  text = "Whether you are defining a new requirement, strengthening existing capability or exploring a partnership, we would welcome a conversation.",
  primary = { label: "Discuss Your Requirements", href: "/contact" },
  secondary,
}: {
  title?: string;
  text?: string;
  primary?: { label: string; href: string };
  secondary?: { label: string; href: string };
}) {
  return (
    <section className="relative overflow-hidden bg-gunmetal text-ivory">
      <GeoArt variant="horizon" seed={77} className="absolute inset-0 size-full opacity-40" />
      <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-gunmetal via-gunmetal/90 to-gunmetal/40" />
      <Container className="relative py-20 lg:py-28">
        <div className="max-w-3xl" data-reveal>
          <Eyebrow tone="dark">Engage</Eyebrow>
          <h2 className="text-display-lg mt-6">{title}</h2>
          <p className="text-lead mt-6 max-w-2xl text-steel">{text}</p>
          <div className="mt-10 flex flex-wrap gap-4">
            <ButtonLink href={primary.href}>{primary.label}</ButtonLink>
            {secondary && <ButtonLink href={secondary.href} variant="secondary">{secondary.label}</ButtonLink>}
          </div>
        </div>
      </Container>
    </section>
  );
}

/** Thin top bar shown on staging/development only. */
export function EnvironmentBanner() {
  if (!showDrafts) return null;
  return (
    <aside aria-label="Environment notice" className="bg-[#c9a227] px-4 py-1.5 text-center font-mono text-[0.6875rem] tracking-wide text-obsidian">
      {siteEnv.toUpperCase()} PREVIEW · Proposed content awaiting client approval · Not for publication · Not indexed
    </aside>
  );
}
