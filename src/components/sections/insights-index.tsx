import Link from "next/link";
import { PageHero } from "@/components/layout/page-parts";
import { ArticleCard } from "@/components/sections/cards";
import { Container, Section } from "@/components/ui/primitives";
import { getArticleCategories, getArticleCategory, getArticles } from "@/content";
import { cn } from "@/lib/utils";

export function InsightsIndex({ category }: { category?: string }) {
  const cat = category ? getArticleCategory(category) : undefined;
  const articles = getArticles().filter((a) => !category || a.category === category);
  const categories = getArticleCategories();
  const crumbs = [{ label: "Insights", href: "/insights" }];
  if (cat) crumbs.push({ label: cat.title, href: `/insights/category/${cat.slug}` });

  return (
    <>
      <PageHero
        eyebrow="Insights"
        title={cat ? cat.title : "Perspectives on security, technology and capability."}
        intro={cat ? cat.description : "Industry perspectives, technology commentary and corporate announcements from Block Position."}
        crumbs={crumbs}
      />
      <Section tone="light">
        <Container>
          {categories.length > 0 && (
            <nav aria-label="Insight categories" className="mb-14 border-b border-line-light pb-6">
              <ul className="flex flex-wrap gap-2">
                <li>
                  <Link href="/insights" aria-current={!category ? "page" : undefined} className={chip(!category)}>All</Link>
                </li>
                {categories.map((c) => (
                  <li key={c.slug}>
                    <Link href={`/insights/category/${c.slug}`} aria-current={category === c.slug ? "page" : undefined} className={chip(category === c.slug)}>
                      {c.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          )}
          {articles.length > 0 ? (
            <>
            <h2 className="sr-only">Articles</h2>
            <div className="grid gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
              {articles.map((a) => <ArticleCard key={a.slug} article={a} category={getArticleCategory(a.category)} />)}
            </div>
            </>
          ) : (
            <div className="max-w-2xl border-l-2 border-olive-deep pl-6">
              <h2 className="font-display text-2xl font-medium tracking-tight">Perspectives will be published here.</h2>
              <p className="mt-3 text-slate">Block Position will share industry perspectives and company announcements on this page.</p>
            </div>
          )}
        </Container>
      </Section>
    </>
  );
}

const chip = (active: boolean) =>
  cn(
    "inline-flex min-h-10 items-center border px-4 text-sm transition-colors",
    active ? "border-obsidian bg-obsidian text-ivory" : "border-line-light text-obsidian hover:border-obsidian",
  );
