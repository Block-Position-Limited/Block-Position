import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CtaBand, PageHero } from "@/components/layout/page-parts";
import { CapabilityCard } from "@/components/sections/cards";
import { Container, Eyebrow, Section, SectionHeader } from "@/components/ui/primitives";
import { getCapability, getSector, getSectors } from "@/content";
import { pageMetadata } from "@/lib/metadata";

export const dynamicParams = false;
export const generateStaticParams = () => getSectors().map((s) => ({ slug: s.slug }));

export async function generateMetadata({ params }: PageProps<"/sectors/[slug]">): Promise<Metadata> {
  const s = getSector((await params).slug);
  if (!s) return {};
  return pageMetadata({ title: s.title, description: s.summary, path: `/sectors/${s.slug}` });
}

export default async function SectorPage({ params }: PageProps<"/sectors/[slug]">) {
  const s = getSector((await params).slug);
  if (!s) notFound();
  const caps = s.relevantCapabilities.map(getCapability).filter((x) => x !== undefined);

  return (
    <>
      <PageHero
        eyebrow="Sector"
        title={s.title}
        intro={s.summary}
        crumbs={[{ label: "Sectors", href: "/sectors" }, { label: s.title, href: `/sectors/${s.slug}` }]}
        visual={s.visual}
        draftRef={s.approvalRef}
      />

      <Section tone="light">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <Eyebrow number="01">The Context</Eyebrow>
              <h2 className="text-display-md mt-6">The challenges this sector faces.</h2>
            </div>
            <div className="lg:col-span-6 lg:col-start-7">
              <p className="text-lead text-slate">{s.context}</p>
              <ul className="mt-10 border-t border-line-light">
                {s.challenges.map((c, i) => (
                  <li key={c} className="flex gap-5 border-b border-line-light py-5" data-reveal>
                    <span className="font-display text-sm text-olive-deep tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                    <span className="text-lg">{c}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </Section>

      <Section tone="dark" grid>
        <Container>
          <SectionHeader
            tone="dark"
            number="02"
            eyebrow="Applicable Capabilities"
            title="How our capabilities apply."
            intro="These practices are most relevant to the challenges above. They can be engaged individually or as an integrated programme."
          />
          <div className="mt-14 grid gap-5 md:grid-cols-2">
            {caps.map((c) => <CapabilityCard key={c.slug} capability={c} />)}
          </div>
        </Container>
      </Section>

      <Section tone="paper">
        <Container>
          <SectionHeader number="03" eyebrow="Value to Clients" title="What we aim to bring." />
          <div className="mt-12 grid gap-px border border-line-light bg-line-light md:grid-cols-3">
            {s.value.map((v) => (
              <div key={v} className="bg-paper p-8" data-reveal>
                <span aria-hidden className="block h-0.5 w-8 bg-olive-deep" />
                <p className="mt-6 font-display text-xl font-medium tracking-tight">{v}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      <CtaBand
        title={`Discuss your ${s.title.toLowerCase()} requirements.`}
        primary={{ label: "Institutional Enquiry", href: "/contact?category=institutional" }}
      />
    </>
  );
}
