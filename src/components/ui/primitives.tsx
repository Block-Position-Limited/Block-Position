import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";
import { showDrafts } from "@/lib/site-config";
import { isApproved } from "@/content/approvals";

export function Container({ className, ...props }: ComponentProps<"div">) {
  return <div className={cn("mx-auto w-full max-w-[88rem] px-5 sm:px-8 lg:px-12", className)} {...props} />;
}

type Tone = "dark" | "light" | "paper" | "gunmetal";
const toneClass: Record<Tone, string> = {
  dark: "bg-obsidian text-ivory",
  gunmetal: "bg-gunmetal text-ivory",
  light: "surface-light bg-ivory text-obsidian",
  paper: "surface-light bg-paper text-obsidian",
};

export function Section({
  tone = "light",
  className,
  grid,
  children,
  ...props
}: ComponentProps<"section"> & { tone?: Tone; grid?: boolean }) {
  const dark = tone === "dark" || tone === "gunmetal";
  return (
    <section
      className={cn(
        "relative py-20 sm:py-24 lg:py-32",
        toneClass[tone],
        grid && (dark ? "bg-grid-dark" : "bg-grid-light"),
        className,
      )}
      {...props}
    >
      {children}
    </section>
  );
}

/** Section label: "01 — Capabilities" */
export function Eyebrow({
  number,
  children,
  tone = "light",
  className,
}: {
  number?: string;
  children: ReactNode;
  tone?: "light" | "dark";
  className?: string;
}) {
  return (
    <p className={cn("eyebrow flex items-center gap-3", tone === "dark" ? "text-olive" : "text-olive-deep", className)}>
      <span aria-hidden className={cn("inline-block size-2", tone === "dark" ? "bg-olive" : "bg-olive-deep")} />
      {number && <span className="tabular-nums">{number}</span>}
      {number && <span aria-hidden className={cn("h-px w-6", tone === "dark" ? "bg-steel/40" : "bg-obsidian/25")} />}
      <span>{children}</span>
    </p>
  );
}

type ButtonVariant = "primary" | "secondary" | "ghost-dark" | "dark";
const buttonClass: Record<ButtonVariant, string> = {
  primary: "bg-olive text-obsidian hover:bg-[#9aa891] focus-visible:outline-olive",
  secondary: "border border-steel/40 text-ivory hover:border-ivory hover:bg-ivory/5",
  "ghost-dark": "border border-obsidian/25 text-obsidian hover:border-obsidian hover:bg-obsidian/5",
  dark: "bg-obsidian text-ivory hover:bg-gunmetal",
};

export function ButtonLink({
  href,
  variant = "primary",
  children,
  className,
  icon = true,
  ...props
}: ComponentProps<typeof Link> & { variant?: ButtonVariant; icon?: boolean }) {
  return (
    <Link
      href={href}
      className={cn(
        "group inline-flex min-h-12 items-center justify-center gap-3 px-6 py-3 text-[0.9375rem] font-medium tracking-tight transition-colors duration-200",
        buttonClass[variant],
        className,
      )}
      {...props}
    >
      {children}
      {icon && <ArrowRight aria-hidden className="size-4 transition-transform duration-300 group-hover:translate-x-1" />}
    </Link>
  );
}

export function TextLink({
  href,
  children,
  tone = "light",
  className,
  external,
}: {
  href: string;
  children: ReactNode;
  tone?: "light" | "dark";
  className?: string;
  external?: boolean;
}) {
  const Icon = external ? ArrowUpRight : ArrowRight;
  return (
    <Link
      href={href}
      className={cn(
        "group inline-flex items-center gap-2 text-sm font-medium tracking-tight",
        tone === "dark" ? "text-ivory" : "text-obsidian",
        className,
      )}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      <span className={cn("border-b pb-0.5 transition-colors", tone === "dark" ? "border-olive/60 group-hover:border-olive" : "border-olive-deep/50 group-hover:border-obsidian")}>
        {children}
      </span>
      <Icon aria-hidden className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
    </Link>
  );
}

/**
 * Approval marker. Rendered on staging/development only, never in production.
 */
export function DraftMarker({
  label = "Proposed content: awaiting client approval",
  approvalRef,
  className,
}: {
  label?: string;
  approvalRef?: string;
  className?: string;
}) {
  if (!showDrafts) return null;
  // Markers tied to an approval reference disappear once that content is approved.
  if (approvalRef && isApproved(approvalRef)) return null;
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 border border-dashed border-[#c9a227] bg-[#c9a227]/10 px-2 py-1 font-mono text-[0.6875rem] tracking-wide text-[#5c4600] [.bg-obsidian_&]:text-[#e2c25a] [.bg-gunmetal_&]:text-[#e2c25a]",
        className,
      )}
    >
      {label}
      {approvalRef && <span>· {approvalRef}</span>}
    </span>
  );
}

export function SectionHeader({
  number,
  eyebrow,
  title,
  intro,
  tone = "light",
  className,
  action,
}: {
  number?: string;
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  tone?: "light" | "dark";
  className?: string;
  action?: ReactNode;
}) {
  return (
    <div className={cn("grid gap-8 lg:grid-cols-12 lg:gap-12", className)}>
      <div className="lg:col-span-7">
        <Eyebrow number={number} tone={tone}>{eyebrow}</Eyebrow>
        <h2 className="text-display-md mt-6">{title}</h2>
      </div>
      {(intro || action) && (
        <div className="flex flex-col justify-end gap-6 lg:col-span-5">
          {intro && <div className={cn("text-lead", tone === "dark" ? "text-steel" : "text-slate")}>{intro}</div>}
          {action}
        </div>
      )}
    </div>
  );
}
