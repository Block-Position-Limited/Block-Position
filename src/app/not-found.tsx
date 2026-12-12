import { ButtonLink, Container } from "@/components/ui/primitives";
import { GeoArt } from "@/components/visual/geo-art";

export default function NotFound() {
  return (
    <section className="relative isolate overflow-hidden bg-graphite text-cloud">
      <GeoArt variant="horizon" seed={404} className="absolute inset-0 -z-10 size-full opacity-60" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-graphite via-graphite/90 to-graphite/30" />
      <Container className="flex min-h-[70vh] flex-col justify-center py-24">
        <p className="eyebrow text-signal">Error 404</p>
        <h1 className="text-display-lg mt-6 max-w-3xl">This page is not in position.</h1>
        <p className="text-lead mt-6 max-w-xl text-steel">The page you were looking for may have moved or no longer exists.</p>
        <div className="mt-10 flex flex-wrap gap-4">
          <ButtonLink href="/">Return home</ButtonLink>
          <ButtonLink href="/contact" variant="secondary">Contact us</ButtonLink>
        </div>
      </Container>
    </section>
  );
}
