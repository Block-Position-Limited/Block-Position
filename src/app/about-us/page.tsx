import { CtaBand, PageHero } from "@/components/layout/page-parts";
import { Container, DraftMarker, Eyebrow, Section, SectionHeader, TextLink } from "@/components/ui/primitives";
import { Monogram } from "@/components/brand/logo";
import { company, getCapabilities } from "@/content";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "About Us",
  description:
    "Block Position is a defence, security and strategic technology company bringing professional expertise, security technology and equipment solutions together under one accountable relationship.",
  path: "/about-us",
});

export default function AboutPage() {
  const facts = [
    { label: "Company name", value: company.name },
    { label: "Registered entity", value: company.legalName },
    { label: "Registration", value: company.registration ? `${company.registration.number} (${company.registration.jurisdiction})` : null },
    { label: "Registered office", value: company.registeredAddress },
    { label: "Website", value: company.domain },
  ].filter((f) => f.value);

  return (
    <>
      <PageHero
        eyebrow="About Us"
        title={<>Capability you can rely on, delivered with integrity.</>}
        intro={company.introduction.body[0]}
        crumbs={[{ label: "About Us", href: "/about-us" }]}
        visual={{ art: "monolith", seed: 51 }}
        draftRef="AR-001 to AR-006"
      />

      {/* Overview + purpose */}
      <Section tone="light">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5" data-reveal>
              <Eyebrow number="01">Company Overview</Eyebrow>
              <h2 className="text-display-md mt-6">{company.introduction.heading}</h2>
            </div>
            <div className="text-lead space-y-6 text-slate lg:col-span-6 lg:col-start-7" data-reveal>
              {company.introduction.body.map((p) => <p key={p.slice(0, 24)}>{p}</p>)}
            </div>
          </div>
          <div className="mt-20 border-t border-line-light pt-12" data-reveal>
            <Eyebrow number="02">Corporate Purpose</Eyebrow>
            <p className="text-display-sm mt-6 max-w-4xl">{company.purpose}</p>
          </div>
        </Container>
      </Section>

      {/* Mission & vision */}
      <Section tone="dark" grid>
        <Container>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Eyebrow number="03" tone="dark">Mission & Vision</Eyebrow>
            <DraftMarker label="Draft statements proposed for client approval" approvalRef="AR-003" />
          </div>
          <div className="mt-12 grid gap-px bg-line-dark lg:grid-cols-2">
            {[
              { k: "Mission", v: company.mission },
              { k: "Vision", v: company.vision },
            ].map((m) => (
              <div key={m.k} className="bg-obsidian p-8 sm:p-12" data-reveal>
                <Monogram className="size-7 text-steel" />
                <h2 className="mt-10 eyebrow text-olive">{m.k}</h2>
                <p className="text-display-sm mt-5 text-ivory">{m.v}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* Strategic priorities */}
      <Section tone="light">
        <Container>
          <SectionHeader
            number="04"
            eyebrow="Strategic Priorities"
            title="Where we will focus."
            intro="Five priorities guide how Block Position is building its business and its relationships."
          />
          <ol className="mt-14 divide-y divide-line-light border-y border-line-light">
            {company.strategicPriorities.map((p, i) => (
              <li key={p.title} className="grid gap-3 py-7 sm:grid-cols-[5rem_1fr_1.4fr] sm:gap-8" data-reveal>
                <span className="font-display text-sm text-olive-deep tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="font-display text-xl font-medium tracking-tight">{p.title}</h3>
                <p className="text-slate">{p.text}</p>
              </li>
            ))}
          </ol>
        </Container>
      </Section>

      {/* Values */}
      <Section tone="paper">
        <Container>
          <SectionHeader number="05" eyebrow="Corporate Values" title="The standards behind every engagement." />
          <div className="mt-14 grid gap-px bg-line-light sm:grid-cols-2 lg:grid-cols-5">
            {company.values.map((v) => (
              <div key={v.title} className="bg-paper p-7" data-reveal>
                <span aria-hidden className="block size-2.5 bg-olive-deep" />
                <h3 className="mt-8 font-display text-xl font-medium tracking-tight">{v.title}</h3>
                <p className="mt-3 text-[0.9375rem] leading-relaxed text-slate">{v.text}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* Leadership: rendered only when approved profiles exist */}
      {company.leadership.length > 0 && (
        <Section tone="light">
          <Container>
            <SectionHeader number="06" eyebrow="Leadership" title="Leadership" />
            <ul className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
              {company.leadership.map((l) => (
                <li key={l.name}>
                  <h3 className="font-display text-xl font-medium">{l.name}</h3>
                  <p className="text-olive-deep">{l.role}</p>
                  <p className="mt-3 text-slate">{l.bio}</p>
                </li>
              ))}
            </ul>
          </Container>
        </Section>
      )}

      {/* Governance & standards */}
      <Section tone="dark">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <Eyebrow number="07" tone="dark">Governance & Professional Standards</Eyebrow>
              <h2 className="text-display-md mt-6">Accountability by design.</h2>
            </div>
            <div className="space-y-6 text-[1.0625rem] leading-relaxed text-steel lg:col-span-6 lg:col-start-7">
              <p>Block Position intends to operate with clear lines of accountability, documented decision-making and controls proportionate to the sensitivity of its work. Supplier due diligence, trade-compliance checks and information-protection practices are designed into how engagements run, not added afterwards.</p>
              <p>Our approach to ethics, procurement, anti-corruption, human rights and the responsible use of technology is set out in our corporate responsibility principles.</p>
              <div className="flex flex-wrap gap-6 pt-2">
                <TextLink href="/corporate-responsibility" tone="dark">Corporate responsibility</TextLink>
                <TextLink href="/capabilities" tone="dark">Our {getCapabilities().length} capabilities</TextLink>
              </div>
              <DraftMarker approvalRef="AR-005" />
            </div>
          </div>
        </Container>
      </Section>

      {/* Verified company information */}
      <Section tone="light" className="py-16 sm:py-20 lg:py-20">
        <Container>
          <Eyebrow number="08">Company Information</Eyebrow>
          <dl className="mt-8 grid gap-px border border-line-light bg-line-light sm:grid-cols-2 lg:grid-cols-4">
            {facts.map((f) => (
              <div key={f.label} className="bg-ivory p-6">
                <dt className="text-sm text-slate">{f.label}</dt>
                <dd className="mt-1 font-medium">{f.value}</dd>
              </div>
            ))}
          </dl>
          <DraftMarker label="Registered entity, registration number and office to be supplied by client" approvalRef="AR-007" className="mt-4" />
        </Container>
      </Section>

      <CtaBand />
    </>
  );
}
