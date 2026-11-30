import { ArrowDown } from "lucide-react";
import { ArticleCard, CapabilityCard, CategoryCard, SectorRow } from "@/components/sections/cards";
import { CtaBand } from "@/components/layout/page-parts";
import {
  ButtonLink,
  Container,
  DraftMarker,
  Eyebrow,
  Section,
  SectionHeader,
  TextLink,
} from "@/components/ui/primitives";
import { GeoArt } from "@/components/visual/geo-art";
import {
  approach,
  company,
  getArticleCategory,
  getArticles,
  getCapabilities,
  getPrinciples,
  getProductCategories,
  getSectors,
} from "@/content";
import { pageMetadata } from "@/lib/metadata";
import { cn } from "@/lib/utils";

export const metadata = {
  ...pageMetadata({
    title: `${company.proposition}`,
    description: `${company.heroSupporting} ${company.tagline}`,
    path: "/",
  }),
  title: { absolute: `${company.name} | ${company.proposition}` },
};

export default function HomePage() {
  const capabilities = getCapabilities();
  const categories = getProductCategories();
  const sectors = getSectors();
  const principles = getPrinciples().slice(0, 4);
  const articles = getArticles().slice(0, 3);

  // Editorial grid rhythm: 7/5, 4/4/4, then full-width.
  const spans = ["lg:col-span-7", "lg:col-span-5", "lg:col-span-4", "lg:col-span-4", "lg:col-span-4", "lg:col-span-12"];

  return (
    <>
      {/* ───────────── Hero ───────────── */}
      <section className="relative isolate overflow-hidden bg-obsidian text-ivory">
        <GeoArt variant="city" seed={14} className="absolute inset-0 -z-10 size-full opacity-90 lg:left-[30%] lg:w-[70%]" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-obsidian via-obsidian/85 to-obsidian/10" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-obsidian via-transparent to-transparent" />
        <div aria-hidden className="pointer-events-none absolute inset-y-0 right-0 -z-10 hidden w-[60%] overflow-hidden lg:block">
          <div className="bp-scan h-px w-full bg-gradient-to-r from-transparent via-olive/70 to-transparent" />
        </div>
        <Container className="flex min-h-[calc(100svh-5rem)] flex-col justify-end pt-24 pb-12 lg:pt-32">
          <div className="max-w-4xl">
            <p className="eyebrow bp-rise flex items-center gap-3 text-olive">
              <span aria-hidden className="inline-block size-2 bg-olive" />
              {company.proposition}
            </p>
            <h1 className="text-display-xl bp-rise mt-8" style={{ animationDelay: "80ms" }}>
              {company.heroHeadline[0]}
              <br />
              <span className="text-steel">{company.heroHeadline[1]}</span>
            </h1>
            <p className="text-lead bp-rise mt-8 max-w-2xl text-steel" style={{ animationDelay: "160ms" }}>
              {company.heroSupporting}
            </p>
            <div className="bp-rise mt-10 flex flex-wrap gap-4" style={{ animationDelay: "240ms" }}>
              <ButtonLink href="/capabilities">Explore Our Capabilities</ButtonLink>
              <ButtonLink href="/about-us" variant="secondary">About Block Position</ButtonLink>
            </div>
          </div>
          <div className="mt-20 grid gap-6 border-t border-line-dark pt-6 text-sm text-steel sm:grid-cols-3 lg:mt-28">
            {company.introduction.pillars.map((p) => (
              <div key={p.title} className="flex items-start gap-3">
                <span aria-hidden className="mt-1.5 size-1.5 shrink-0 bg-olive" />
                <p><span className="text-ivory">{p.title}.</span> {p.text}</p>
              </div>
            ))}
          </div>
          <a href="#introduction" className="mt-10 hidden items-center gap-2 self-start text-xs tracking-[0.18em] text-steel-dim uppercase hover:text-ivory lg:inline-flex">
            <ArrowDown aria-hidden className="size-3.5" /> Scroll
          </a>
        </Container>
      </section>

      {/* ───────────── 01 Corporate introduction ───────────── */}
      <Section id="introduction" tone="light">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5" data-reveal>
              <Eyebrow number="01">Who We Are</Eyebrow>
              <h2 className="text-display-md mt-6">{company.introduction.heading}</h2>
              <DraftMarker approvalRef="AR-002" className="mt-6" />
            </div>
            <div className="space-y-6 text-lead text-slate lg:col-span-6 lg:col-start-7" data-reveal>
              {company.introduction.body.map((p) => <p key={p.slice(0, 20)}>{p}</p>)}
              <TextLink href="/about-us" className="pt-2">About Us</TextLink>
            </div>
          </div>
          {/* Integration diagram: expertise + technology + equipment */}
          <div className="mt-20 grid border border-line-light sm:grid-cols-3" data-reveal>
            {company.introduction.pillars.map((p, i) => (
              <div key={p.title} className={cn("relative p-8 lg:p-10", i > 0 && "border-t border-line-light sm:border-t-0 sm:border-l")}>
                <div aria-hidden className="flex gap-1">
                  {[0, 1, 2].map((k) => (
                    <span key={k} className={cn("size-3", k === i ? "bg-olive-deep" : "bg-obsidian/12")} />
                  ))}
                </div>
                <h3 className="mt-8 font-display text-xl font-medium tracking-tight">{p.title}</h3>
                <p className="mt-3 text-[0.9375rem] leading-relaxed text-slate">{p.text}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* ───────────── 02 Capabilities ───────────── */}
      <Section tone="dark" grid>
        <Container>
          <SectionHeader
            tone="dark"
            number="02"
            eyebrow="Our Capabilities"
            title="Six integrated practices. One accountable partner."
            intro="Each practice stands on its own. Together they cover the full journey from understanding a requirement to sustaining capability in service."
            action={<TextLink href="/capabilities" tone="dark">All capabilities</TextLink>}
          />
          <DraftMarker approvalRef="AR-010 to AR-015" className="mt-8" />
          <div className="mt-14 grid gap-5 lg:grid-cols-12">
            {capabilities.map((c, i) => (
              <CapabilityCard
                key={c.slug}
                capability={c}
                layout={i === 5 ? "wide" : "stack"}
                className={spans[i] ?? "lg:col-span-4"}
              />
            ))}
          </div>
        </Container>
      </Section>

      {/* ───────────── 03 Products & Systems ───────────── */}
      <Section tone="paper">
        <Container>
          <SectionHeader
            number="03"
            eyebrow="Products & Systems"
            title="Equipment and systems, specified against the requirement."
            intro="Our portfolio is presented as part of a wider capability offer. Product information is provided on enquiry, and products are presented only with verified manufacturer information."
            action={<TextLink href="/products-and-systems">View the portfolio</TextLink>}
          />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((c, i) => <CategoryCard key={c.slug} category={c} index={i} />)}
          </div>
        </Container>
      </Section>

      {/* ───────────── 04 Sectors ───────────── */}
      <Section tone="dark">
        <Container>
          <SectionHeader
            tone="dark"
            number="04"
            eyebrow="Sectors We Serve"
            title="Built for institutions with serious responsibilities."
            intro="The organisations we are established to support share a common need: capability they can rely on when it matters."
            action={<TextLink href="/sectors" tone="dark">All sectors</TextLink>}
          />
          <DraftMarker label="Sector list awaiting client confirmation" approvalRef="AR-040 to AR-045" className="mt-8" />
          <ul className="mt-14 border-b border-line-dark">
            {sectors.map((s, i) => <SectorRow key={s.slug} sector={s} index={i} />)}
          </ul>
        </Container>
      </Section>

      {/* ───────────── 05 Approach ───────────── */}
      <Section tone="light">
        <Container>
          <SectionHeader
            number="05"
            eyebrow="Our Approach"
            title="A disciplined path from requirement to performance."
            intro="Every engagement follows the same five-stage discipline, scaled to the size and sensitivity of the requirement."
          />
          <DraftMarker approvalRef={approach.approvalRef} className="mt-8" />
          <ol className="relative mt-16 grid gap-10 md:grid-cols-5 md:gap-6">
            <span aria-hidden className="absolute top-[7px] right-0 left-0 hidden h-px bg-obsidian/15 md:block" />
            {approach.steps.map((s, i) => (
              <li key={s.number} className="relative" data-reveal style={{ ["--reveal-delay" as string]: `${i * 90}ms` }}>
                <span aria-hidden className={cn("relative block size-3.5 border-2 border-ivory outline outline-obsidian/30", i === 0 ? "bg-olive-deep" : "bg-obsidian")} />
                <p className="mt-6 font-display text-sm text-olive-deep tabular-nums">{s.number}</p>
                <h3 className="mt-2 font-display text-lg font-medium tracking-tight">{s.title}</h3>
                <p className="mt-3 text-[0.9375rem] leading-relaxed text-slate">{s.text}</p>
              </li>
            ))}
          </ol>
        </Container>
      </Section>

      {/* ───────────── 06 Technology & Partnerships ───────────── */}
      <section className="relative overflow-hidden bg-obsidian text-ivory">
        <div className="grid lg:grid-cols-2">
          <div className="relative min-h-80 lg:min-h-[40rem]">
            <GeoArt variant="core" seed={8} className="absolute inset-0 size-full" />
          </div>
          <div className="flex items-center">
            <div className="max-w-xl px-5 py-20 sm:px-8 lg:px-16 lg:py-28" data-reveal>
              <Eyebrow number="06" tone="dark">Technology & Partnerships</Eyebrow>
              <h2 className="text-display-md mt-6">Capability is increasingly built through collaboration.</h2>
              <div className="mt-6 space-y-5 text-[1.0625rem] leading-relaxed text-steel">
                <p>No single organisation holds every technology, product and specialism that modern security demands. Institutions are best served when technology providers, equipment manufacturers and professional services organisations work together around a clearly defined requirement.</p>
                <p>Block Position intends to build a carefully selected network of collaborators who share its standards of quality, compliance and conduct, and to bring their strengths together for clients.</p>
              </div>
              <div className="mt-10 flex flex-wrap gap-4">
                <ButtonLink href="/partnerships#enquiry">Partnership Enquiry</ButtonLink>
                <ButtonLink href="/partnerships" variant="secondary">Partnership Models</ButtonLink>
              </div>
              <DraftMarker approvalRef="AR-050" className="mt-6" />
            </div>
          </div>
        </div>
      </section>

      {/* ───────────── 07 Corporate responsibility ───────────── */}
      <Section tone="paper">
        <Container>
          <SectionHeader
            number="07"
            eyebrow="Corporate Responsibility"
            title="Responsibility is part of the specification."
            intro="In defence and security, how something is done matters as much as what is delivered. Ethics, responsible procurement, regulatory compliance and sound governance shape every engagement."
            action={<TextLink href="/corporate-responsibility">Our principles</TextLink>}
          />
          <DraftMarker label="Policy statements: client and legal approval required" approvalRef="AR-060 to AR-068" className="mt-8" />
          <div className="mt-14 grid gap-px bg-line-light sm:grid-cols-2 lg:grid-cols-4">
            {principles.map((p) => (
              <div key={p.slug} className="bg-paper p-8" data-reveal>
                <span aria-hidden className="block h-0.5 w-8 bg-olive-deep" />
                <h3 className="mt-6 font-display text-lg font-medium tracking-tight">{p.title}</h3>
                <p className="mt-3 text-[0.9375rem] leading-relaxed text-slate">{p.statement}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* ───────────── 08 Insights (hidden when nothing is published) ───────────── */}
      {articles.length > 0 && (
        <Section tone="light">
          <Container>
            <SectionHeader
              number="08"
              eyebrow="Insights"
              title="Perspectives on security, technology and capability."
              action={<TextLink href="/insights">All insights</TextLink>}
            />
            <div className="mt-14 grid gap-10 md:grid-cols-3">
              {articles.map((a) => <ArticleCard key={a.slug} article={a} category={getArticleCategory(a.category)} />)}
            </div>
          </Container>
        </Section>
      )}

      <CtaBand
        text="We welcome conversations with government institutions, defence and security organisations, infrastructure operators, corporate security teams and prospective partners. Tell us about your requirement and the right person will respond."
        secondary={{ label: "Partnership Enquiry", href: "/partnerships#enquiry" }}
      />
    </>
  );
}
