import type { ReactNode } from "react";
import { PageHero } from "@/components/layout/page-parts";
import { Container, DraftMarker, Section } from "@/components/ui/primitives";

export function LegalPage({
  title,
  intro,
  path,
  updated,
  children,
}: {
  title: string;
  intro: string;
  path: string;
  updated: string;
  children: ReactNode;
}) {
  return (
    <>
      <PageHero eyebrow="Legal" title={title} intro={intro} crumbs={[{ label: title, href: path }]} />
      <Section tone="light">
        <Container>
          <div className="mx-auto max-w-[44rem]">
            <DraftMarker label="Draft template: legal review required before publication" approvalRef="AR-070" />
            <p className="mt-6 text-sm text-slate">Last updated: {updated}</p>
            <div className="prose-bp mt-8">{children}</div>
          </div>
        </Container>
      </Section>
    </>
  );
}
