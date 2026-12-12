import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Visual } from "@/components/visual/visual";
import type { Article, ArticleCategory, Capability, ProductCategory, Sector } from "@/content/types";
import { cn, formatDate } from "@/lib/utils";
import { showDrafts } from "@/lib/site-config";

export function CapabilityCard({
  capability: c,
  layout = "stack",
  className,
  headingLevel: H = "h3",
}: {
  capability: Capability;
  layout?: "stack" | "wide";
  className?: string;
  headingLevel?: "h2" | "h3";
}) {
  return (
    <Link
      href={`/capabilities/${c.slug}`}
      className={cn(
        "group relative flex overflow-hidden border border-line-dark bg-graphite-2 text-cloud transition-colors duration-300 hover:border-signal/70",
        layout === "wide" ? "flex-col md:flex-row" : "flex-col",
        className,
      )}
      data-reveal
    >
      <Visual
        visual={c.visual}
        className={cn(layout === "wide" ? "aspect-[16/9] md:aspect-auto md:w-1/2" : "aspect-[16/10]", "transition-transform duration-700")}
        sizes="(min-width: 1024px) 45vw, 100vw"
      />
      <div className={cn("flex flex-1 flex-col p-6 sm:p-8", layout === "wide" && "md:justify-center md:p-12")}>
        <span className="font-display text-sm text-signal tabular-nums">{c.number}</span>
        <H className="mt-3 font-display text-2xl font-medium tracking-tight">{c.title}</H>
        <p className="mt-3 text-[0.9375rem] leading-relaxed text-steel">{c.summary}</p>
        <span className="mt-auto inline-flex items-center gap-2 pt-8 text-sm font-medium">
          <span className="border-b border-signal/60 pb-0.5 group-hover:border-signal">Explore capability</span>
          <ArrowRight aria-hidden className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  );
}

export function CategoryCard({ category: c, index, headingLevel: H = "h3" }: { category: ProductCategory; index: number; headingLevel?: "h2" | "h3" }) {
  return (
    <Link
      href={`/products-and-systems/${c.slug}`}
      className="group flex flex-col border border-line-light bg-cloud transition-colors duration-300 hover:border-graphite"
      data-reveal
      style={{ ["--reveal-delay" as string]: `${(index % 3) * 80}ms` }}
    >
      <Visual visual={c.visual} className="aspect-[4/3]" sizes="(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw" />
      <div className="flex flex-1 flex-col p-6">
        <span className="font-display text-xs text-slate tabular-nums">{String(index + 1).padStart(2, "0")}</span>
        <H className="mt-2 font-display text-xl font-medium tracking-tight text-graphite">{c.title}</H>
        <p className="mt-2 text-[0.9375rem] leading-relaxed text-slate">{c.summary}</p>
        <span className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-medium text-graphite">
          View category
          <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  );
}

export function SectorRow({ sector: s, index, headingLevel: H = "h3" }: { sector: Sector; index: number; headingLevel?: "h2" | "h3" }) {
  return (
    <li data-reveal>
      <Link
        href={`/sectors/${s.slug}`}
        className="group grid grid-cols-[auto_1fr_auto] items-start gap-x-6 gap-y-2 border-t border-line-dark py-7 transition-colors hover:border-signal sm:gap-x-10 lg:grid-cols-[4rem_1fr_1.2fr_auto] lg:items-center"
      >
        <span className="font-display text-sm text-steel-dim tabular-nums">{String(index + 1).padStart(2, "0")}</span>
        <H className="font-display text-xl font-medium tracking-tight text-cloud sm:text-2xl">{s.title}</H>
        <p className="col-start-2 text-[0.9375rem] leading-relaxed text-steel lg:col-start-3">{s.summary}</p>
        <span className="col-start-3 row-start-1 inline-flex size-11 items-center justify-center border border-line-dark text-cloud transition-colors group-hover:border-signal group-hover:bg-signal group-hover:text-graphite lg:col-start-4">
          <ArrowUpRight aria-hidden className="size-4" />
          <span className="sr-only">Explore {s.title}</span>
        </span>
      </Link>
    </li>
  );
}

export function ArticleCard({
  article: a,
  category,
  tone = "light",
}: {
  article: Article;
  category?: ArticleCategory;
  tone?: "light" | "dark";
}) {
  return (
    <Link href={`/insights/${a.slug}`} className="group flex flex-col" data-reveal>
      <Visual visual={a.visual} className="aspect-[16/10]" sizes="(min-width: 1024px) 30vw, 100vw" />
      <div className="mt-5 flex flex-wrap items-center gap-3 text-xs">
        {category && <span className={cn("eyebrow", tone === "dark" ? "text-signal" : "text-cobalt")}>{category.title}</span>}
        <time dateTime={a.date} className={tone === "dark" ? "text-steel" : "text-slate"}>{formatDate(a.date)}</time>
        {showDrafts && !a.published && (
          <span className="border border-dashed border-[#c9a227] px-1.5 py-0.5 font-mono text-[0.625rem] text-[#5c4600]">DRAFT</span>
        )}
      </div>
      <h3 className={cn("mt-3 font-display text-xl font-medium tracking-tight group-hover:underline group-hover:decoration-1 group-hover:underline-offset-4", tone === "dark" ? "text-cloud" : "text-graphite")}>
        {a.title}
      </h3>
      <p className={cn("mt-2 text-[0.9375rem] leading-relaxed", tone === "dark" ? "text-steel" : "text-slate")}>{a.excerpt}</p>
    </Link>
  );
}
