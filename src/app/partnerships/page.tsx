import { EnquiryForm } from "@/components/forms/enquiry-form";
import { PageHero } from "@/components/layout/page-parts";
import { Container, DraftMarker, Eyebrow, Section, SectionHeader } from "@/components/ui/primitives";
import { company, partnershipCriteria, partnershipModels } from "@/content";
import { getCountries } from "@/lib/countries";
import { pageMetadata } from "@/lib/metadata";
import { turnstileSiteKey } from "@/lib/site-config";

export const metadata = pageMetadata({
  title: "Partnerships",
  description:
    "Block Position welcomes enquiries from technology providers, equipment manufacturers, professional services organisations and institutional collaborators.",
  path: "/partnerships",
});

const steps = [
  { t: "Introduction", d: "Submit a partnership enquiry describing your organisation and offer." },
  { t: "Initial review", d: "We review fit against client requirements and our partnership criteria." },
  { t: "Due diligence", d: "Mutual due diligence covering ownership, compliance and conduct." },
  { t: "Agreement", d: "Where there is a clear fit, we agree the scope and terms of collaboration." },
];

export default function PartnershipsPage() {
  return (
    <>
      <PageHero
        eyebrow="Partnerships"
        title="Building capability through collaboration."
        intro="Block Position welcomes conversations with organisations whose technology, products or expertise could strengthen the capability we offer to institutional and corporate clients."
        crumbs={[{ label: "Partnerships", href: "/partnerships" }]}
        visual={{ art: "core", seed: 71 }}
        draftRef="AR-050"
      />

      <Section tone="light">
        <Container>
          <SectionHeader
            number="01"
            eyebrow="Collaboration Models"
            title="Ways we could work together."
            intro="The models below describe the forms of collaboration we are open to exploring. They are not a description of existing relationships."
          />
          <div className="mt-14 grid gap-px border border-line-light bg-line-light md:grid-cols-2">
            {partnershipModels.map((m, i) => (
              <div key={m.title} className="bg-ivory p-8 lg:p-10" data-reveal>
                <div className="flex items-center justify-between">
                  <span className="font-display text-sm text-olive-deep tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                  <span className="eyebrow text-slate">{m.audience}</span>
                </div>
                <h3 className="text-display-sm mt-8">{m.title}</h3>
                <p className="mt-4 text-slate">{m.text}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      <Section tone="dark">
        <Container>
          <div className="grid gap-16 lg:grid-cols-2">
            <div>
              <Eyebrow number="02" tone="dark">What We Look For</Eyebrow>
              <h2 className="text-display-md mt-6">Shared standards come first.</h2>
              <ul className="mt-10 border-t border-line-dark">
                {partnershipCriteria.map((c) => (
                  <li key={c} className="flex gap-4 border-b border-line-dark py-4 text-steel">
                    <span aria-hidden className="mt-2 size-2 shrink-0 bg-olive" />{c}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <Eyebrow number="03" tone="dark">The Process</Eyebrow>
              <ol className="mt-10 space-y-8">
                {steps.map((p, i) => (
                  <li key={p.t} className="grid grid-cols-[3rem_1fr] gap-4">
                    <span className="flex size-10 items-center justify-center border border-line-dark font-display text-sm text-olive tabular-nums">{i + 1}</span>
                    <div>
                      <h3 className="font-display text-lg font-medium">{p.t}</h3>
                      <p className="mt-1 text-steel">{p.d}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </Container>
      </Section>

      <Section tone="paper" id="enquiry">
        <Container className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Eyebrow number="04">Partnership Enquiry</Eyebrow>
            <h2 className="text-display-md mt-6">Start a conversation.</h2>
            <p className="mt-6 text-slate">
              Tell us about your organisation and how you envisage working together. {company.contact.responseCommitment}
            </p>
            <DraftMarker approvalRef="AR-051" className="mt-6" />
          </div>
          <div className="lg:col-span-8">
            <EnquiryForm variant="partnership" countries={getCountries()} turnstileSiteKey={turnstileSiteKey} fallbackEmail={company.contact.email} />
          </div>
        </Container>
      </Section>
    </>
  );
}
