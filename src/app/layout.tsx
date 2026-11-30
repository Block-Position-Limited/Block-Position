import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import "@fontsource-variable/space-grotesk/wght.css";
import "@fontsource-variable/inter/wght.css";
import "./globals.css";
import { Header, type MegaMenus } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { EnvironmentBanner } from "@/components/layout/page-parts";
import { RevealController } from "@/components/ui/reveal";
import { company, getCapabilities, getProductCategories, primaryCta, primaryNav } from "@/content";
import { JsonLd, organizationJsonLd, websiteJsonLd } from "@/lib/jsonld";
import { allowIndexing, siteUrl } from "@/lib/site-config";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${company.name} | ${company.proposition}`,
    template: `%s | ${company.name}`,
  },
  description: company.heroSupporting,
  applicationName: company.name,
  robots: allowIndexing ? { index: true, follow: true } : { index: false, follow: false },
  formatDetection: { telephone: false, email: false, address: false },
};

export const viewport: Viewport = {
  themeColor: "#0B1119",
  colorScheme: "light",
};

const analyticsEnabled = process.env.NEXT_PUBLIC_ENABLE_ANALYTICS === "true";

export default function RootLayout({ children }: LayoutProps<"/">) {
  const mega: MegaMenus = {
    capabilities: {
      intro: "Six integrated practices spanning advisory, technology, training, equipment and lifecycle support.",
      items: getCapabilities().map((c) => ({
        href: `/capabilities/${c.slug}`,
        title: c.navTitle,
        summary: c.summary,
        number: c.number,
      })),
    },
    products: {
      intro: "An enquiry-led portfolio of equipment and systems, presented as part of an integrated capability offer.",
      items: getProductCategories().map((c, i) => ({
        href: `/products-and-systems/${c.slug}`,
        title: c.title,
        summary: c.summary,
        number: String(i + 1).padStart(2, "0"),
      })),
    },
  };

  return (
    <html lang="en-GB" suppressHydrationWarning>
      <head>
        {/* Enables progressive scroll reveal before first paint (no-JS keeps content visible). */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body className="flex min-h-dvh flex-col">
        <a
          href="#main"
          className="sr-only z-[100] bg-olive px-4 py-3 font-medium text-obsidian focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          Skip to main content
        </a>
        <EnvironmentBanner />
        <Header nav={primaryNav} mega={mega} cta={primaryCta} />
        <main id="main" tabIndex={-1} className="flex-1 outline-none">
          {children}
        </main>
        <Footer />
        <RevealController />
        <JsonLd data={organizationJsonLd()} />
        <JsonLd data={websiteJsonLd()} />
        {analyticsEnabled && <Analytics />}
      </body>
    </html>
  );
}
