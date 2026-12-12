import Link from "next/link";
import { Logo } from "@/components/brand/logo";
import { Container } from "@/components/ui/primitives";
import {
  company,
  getCapabilities,
  getProductCategories,
  legalNav,
  primaryNav,
} from "@/content";

export function Footer() {
  const year = new Date().getFullYear();
  const columns = [
    { title: "Company", links: primaryNav.filter((n) => !n.mega && n.href !== "/") },
    { title: "Capabilities", links: getCapabilities().map((c) => ({ label: c.navTitle, href: `/capabilities/${c.slug}` })) },
    { title: "Products & Systems", links: getProductCategories().map((c) => ({ label: c.title, href: `/products-and-systems/${c.slug}` })) },
  ];
  const { contact, social } = company;

  return (
    <footer className="bg-graphite text-cloud" aria-labelledby="footer-heading">
      <h2 id="footer-heading" className="sr-only">Footer</h2>
      <Container className="border-t border-line-dark pt-16 pb-10 lg:pt-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo className="h-8" />
            <p className="mt-6 max-w-sm text-[0.9375rem] leading-relaxed text-steel">
              {company.proposition}. {company.tagline}
            </p>
            <div className="mt-8 space-y-2 text-[0.9375rem]">
              {contact.email && (
                <p><a className="text-cloud hover:text-signal" href={`mailto:${contact.email}`}>{contact.email}</a></p>
              )}
              {contact.phone && (
                <p><a className="text-cloud hover:text-signal" href={`tel:${contact.phone.replace(/\s/g, "")}`}>{contact.phone}</a></p>
              )}
              {contact.offices.map((o) => (
                <p key={o.label} className="text-steel"><span className="text-cloud">{o.label}:</span> {o.address}</p>
              ))}
            </div>
            <div className="mt-8 border-l-2 border-signal pl-4">
              <p className="text-sm text-steel">Partnership enquiries from technology providers and manufacturers are welcome.</p>
              <Link href="/partnerships" className="mt-2 inline-block text-sm font-medium text-cloud underline decoration-signal underline-offset-4 hover:decoration-cloud">
                Partnership information
              </Link>
            </div>
          </div>
          <nav aria-label="Footer" className="grid gap-10 sm:grid-cols-3 lg:col-span-8">
            {columns.map((col) => (
              <div key={col.title}>
                <h3 className="eyebrow text-steel-dim">{col.title}</h3>
                <ul className="mt-5 space-y-3">
                  {col.links.map((l) => (
                    <li key={l.href}>
                      <Link href={l.href} className="text-[0.9375rem] text-steel transition-colors hover:text-cloud">{l.label}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="mt-16 flex flex-col gap-6 border-t border-line-dark pt-8 text-sm text-steel-dim lg:flex-row lg:items-center lg:justify-between">
          <div className="space-y-1">
            <p>© {year} {company.legalName ?? company.name}. All rights reserved.</p>
            {company.registration && (
              <p>Registered in {company.registration.jurisdiction}, No. {company.registration.number}{company.registeredAddress && !contact.offices.some((o) => o.address === company.registeredAddress) ? `. Registered office: ${company.registeredAddress}` : ""}</p>
            )}
          </div>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {legalNav.map((l) => (
              <li key={l.href}><Link href={l.href} className="hover:text-cloud">{l.label}</Link></li>
            ))}
            {social.map((s) => (
              <li key={s.href}><a href={s.href} className="hover:text-cloud" rel="noopener noreferrer" target="_blank">{s.label}</a></li>
            ))}
          </ul>
        </div>
      </Container>
    </footer>
  );
}
