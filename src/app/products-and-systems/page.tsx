import { FileCheck2, Handshake, ShieldCheck } from "lucide-react";
import { CategoryCard } from "@/components/sections/cards";
import { CtaBand, PageHero } from "@/components/layout/page-parts";
import { Container, Eyebrow, Section } from "@/components/ui/primitives";
import { getProductCategories } from "@/content";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Products & Systems",
  description:
    "An enquiry-led portfolio of protective equipment, rugged technology, infrastructure security systems, field, emergency and logistics equipment, presented as part of an integrated capability offer.",
  path: "/products-and-systems",
});

const standards = [
  { icon: FileCheck2, title: "Verified information", text: "Specifications and certifications are published only after they are checked against manufacturer source documents." },
  { icon: Handshake, title: "Authorised representation", text: "Products are presented only where the manufacturer has authorised Block Position to do so." },
  { icon: ShieldCheck, title: "Compliance review", text: "Every product page and every transaction is subject to trade-compliance and end-use review." },
];

export default function ProductsPage() {
  const cats = getProductCategories();
  return (
    <>
      <PageHero
        eyebrow="Products & Systems"
        title="Equipment and systems as part of a complete capability."
        intro="Physical equipment is one part of operational capability. Our portfolio is specified against each client's documented requirement and supported with training and lifecycle services. Information is provided on enquiry to verified institutional and corporate buyers."
        crumbs={[{ label: "Products & Systems", href: "/products-and-systems" }]}
        visual={{ art: "stack", seed: 61 }}
        draftRef="AR-030 to AR-035"
      />

      <Section tone="paper">
        <Container>
          <h2 className="sr-only">Product categories</h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {cats.map((c, i) => <CategoryCard key={c.slug} category={c} index={i} headingLevel="h3" />)}
          </div>
        </Container>
      </Section>

      <Section tone="light">
        <Container>
          <Eyebrow number="01">Publication Standards</Eyebrow>
          <h2 className="text-display-md mt-6 max-w-3xl">What you see here has been checked.</h2>
          <div className="mt-14 grid gap-px border border-line-light bg-line-light md:grid-cols-3">
            {standards.map((s) => (
              <div key={s.title} className="bg-ivory p-8" data-reveal>
                <s.icon aria-hidden className="size-6 text-olive-deep" strokeWidth={1.5} />
                <h3 className="mt-6 font-display text-xl font-medium tracking-tight">{s.title}</h3>
                <p className="mt-3 text-[0.9375rem] leading-relaxed text-slate">{s.text}</p>
              </div>
            ))}
          </div>
          <p className="mt-8 max-w-3xl text-sm leading-relaxed text-slate">
            This portfolio is not an online shop. Block Position does not sell to the general public, display prices or
            stock levels, or accept online orders or payments. All supply is subject to applicable law, licensing and
            end-user verification.
          </p>
        </Container>
      </Section>

      <CtaBand
        title="Request product information."
        text="Tell us about your operational requirement and we will respond with relevant, verified information."
        primary={{ label: "Product Enquiry", href: "/contact?category=product" }}
      />
    </>
  );
}
