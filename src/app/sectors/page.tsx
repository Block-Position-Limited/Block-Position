import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CtaBand, PageHero } from "@/components/layout/page-parts";
import { Container, Section } from "@/components/ui/primitives";
import { Visual } from "@/components/visual/visual";
import { getSectors } from "@/content";
import { pageMetadata } from "@/lib/metadata";
import { cn } from "@/lib/utils";

export const metadata = pageMetadata({
  title: "Sectors",
  description:
    "Defence and national security, government and public institutions, critical infrastructure, corporate security, emergency services and international commercial partners.",
  path: "/sectors",
});

export default function SectorsPage() {
  const sectors = getSectors();
  return (
    <>
      <PageHero
        eyebrow="Sectors"
        title="Organisations with serious responsibilities."
        intro="The institutions and organisations Block Position is established to support each face distinct challenges. Our capabilities are applied to the realities of each sector."
        crumbs={[{ label: "Sectors", href: "/sectors" }]}
        draftRef="AR-040 to AR-045"
      />
      <Section tone="light">
        <Container className="space-y-5">
          {sectors.map((s, i) => (
            <Link
              key={s.slug}
              href={`/sectors/${s.slug}`}
              className="group grid overflow-hidden border border-line-light bg-ivory transition-colors hover:border-obsidian md:grid-cols-2"
              data-reveal
            >
              <Visual visual={s.visual} className={cn("aspect-[16/9] md:aspect-auto md:min-h-80", i % 2 === 1 && "md:order-2")} />
              <div className="flex flex-col justify-center p-8 lg:p-14">
                <span className="font-display text-sm text-olive-deep tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                <h2 className="text-display-sm mt-3">{s.title}</h2>
                <p className="mt-4 text-slate">{s.summary}</p>
                <span className="mt-8 inline-flex items-center gap-2 text-sm font-medium">
                  Explore sector <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          ))}
        </Container>
      </Section>
      <CtaBand />
    </>
  );
}
