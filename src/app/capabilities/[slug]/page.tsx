import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { CtaBand, PageHero } from "@/components/layout/page-parts";
import { CapabilityCard } from "@/components/sections/cards";
import { Container, Eyebrow, Section, SectionHeader } from "@/components/ui/primitives";
import { getCapabilities, getCapability, getProductCategory, getSector } from "@/content";
import { JsonLd, serviceJsonLd } from "@/lib/jsonld";
import { pageMetadata } from "@/lib/metadata";

export const dynamicParams = false;
export const generateStaticParams = () => getCapabilities().map((c) => ({ slug: c.slug }));

export async function generateMetadata({ params }: PageProps<"/capabilities/[slug]">): Promise<Metadata> {
  const c = getCapability((await params).slug);
  if (!c) return {};
  return pageMetadata({ title: c.title, description: c.summary, path: `/capabilities/${c.slug}` });
}

export default async function CapabilityPage({ params }: PageProps<"/capabilities/[slug]">) {
  const c = getCapability((await params).slug);
  if (!c) notFound();
  const sectors = c.relatedSectors.map(getSector).filter((s) => s !== undefined);
  const categories = c.relatedProductCategories.map(getProductCategory).filter((x) => x !== undefined);
  const others = getCapabilities().filter((o) => o.slug !== c.slug).slice(0, 3);

  return (
    <>
      <PageHero
        eyebrow="Capability"
        number={c.number}
        title={c.title}
        intro={c.intro}
        crumbs={[{ label: "Capabilities", href: "/capabilities" }, { label: c.title, href: `/capabilities/${c.slug}` }]}
        visual={c.visual}
        draftRef={c.approvalRef}
      />

      <Section tone="light">
        <Container>
          <SectionHeader number="01" eyebrow="Areas of Focus" title="What this practice covers." />
          <div className="mt-14 grid gap-px border border-line-light bg-line-light sm:grid-cols-2 lg:grid-cols-3">
            {c.areas.map((a, i) => (
              <div key={a.title} className="bg-ivory p-8" data-reveal style={{ ["--reveal-delay" as string]: `${(i % 3) * 70}ms` }}>
                <span className="font-display text-xs text-olive-deep tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-4 font-display text-xl font-medium tracking-tight">{a.title}</h3>
                <p className="mt-3 text-[0.9375rem] leading-relaxed text-slate">{a.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      <Section tone="paper">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <Eyebrow number="02">Intended Outcomes</Eyebrow>
              <h2 className="text-display-md mt-6">What clients should expect.</h2>
            </div>
            <ul className="space-y-4 lg:col-span-6 lg:col-start-7">
              {c.outcomes.map((o) => (
                <li key={o} className="flex gap-4 border-b border-line-light pb-4 text-lg" data-reveal>
                  <span aria-hidden className="mt-2.5 size-2 shrink-0 bg-olive-deep" />
                  {o}
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </Section>

      {(sectors.length > 0 || categories.length > 0) && (
        <Section tone="light">
          <Container>
            <div className="grid gap-12 lg:grid-cols-2">
              {sectors.length > 0 && (
                <div>
                  <Eyebrow number="03">Relevant Sectors</Eyebrow>
                  <ul className="mt-8 border-t border-line-light">
                    {sectors.map((s) => (
                      <li key={s.slug}>
                        <Link href={`/sectors/${s.slug}`} className="group flex items-center justify-between border-b border-line-light py-5 font-display text-lg">
                          {s.title}
                          <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {categories.length > 0 && (
                <div>
                  <Eyebrow number="04">Related Products & Systems</Eyebrow>
                  <ul className="mt-8 border-t border-line-light">
                    {categories.map((p) => (
                      <li key={p.slug}>
                        <Link href={`/products-and-systems/${p.slug}`} className="group flex items-center justify-between border-b border-line-light py-5 font-display text-lg">
                          {p.title}
                          <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </Container>
        </Section>
      )}

      <Section tone="dark">
        <Container>
          <SectionHeader tone="dark" eyebrow="Other Capabilities" title="Explore the wider offer." />
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {others.map((o) => <CapabilityCard key={o.slug} capability={o} />)}
          </div>
        </Container>
      </Section>

      <CtaBand title={`Discuss ${c.title.toLowerCase()} requirements.`} />
      <JsonLd data={serviceJsonLd(c.title, c.summary, `/capabilities/${c.slug}`)} />
    </>
  );
}
