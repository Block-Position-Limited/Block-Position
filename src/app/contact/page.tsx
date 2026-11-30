import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { EnquiryForm } from "@/components/forms/enquiry-form";
import { PageHero } from "@/components/layout/page-parts";
import { Container, Eyebrow, Section } from "@/components/ui/primitives";
import { company, enquiryCategories } from "@/content";
import { getCountries } from "@/lib/countries";
import { pageMetadata } from "@/lib/metadata";
import { turnstileSiteKey } from "@/lib/site-config";

export const metadata = pageMetadata({
  title: "Contact",
  description:
    "Discuss your requirements with Block Position. Corporate, institutional, product, partnership and professional services enquiries.",
  path: "/contact",
});

export default function ContactPage() {
  const { contact } = company;
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Discuss your requirements."
        intro="Tell us about your requirement, question or proposal. Your enquiry will be routed to the appropriate member of our team."
        crumbs={[{ label: "Contact", href: "/contact" }]}
      />
      <Section tone="light">
        <Container className="grid gap-16 lg:grid-cols-12">
          <aside className="order-2 space-y-10 lg:order-1 lg:col-span-4">
            <div>
              <Eyebrow>Enquiry Types</Eyebrow>
              <ul className="mt-6 space-y-3 text-slate">
                {enquiryCategories.map((c) => (
                  <li key={c.value} className="flex gap-3"><span aria-hidden className="mt-2.5 size-1.5 shrink-0 bg-olive-deep" />{c.label}</li>
                ))}
              </ul>
            </div>
            {(contact.email || contact.phone || contact.offices.length > 0) && (
              <div className="space-y-4 border-t border-line-light pt-8">
                {contact.email && (
                  <p className="flex items-center gap-3"><Mail aria-hidden className="size-5 text-olive-deep" /><a href={`mailto:${contact.email}`} className="underline underline-offset-4">{contact.email}</a></p>
                )}
                {contact.phone && (
                  <p className="flex items-center gap-3"><Phone aria-hidden className="size-5 text-olive-deep" /><a href={`tel:${contact.phone.replace(/\s/g, "")}`}>{contact.phone}</a></p>
                )}
                {contact.offices.map((o) => (
                  <p key={o.label} className="flex gap-3"><MapPin aria-hidden className="mt-0.5 size-5 shrink-0 text-olive-deep" /><span><strong className="font-medium">{o.label}</strong><br />{o.address}</span></p>
                ))}
              </div>
            )}
            <p className="flex gap-3 border-t border-line-light pt-8 text-sm text-slate">
              <Clock aria-hidden className="size-5 shrink-0 text-olive-deep" />
              {contact.responseCommitment}
            </p>
          </aside>
          <div className="order-1 lg:order-2 lg:col-span-8">
            <h2 className="sr-only">Enquiry form</h2>
            <EnquiryForm variant="contact" countries={getCountries()} turnstileSiteKey={turnstileSiteKey} fallbackEmail={contact.email} />
          </div>
        </Container>
      </Section>
    </>
  );
}
