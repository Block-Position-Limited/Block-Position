import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Download, ExternalLink } from "lucide-react";
import { CtaBand, PageHero } from "@/components/layout/page-parts";
import { ButtonLink, Container, DraftMarker, Eyebrow, Section } from "@/components/ui/primitives";
import { getProduct, getProductCategory, getProducts } from "@/content";
import { pageMetadata } from "@/lib/metadata";
import { showDrafts } from "@/lib/site-config";

/**
 * Reusable product page template. Every section renders only when its data is
 * present, so no empty headings or placeholder values reach the live site.
 */
export const dynamicParams = false;
export const generateStaticParams = () =>
  getProducts().map((p) => ({ category: p.categorySlug, product: p.slug }));

export async function generateMetadata({ params }: PageProps<"/products-and-systems/[category]/[product]">): Promise<Metadata> {
  const { category, product } = await params;
  const p = getProduct(category, product);
  if (!p) return {};
  return pageMetadata({
    title: p.name,
    description: p.overview.slice(0, 155),
    path: `/products-and-systems/${category}/${p.slug}`,
    noindex: !p.published,
  });
}

export default async function ProductPage({ params }: PageProps<"/products-and-systems/[category]/[product]">) {
  const { category, product } = await params;
  const cat = getProductCategory(category);
  const p = getProduct(category, product);
  if (!cat || !p) notFound();
  const c = p.compliance;
  const ready = c.tradeComplianceReviewed && c.manufacturerAuthorisationOnFile && c.dataVerified;

  return (
    <>
      <PageHero
        eyebrow={cat.title}
        title={p.name}
        intro={p.overview}
        crumbs={[
          { label: "Products & Systems", href: "/products-and-systems" },
          { label: cat.title, href: `/products-and-systems/${cat.slug}` },
          { label: p.name, href: `/products-and-systems/${cat.slug}/${p.slug}` },
        ]}
        visual={{ art: cat.visual.art, seed: (cat.visual.seed ?? 1) + 5, photo: p.photos[0] }}
      >
        <div className="mt-10 flex flex-wrap gap-4">
          <ButtonLink href="/contact?category=product">Enquire About This Product</ButtonLink>
        </div>
      </PageHero>

      {showDrafts && (
        <div className="border-b border-dashed border-[#c9a227] bg-[#c9a227]/10">
          <Container className="py-5 text-sm">
            <DraftMarker label={p.published ? "Published product" : "Unpublished: never shown in production"} />
            <ul className="mt-3 grid gap-1 font-mono text-xs text-obsidian sm:grid-cols-3">
              <li>{c.dataVerified ? "✓" : "✗"} Data verified against source documents</li>
              <li>{c.manufacturerAuthorisationOnFile ? "✓" : "✗"} Manufacturer authorisation on file</li>
              <li>{c.tradeComplianceReviewed ? "✓" : "✗"} Trade-compliance review complete</li>
            </ul>
            {!ready && <p className="mt-2 font-mono text-xs text-[#5c4600]">Publication blocked until all three checks are complete.</p>}
          </Container>
        </div>
      )}

      <Section tone="light">
        <Container className="grid gap-16 lg:grid-cols-12">
          <div className="space-y-14 lg:col-span-7">
            {p.applications.length > 0 && (
              <div>
                <Eyebrow>Intended Professional Applications</Eyebrow>
                <ul className="mt-6 space-y-3">
                  {p.applications.map((a) => (
                    <li key={a} className="flex gap-4"><span aria-hidden className="mt-2.5 size-2 shrink-0 bg-olive-deep" />{a}</li>
                  ))}
                </ul>
              </div>
            )}
            {p.specifications.length > 0 && (
              <div>
                <Eyebrow>Specifications</Eyebrow>
                <table className="mt-6 w-full border-collapse text-left text-[0.9375rem]">
                  <caption className="sr-only">Product specifications</caption>
                  <tbody>
                    {p.specifications.map((s, i) => (
                      <tr key={i} className="border-b border-line-light">
                        <th scope="row" className="w-2/5 py-3 pr-6 font-medium">{s.label}</th>
                        <td className="py-3 text-slate">{s.value}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <p className="mt-3 text-xs text-slate">Specifications are provided by the manufacturer and may change. Confirm current specifications at enquiry.</p>
              </div>
            )}
            {p.photos.length > 1 && (
              <div className="grid grid-cols-2 gap-4">
                {p.photos.slice(1).map((ph) => (
                  <div key={ph.src} className="relative aspect-[4/3] bg-paper">
                    <Image src={ph.src} alt={ph.alt} fill sizes="(min-width:1024px) 30vw, 50vw" className="object-cover" />
                  </div>
                ))}
              </div>
            )}
          </div>
          <aside className="space-y-10 lg:col-span-4 lg:col-start-9">
            {p.manufacturer && (
              <div className="border-t border-line-light pt-6">
                <h2 className="eyebrow text-olive-deep">Manufacturer</h2>
                <p className="mt-3 font-display text-lg">{p.manufacturer.name}</p>
                {p.manufacturer.url && (
                  <a href={p.manufacturer.url} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex items-center gap-1.5 text-sm underline underline-offset-4">
                    Manufacturer website <ExternalLink aria-hidden className="size-3.5" />
                  </a>
                )}
              </div>
            )}
            {p.certifications.length > 0 && (
              <div className="border-t border-line-light pt-6">
                <h2 className="eyebrow text-olive-deep">Certification</h2>
                <ul className="mt-3 space-y-3 text-[0.9375rem]">
                  {p.certifications.map((cert) => (
                    <li key={cert.reference}>
                      <p className="font-medium">{cert.name}</p>
                      <p className="text-slate">{cert.issuer} · Ref. {cert.reference}</p>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {p.documents.length > 0 && (
              <div className="border-t border-line-light pt-6">
                <h2 className="eyebrow text-olive-deep">Supporting Documentation</h2>
                <ul className="mt-3 space-y-2">
                  {p.documents.map((d) => (
                    <li key={d.href}>
                      <a href={d.href} className="inline-flex items-center gap-2 text-[0.9375rem] underline underline-offset-4">
                        <Download aria-hidden className="size-4" /> {d.title} <span className="text-slate">({d.fileType})</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            <div className="border-t border-line-light pt-6 text-sm leading-relaxed text-slate">
              Supply is subject to applicable law, export licensing where required, and end-user verification. Block
              Position does not sell to the general public.
            </div>
          </aside>
        </Container>
      </Section>

      <CtaBand
        title="Discuss this product with our team."
        text="Tell us about the operational requirement and quantities involved. We will respond with verified information."
        primary={{ label: "Product Enquiry", href: "/contact?category=product" }}
      />
    </>
  );
}
