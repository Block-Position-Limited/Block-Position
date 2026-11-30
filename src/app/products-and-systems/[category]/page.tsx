import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { CtaBand, PageHero } from "@/components/layout/page-parts";
import { Container, DraftMarker, Eyebrow, Section } from "@/components/ui/primitives";
import { Visual } from "@/components/visual/visual";
import { getCapability, getProductCategories, getProductCategory, getProductsInCategory } from "@/content";
import { pageMetadata } from "@/lib/metadata";

export const dynamicParams = false;
export const generateStaticParams = () => getProductCategories().map((c) => ({ category: c.slug }));

export async function generateMetadata({ params }: PageProps<"/products-and-systems/[category]">): Promise<Metadata> {
  const c = getProductCategory((await params).category);
  if (!c) return {};
  return pageMetadata({ title: c.title, description: c.summary, path: `/products-and-systems/${c.slug}` });
}

export default async function CategoryPage({ params }: PageProps<"/products-and-systems/[category]">) {
  const c = getProductCategory((await params).category);
  if (!c) notFound();
  const products = getProductsInCategory(c.slug);
  const caps = c.relatedCapabilities.map(getCapability).filter((x) => x !== undefined);

  return (
    <>
      <PageHero
        eyebrow="Products & Systems"
        title={c.title}
        intro={c.intro}
        crumbs={[{ label: "Products & Systems", href: "/products-and-systems" }, { label: c.title, href: `/products-and-systems/${c.slug}` }]}
        visual={c.visual}
        draftRef={c.approvalRef}
      />

      <Section tone="light">
        <Container>
          <div className="grid gap-16 lg:grid-cols-2">
            <div data-reveal>
              <Eyebrow number="01">Professional Applications</Eyebrow>
              <ul className="mt-8 space-y-4">
                {c.applications.map((a) => (
                  <li key={a} className="flex gap-4 border-b border-line-light pb-4 text-lg">
                    <span aria-hidden className="mt-2.5 size-2 shrink-0 bg-olive-deep" />{a}
                  </li>
                ))}
              </ul>
            </div>
            <div data-reveal>
              <Eyebrow number="02">Requirement Considerations</Eyebrow>
              <p className="mt-6 text-slate">Before recommending equipment in this category, we work through:</p>
              <ol className="mt-6 space-y-3">
                {c.procurementConsiderations.map((p, i) => (
                  <li key={p} className="flex gap-4">
                    <span className="font-display text-sm text-olive-deep tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                    <span>{p}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </Container>
      </Section>

      <Section tone="paper">
        <Container>
          <Eyebrow number="03">Products</Eyebrow>
          {products.length > 0 ? (
            <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {products.map((p) => (
                <li key={p.slug}>
                  <Link href={`/products-and-systems/${c.slug}/${p.slug}`} className="group flex h-full flex-col border border-line-light bg-ivory hover:border-obsidian">
                    <Visual visual={{ art: c.visual.art, seed: (c.visual.seed ?? 1) + 5, photo: p.photos[0] }} className="aspect-[4/3]" sizes="(min-width: 1024px) 30vw, 100vw" />
                    <div className="flex flex-1 flex-col p-6">
                      {!p.published && <DraftMarker label="Unpublished: template" />}
                      <h2 className="mt-2 font-display text-xl font-medium">{p.name}</h2>
                      <p className="mt-2 line-clamp-3 text-[0.9375rem] text-slate">{p.overview}</p>
                      <span className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-medium">View product <ArrowRight aria-hidden className="size-4" /></span>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <div className="mt-10 max-w-3xl border-l-2 border-olive-deep pl-6">
              <h2 className="font-display text-2xl font-medium tracking-tight">Product information on request</h2>
              <p className="mt-3 text-slate">
                Specific products in this category are presented to institutional and corporate buyers on enquiry, once
                the requirement is understood. Please contact us with an outline of your need.
              </p>
            </div>
          )}
        </Container>
      </Section>

      {caps.length > 0 && (
        <Section tone="light" className="py-16 sm:py-20 lg:py-20">
          <Container>
            <Eyebrow>Supported by</Eyebrow>
            <ul className="mt-6 flex flex-wrap gap-3">
              {caps.map((cap) => (
                <li key={cap.slug}>
                  <Link href={`/capabilities/${cap.slug}`} className="inline-flex items-center gap-2 border border-line-light px-4 py-2.5 text-sm hover:border-obsidian">
                    {cap.title} <ArrowRight aria-hidden className="size-3.5" />
                  </Link>
                </li>
              ))}
            </ul>
          </Container>
        </Section>
      )}

      <CtaBand
        title={`Enquire about ${c.title.toLowerCase()}.`}
        text="Share your requirement and we will respond with relevant, verified product information."
        primary={{ label: "Product Enquiry", href: "/contact?category=product" }}
      />
    </>
  );
}
