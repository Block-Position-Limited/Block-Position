"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Logo } from "@/components/brand/logo";
import { cn } from "@/lib/utils";

export type MegaItem = { href: string; title: string; summary: string; number?: string };
export type MegaMenus = {
  capabilities: { intro: string; items: MegaItem[] };
  products: { intro: string; items: MegaItem[] };
};
type NavItem = { label: string; href: string; mega?: keyof MegaMenus };

export function Header({
  nav,
  mega,
  cta,
}: {
  nav: NavItem[];
  mega: MegaMenus;
  cta: { label: string; href: string };
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState<keyof MegaMenus | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const hoverTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const triggerRefs = useRef<Partial<Record<keyof MegaMenus, HTMLButtonElement | null>>>({});
  const baseId = useId();

  // Close menus on navigation (adjusting state during render, per React guidance).
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(null);
    setMobileOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const close = useCallback((returnFocus = false) => {
    setOpen((current) => {
      if (returnFocus && current) triggerRefs.current[current]?.focus();
      return null;
    });
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close(true);
    const onClick = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) close();
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, [open, close]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  const hoverOpen = (key: keyof MegaMenus | null) => {
    if (hoverTimer.current) clearTimeout(hoverTimer.current);
    hoverTimer.current = setTimeout(() => setOpen(key), key ? 120 : 220);
  };

  return (
    <header
      ref={headerRef}
      className={cn(
        "sticky top-0 z-50 border-b text-ivory transition-colors duration-300",
        scrolled || open ? "border-line-dark bg-obsidian/95 backdrop-blur-md" : "border-transparent bg-obsidian",
      )}
      onMouseLeave={() => open && hoverOpen(null)}
    >
      <div className="mx-auto flex h-18 w-full max-w-[88rem] items-center justify-between gap-6 px-5 sm:px-8 lg:h-20 lg:px-12">
        <Link href="/" className="shrink-0" aria-label="Block Position: home">
          <Logo className="h-7 lg:h-8" />
        </Link>

        <nav aria-label="Primary" className="hidden xl:block">
          <ul className="flex items-center gap-1">
            {nav
              .filter((n) => n.href !== "/")
              .map((item) => {
                const active = isActive(item.href);
                if (item.mega) {
                  const key = item.mega;
                  const panelId = `${baseId}-${key}`;
                  return (
                    <li key={item.href} onMouseEnter={() => hoverOpen(key)}>
                      <button
                        ref={(el) => {
                          triggerRefs.current[key] = el;
                        }}
                        type="button"
                        aria-expanded={open === key}
                        aria-controls={panelId}
                        onClick={() => setOpen(open === key ? null : key)}
                        className={cn(
                          "flex items-center gap-1.5 px-3 py-2 text-[0.875rem] transition-colors hover:text-ivory",
                          active || open === key ? "text-ivory" : "text-steel",
                        )}
                      >
                        {item.label}
                        <ChevronDown aria-hidden className={cn("size-3.5 transition-transform duration-200", open === key && "rotate-180")} />
                      </button>
                    </li>
                  );
                }
                return (
                  <li key={item.href} onMouseEnter={() => open && hoverOpen(null)}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={cn("block px-3 py-2 text-[0.875rem] transition-colors hover:text-ivory", active ? "text-ivory" : "text-steel")}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href={cta.href}
            className="hidden min-h-11 items-center gap-2 bg-olive px-5 text-[0.875rem] font-medium text-obsidian transition-colors hover:bg-[#9aa891] md:inline-flex"
          >
            {cta.label}
            <ArrowRight aria-hidden className="size-4" />
          </Link>
          <button
            type="button"
            className="inline-flex size-11 items-center justify-center border border-line-dark text-ivory xl:hidden"
            aria-expanded={mobileOpen}
            aria-controls={`${baseId}-mobile`}
            onClick={() => setMobileOpen(true)}
          >
            <Menu aria-hidden className="size-5" />
            <span className="sr-only">Open menu</span>
          </button>
        </div>
      </div>

      {/* Desktop mega-menu panels */}
      {(Object.keys(mega) as (keyof MegaMenus)[]).map((key) => {
        const panel = mega[key];
        const navItem = nav.find((n) => n.mega === key)!;
        return (
          <div
            key={key}
            id={`${baseId}-${key}`}
            hidden={open !== key}
            onMouseEnter={() => hoverOpen(key)}
            className="absolute inset-x-0 top-full hidden border-b border-line-dark bg-obsidian xl:block"
          >
            <div className="mx-auto grid max-w-[88rem] grid-cols-12 gap-10 px-12 py-12">
              <div className="col-span-3 border-r border-line-dark pr-10">
                <p className="eyebrow text-olive">{navItem.label}</p>
                <p className="mt-5 text-[0.9375rem] leading-relaxed text-steel">{panel.intro}</p>
                <Link href={navItem.href} className="group mt-8 inline-flex items-center gap-2 text-sm font-medium text-ivory">
                  <span className="border-b border-olive/60 pb-0.5 group-hover:border-olive">View all {navItem.label.toLowerCase()}</span>
                  <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </div>
              <ul className="col-span-9 grid grid-cols-3 gap-x-8 gap-y-2">
                {panel.items.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="group block border-t border-line-dark py-5 transition-colors hover:border-olive">
                      <span className="flex items-baseline gap-3">
                        {item.number && <span className="font-display text-xs text-steel-dim tabular-nums">{item.number}</span>}
                        <span className="font-display text-[1.0625rem] font-medium text-ivory group-hover:text-white">{item.title}</span>
                      </span>
                      <span className="mt-2 line-clamp-2 block text-sm leading-relaxed text-steel">{item.summary}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        );
      })}

      <MobileNav
        id={`${baseId}-mobile`}
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        nav={nav}
        mega={mega}
        cta={cta}
        isActive={isActive}
      />
    </header>
  );
}

function MobileNav({
  id,
  open,
  onClose,
  nav,
  mega,
  cta,
  isActive,
}: {
  id: string;
  open: boolean;
  onClose: () => void;
  nav: NavItem[];
  mega: MegaMenus;
  cta: { label: string; href: string };
  isActive: (href: string) => boolean;
}) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const [expanded, setExpanded] = useState<keyof MegaMenus | null>(null);

  useEffect(() => {
    if (!open) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "Tab" && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll<HTMLElement>("a[href], button:not([disabled])");
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
      previouslyFocused?.focus();
    };
  }, [open, onClose]);

  if (!open) return null;

  // Portal to <body>: the sticky header gains a backdrop-filter once scrolled, which makes it
  // the containing block for fixed descendants and would clip this overlay to the header's height.
  return createPortal(
    <div
      id={id}
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label="Site menu"
      className="fixed inset-0 z-[60] flex flex-col overflow-y-auto bg-obsidian text-ivory xl:hidden"
    >
      <div className="flex h-18 shrink-0 items-center justify-between border-b border-line-dark px-5 sm:px-8">
        <Logo className="h-7" />
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          className="inline-flex size-11 items-center justify-center border border-line-dark"
        >
          <X aria-hidden className="size-5" />
          <span className="sr-only">Close menu</span>
        </button>
      </div>
      <nav aria-label="Primary" className="flex-1 px-5 py-6 sm:px-8">
        <ul className="divide-y divide-line-dark border-b border-line-dark">
          {nav.map((item) => {
            if (item.mega) {
              const key = item.mega;
              const isOpen = expanded === key;
              return (
                <li key={item.href}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`${id}-${key}`}
                    onClick={() => setExpanded(isOpen ? null : key)}
                    className="flex w-full items-center justify-between py-4 text-left font-display text-xl"
                  >
                    {item.label}
                    <ChevronDown aria-hidden className={cn("size-5 text-steel transition-transform", isOpen && "rotate-180")} />
                  </button>
                  <ul id={`${id}-${key}`} hidden={!isOpen} className="space-y-1 pb-5">
                    <li>
                      <Link href={item.href} className="block py-2 text-[0.9375rem] font-medium text-olive">
                        All {item.label.toLowerCase()}
                      </Link>
                    </li>
                    {mega[key].items.map((m) => (
                      <li key={m.href}>
                        <Link href={m.href} className="block py-2 text-[0.9375rem] text-steel hover:text-ivory">
                          {m.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </li>
              );
            }
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className="block py-4 font-display text-xl aria-[current=page]:text-olive"
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
        <Link
          href={cta.href}
          className="mt-8 flex min-h-12 items-center justify-center gap-2 bg-olive px-5 font-medium text-obsidian"
        >
          {cta.label}
          <ArrowRight aria-hidden className="size-4" />
        </Link>
      </nav>
    </div>,
    document.body,
  );
}
