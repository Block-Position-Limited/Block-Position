import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs, CtaBand } from "@/components/layout/page-parts";
import { ArticleCard } from "@/components/sections/cards";
import { Container, DraftMarker, Eyebrow, Section } from "@/components/ui/primitives";
import { Visual } from "@/components/visual/visual";
import { getArticle, getArticleCategory, getArticles, getRelatedArticles } from "@/content";
import { JsonLd, articleJsonLd } from "@/lib/jsonld";
import { pageMetadata } from "@/lib/metadata";
import { formatDate } from "@/lib/utils";

export const dynamicParams = false;
export const generateStaticParams = () => getArticles().map((a) => ({ slug: a.slug }));

export async function generateMetadata({ params }: PageProps<"/insights/[slug]">): Promise<Metadata> {
  const a = getArticle((await params).slug);
  if (!a) return {};
  return pageMetadata({
    title: a.seoTitle ?? a.title,
    description: a.seoDescription ?? a.excerpt,
    path: `/insights/${a.slug}`,
    type: "article",
    publishedTime: a.date,
    noindex: !a.published,
  });
}

export default async function ArticlePage({ params }: PageProps<"/insights/[slug]">) {
  const a = getArticle((await params).slug);
  if (!a) notFound();
  const cat = getArticleCategory(a.category);
  const related = getRelatedArticles(a.slug);

  return (
    <>
      <section className="bg-obsidian text-ivory">
        <Container className="pt-10 pb-16 lg:pt-12 lg:pb-20">
          <Breadcrumbs items={[{ label: "Insights", href: "/insights" }, { label: a.title, href: `/insights/${a.slug}` }]} />
          <div className="mt-14 max-w-4xl">
            <div className="flex flex-wrap items-center gap-4">
              {cat && (
                <Link href={`/insights/category/${cat.slug}`} className="eyebrow text-olive hover:text-ivory">{cat.title}</Link>
              )}
              <time dateTime={a.date} className="text-sm text-steel">{formatDate(a.date)}</time>
              {!a.published && <DraftMarker label="Draft article: unpublished, not indexed" />}
            </div>
            <h1 className="text-display-lg bp-rise mt-6">{a.title}</h1>
            <p className="text-lead mt-6 max-w-3xl text-steel">{a.excerpt}</p>
            {a.author && <p className="mt-8 text-sm text-steel">By <span className="text-ivory">{a.author.name}</span>, {a.author.role}</p>}
          </div>
        </Container>
        <Container>
          <Visual visual={a.visual} priority className="aspect-[21/9] w-full" sizes="100vw" />
        </Container>
      </section>

      <Section tone="light" className="pt-16 sm:pt-20 lg:pt-24">
        <Container>
          <article className="prose-bp mx-auto max-w-[44rem]">
            {a.body.map((b, i) => {
              switch (b.type) {
                case "h2": return <h2 key={i}>{b.text}</h2>;
                case "h3": return <h3 key={i}>{b.text}</h3>;
                case "ul": return <ul key={i}>{b.items.map((it) => <li key={it}>{it}</li>)}</ul>;
                case "quote": return <blockquote key={i} className="my-10 border-l-2 border-olive-deep pl-6 font-display text-2xl text-obsidian">{b.text}</blockquote>;
                default: return <p key={i}>{b.text}</p>;
              }
            })}
          </article>
        </Container>
      </Section>

      {related.length > 0 && (
        <Section tone="paper">
          <Container>
            <Eyebrow>Related Insights</Eyebrow>
            <div className="mt-10 grid gap-10 md:grid-cols-3">
              {related.map((r) => <ArticleCard key={r.slug} article={r} category={getArticleCategory(r.category)} />)}
            </div>
          </Container>
        </Section>
      )}
      <CtaBand />
      <JsonLd data={articleJsonLd({ title: a.title, description: a.seoDescription ?? a.excerpt, date: a.date, path: `/insights/${a.slug}`, author: a.author?.name })} />
    </>
  );
}
