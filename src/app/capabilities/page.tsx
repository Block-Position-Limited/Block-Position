import { CapabilityCard } from "@/components/sections/cards";
import { CtaBand, PageHero } from "@/components/layout/page-parts";
import { Container, Section } from "@/components/ui/primitives";
import { getCapabilities } from "@/content";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Capabilities",
  description:
    "Six integrated capabilities: defence and security solutions, equipment and protective systems, intelligence and security technology, cyber and digital security, training, and procurement and lifecycle support.",
  path: "/capabilities",
});

export default function CapabilitiesPage() {
  const caps = getCapabilities();
  return (
    <>
      <PageHero
        eyebrow="Capabilities"
        title="Integrated capability, from requirement to performance."
        intro="Our six practices can be engaged individually or together. Each is designed to strengthen the others, so that advice, technology, training and equipment add up to dependable operational capability."
        crumbs={[{ label: "Capabilities", href: "/capabilities" }]}
        draftRef="AR-010 to AR-015"
      />
      <Section tone="dark" className="pt-0 sm:pt-0 lg:pt-0">
        <Container>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {caps.map((c) => <CapabilityCard key={c.slug} capability={c} headingLevel="h2" />)}
          </div>
        </Container>
      </Section>
      <CtaBand title="Not sure which capability fits?" text="Describe the outcome you need. We will help define the requirement and identify the right combination of expertise, technology and equipment." />
    </>
  );
}
