import { CtaBand, PageHero } from "@/components/layout/page-parts";
import { Container, DraftMarker, Eyebrow, Section } from "@/components/ui/primitives";
import { getPrinciples } from "@/content";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Corporate Responsibility",
  description:
    "Block Position's principles on ethical conduct, responsible procurement, anti-bribery, information protection, regulatory compliance, human rights, responsible technology, environment and supplier due diligence.",
  path: "/corporate-responsibility",
});

export default function ResponsibilityPage() {
  const principles = getPrinciples();
  return (
    <>
      <PageHero
        eyebrow="Corporate Responsibility"
        title="Responsibility is part of the specification."
        intro="Organisations working in defence and security carry particular obligations. These principles describe how Block Position intends to meet them: in how we source, how we represent products, how we handle information and how we choose who we work with."
        crumbs={[{ label: "Corporate Responsibility", href: "/corporate-responsibility" }]}
        visual={{ art: "steps", seed: 81 }}
        draftRef="AR-060 to AR-068"
      />

      <Section tone="light">
        <Container className="grid gap-12 lg:grid-cols-12">
          <nav aria-label="Principles" className="lg:sticky lg:top-28 lg:col-span-3 lg:self-start">
            <Eyebrow>Principles</Eyebrow>
            <ol className="mt-6 space-y-2 text-sm">
              {principles.map((p, i) => (
                <li key={p.slug}>
                  <a href={`#${p.slug}`} className="flex gap-3 text-slate hover:text-obsidian">
                    <span className="font-display text-olive-deep tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                    {p.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
          <div className="lg:col-span-8 lg:col-start-5">
            <DraftMarker label="All statements proposed: client and legal approval required before publication" />
            <div className="mt-6 divide-y divide-line-light border-y border-line-light">
              {principles.map((p, i) => (
                <article key={p.slug} id={p.slug} className="scroll-mt-28 py-12" data-reveal>
                  <span className="font-display text-sm text-olive-deep tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                  <h2 className="text-display-sm mt-3">{p.title}</h2>
                  <p className="text-lead mt-4 text-slate">{p.statement}</p>
                  <ul className="mt-6 space-y-3">
                    {p.commitments.map((c) => (
                      <li key={c} className="flex gap-4"><span aria-hidden className="mt-2.5 size-2 shrink-0 bg-olive-deep" />{c}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
            <p className="mt-10 text-sm leading-relaxed text-slate">
              These principles describe Block Position&rsquo;s intended standards of conduct. They do not represent a
              claim of certification or compliance with any named standard. Concerns about conduct can be raised
              through our contact page.
            </p>
          </div>
        </Container>
      </Section>
      <CtaBand title="Questions about our standards?" text="We are happy to discuss our approach to compliance, due diligence and responsible conduct with clients and prospective partners." />
    </>
  );
}
