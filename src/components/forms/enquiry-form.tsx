"use client";

import Link from "next/link";
import { AlertTriangle, ArrowRight, CheckCircle2, Loader2, ShieldAlert } from "lucide-react";
import { useEffect, useId, useRef, useState, type FormEvent, type ReactNode, type Ref } from "react";
import { enquiryCategories, partnerTypes } from "@/content/site";
import type { Country } from "@/lib/countries";
import { enquirySchema, type EnquiryResponse } from "@/lib/enquiry-schema";
import { cn } from "@/lib/utils";

type Variant = "contact" | "partnership";
type Status = "idle" | "submitting" | "success" | "error";

declare global {
  interface Window {
    turnstile?: {
      render: (el: HTMLElement, opts: Record<string, unknown>) => string;
      reset: (id?: string) => void;
    };
  }
}

const FIELD_ORDER = ["fullName", "organisation", "role", "email", "phone", "country", "category", "partnerType", "website", "message", "consent"];

export function EnquiryForm({
  variant,
  countries,
  turnstileSiteKey,
  fallbackEmail,
}: {
  variant: Variant;
  countries: Country[];
  turnstileSiteKey?: string;
  fallbackEmail?: string | null;
}) {
  const uid = useId();
  const id = (name: string) => `${uid}-${name}`;
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState("");
  const [reference, setReference] = useState("");
  const categoryRef = useRef<HTMLSelectElement>(null);
  const startedAt = useRef(0);
  const turnstileToken = useRef("");
  const turnstileWidget = useRef<string | undefined>(undefined);
  const turnstileEl = useRef<HTMLDivElement>(null);
  const summaryRef = useRef<HTMLDivElement>(null);
  const resultRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    startedAt.current = Date.now();
    // Pre-select a category from ?category=product (links from product pages).
    if (variant === "contact") {
      const param = new URLSearchParams(window.location.search).get("category");
      if (param && categoryRef.current && enquiryCategories.some((c) => c.value === param)) {
        categoryRef.current.value = param;
      }
    }
  }, [variant]);

  // Optional Cloudflare Turnstile (only when a site key is configured).
  useEffect(() => {
    if (!turnstileSiteKey || !turnstileEl.current) return;
    const render = () => {
      if (!window.turnstile || !turnstileEl.current || turnstileWidget.current) return;
      turnstileWidget.current = window.turnstile.render(turnstileEl.current, {
        sitekey: turnstileSiteKey,
        theme: "light",
        callback: (t: string) => (turnstileToken.current = t),
        "expired-callback": () => (turnstileToken.current = ""),
      });
    };
    if (window.turnstile) return render();
    const s = document.createElement("script");
    s.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
    s.async = true;
    s.onload = render;
    document.head.appendChild(s);
  }, [turnstileSiteKey]);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "submitting") return;
    const fd = new FormData(e.currentTarget);
    const payload = {
      form: variant,
      fullName: String(fd.get("fullName") ?? ""),
      organisation: String(fd.get("organisation") ?? ""),
      role: String(fd.get("role") ?? ""),
      email: String(fd.get("email") ?? ""),
      phone: String(fd.get("phone") ?? ""),
      country: String(fd.get("country") ?? ""),
      category: String(fd.get("category") ?? ""),
      partnerType: fd.get("partnerType") ? String(fd.get("partnerType")) : undefined,
      website: String(fd.get("website") ?? ""),
      message: String(fd.get("message") ?? ""),
      consent: fd.get("consent") === "on",
      company_url: String(fd.get("company_url") ?? ""),
      startedAt: startedAt.current,
      turnstileToken: turnstileToken.current,
    };

    const check = enquirySchema.safeParse(payload);
    if (!check.success) {
      const fe: Record<string, string> = {};
      for (const issue of check.error.issues) {
        const k = String(issue.path[0]);
        if (!fe[k] && FIELD_ORDER.includes(k)) fe[k] = issue.message;
      }
      if (Object.keys(fe).length) {
        setErrors(fe);
        setFormError("");
        setStatus("idle");
        requestAnimationFrame(() => summaryRef.current?.focus());
        return;
      }
    }

    setErrors({});
    setFormError("");
    setStatus("submitting");
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await res.json().catch(() => null)) as EnquiryResponse | null;
      if (res.ok && data?.ok) {
        setReference(data.reference);
        setStatus("success");
        requestAnimationFrame(() => resultRef.current?.focus());
        return;
      }
      if (data && !data.ok && data.fieldErrors) {
        setErrors(data.fieldErrors);
        setStatus("idle");
        requestAnimationFrame(() => summaryRef.current?.focus());
        return;
      }
      setFormError(data && !data.ok ? data.error : "Something went wrong. Please try again.");
      setStatus("error");
    } catch {
      setFormError("We could not reach our server. Please check your connection and try again.");
      setStatus("error");
    } finally {
      if (turnstileWidget.current) window.turnstile?.reset(turnstileWidget.current);
      turnstileToken.current = "";
    }
  }

  if (status === "success") {
    return (
      <div className="border border-line-light bg-white p-8 sm:p-10" role="status">
        <CheckCircle2 aria-hidden className="size-8 text-olive-deep" />
        <h3 ref={resultRef} tabIndex={-1} className="mt-6 font-display text-2xl font-medium tracking-tight outline-none">
          Thank you. Your enquiry has been received.
        </h3>
        <p className="mt-4 text-slate">
          Your reference is <strong className="font-mono text-obsidian">{reference}</strong>. Please quote it in any
          related correspondence. A member of our team will review your enquiry and respond to the email address you provided.
        </p>
        <Link href="/" className="mt-8 inline-flex items-center gap-2 text-sm font-medium">
          Return to the homepage <ArrowRight aria-hidden className="size-4" />
        </Link>
      </div>
    );
  }

  const errorList = FIELD_ORDER.filter((k) => errors[k]);

  return (
    <form noValidate onSubmit={onSubmit} aria-describedby={id("notice")} className="space-y-8">
      <div id={id("notice")} className="flex gap-4 border-l-2 border-olive-deep bg-paper p-5 text-sm leading-relaxed text-slate">
        <ShieldAlert aria-hidden className="mt-0.5 size-5 shrink-0 text-olive-deep" />
        <p>
          <strong className="text-obsidian">Please do not submit confidential, classified or sensitive information</strong>{" "}
          through this form. Describe your requirement at a general level and we will agree a secure channel for any
          further detail.
        </p>
      </div>

      {errorList.length > 0 && (
        <div ref={summaryRef} tabIndex={-1} role="alert" className="border-2 border-[#a1271b] bg-[#a1271b]/5 p-5 outline-none">
          <h3 className="flex items-center gap-2 font-medium text-[#a1271b]">
            <AlertTriangle aria-hidden className="size-5" />
            There {errorList.length === 1 ? "is 1 problem" : `are ${errorList.length} problems`} with your submission
          </h3>
          <ul className="mt-3 space-y-1 text-sm">
            {errorList.map((k) => (
              <li key={k}>
                <a href={`#${id(k)}`} className="text-[#a1271b] underline underline-offset-2">{errors[k]}</a>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="grid gap-6 sm:grid-cols-2">
        <Field label="Full name" name="fullName" id={id("fullName")} error={errors.fullName} required autoComplete="name" />
        <Field label="Organisation" name="organisation" id={id("organisation")} error={errors.organisation} required autoComplete="organization" />
        <Field label="Professional role" name="role" id={id("role")} error={errors.role} required autoComplete="organization-title" />
        <Field label="Business email" name="email" id={id("email")} type="email" error={errors.email} required autoComplete="email" />
        <Field label="Telephone number" name="phone" id={id("phone")} type="tel" error={errors.phone} autoComplete="tel" hint="Include the country code, e.g. +44" />
        <SelectField label="Country" name="country" id={id("country")} error={errors.country} required autoComplete="country">
          <option value="">Select a country</option>
          {countries.map((c) => (
            <option key={c.code} value={c.code}>{c.name}</option>
          ))}
        </SelectField>

        {variant === "partnership" ? (
          <>
            <SelectField label="Organisation type" name="partnerType" id={id("partnerType")} error={errors.partnerType} required>
              <option value="">Select organisation type</option>
              {partnerTypes.map((p) => <option key={p} value={p}>{p}</option>)}
            </SelectField>
            <Field label="Organisation website" name="website" id={id("website")} type="url" error={errors.website} placeholder="https://" autoComplete="url" />
            <input type="hidden" name="category" value="partnership" />
          </>
        ) : (
          <SelectField
            selectRef={categoryRef}
            label="Enquiry category"
            name="category"
            id={id("category")}
            error={errors.category}
            required
            className="sm:col-span-2"
          >
            <option value="">Select a category</option>
            {enquiryCategories.map((c) => <option key={c.value} value={c.value}>{c.label}</option>)}
          </SelectField>
        )}

        <div className="sm:col-span-2">
          <Label htmlFor={id("message")} required>
            {variant === "partnership" ? "Proposed collaboration" : "Message"}
          </Label>
          <p id={`${id("message")}-hint`} className="mt-1 text-sm text-slate">
            {variant === "partnership"
              ? "Briefly describe your organisation, what you offer and how you envisage working together."
              : "Briefly describe your requirement or question (at least 20 characters)."}
          </p>
          <textarea
            id={id("message")}
            name="message"
            rows={6}
            required
            maxLength={4000}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={cn(`${id("message")}-hint`, errors.message && `${id("message")}-error`)}
            className={inputClass(errors.message)}
          />
          <FieldError id={`${id("message")}-error`} message={errors.message} />
        </div>
      </div>

      {/* Honeypot: hidden from people and assistive technology */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor={id("company_url")}>Leave this field empty</label>
        <input id={id("company_url")} name="company_url" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div>
        <div className="flex items-start gap-3">
          <input
            id={id("consent")}
            name="consent"
            type="checkbox"
            required
            aria-invalid={Boolean(errors.consent)}
            aria-describedby={errors.consent ? `${id("consent")}-error` : undefined}
            className="mt-1 size-5 shrink-0 accent-obsidian"
          />
          <label htmlFor={id("consent")} className="text-sm leading-relaxed text-slate">
            I have read the{" "}
            <Link href="/privacy-policy" className="text-obsidian underline underline-offset-2">privacy policy</Link>{" "}
            and understand how my details will be used to respond to this enquiry.<span className="text-[#a1271b]"> *</span>
          </label>
        </div>
        <FieldError id={`${id("consent")}-error`} message={errors.consent} />
      </div>

      {turnstileSiteKey && <div ref={turnstileEl} />}

      {status === "error" && (
        <div role="alert" className="border-l-2 border-[#a1271b] bg-[#a1271b]/5 p-5 text-sm">
          <p className="font-medium text-[#a1271b]">{formError}</p>
          {fallbackEmail && (
            <p className="mt-2 text-slate">
              You can also email <a className="underline" href={`mailto:${fallbackEmail}`}>{fallbackEmail}</a>.
            </p>
          )}
        </div>
      )}

      <div className="flex flex-wrap items-center gap-6">
        <button
          type="submit"
          disabled={status === "submitting"}
          aria-busy={status === "submitting"}
          className="inline-flex min-h-12 items-center gap-3 bg-obsidian px-7 font-medium text-ivory transition-colors hover:bg-gunmetal disabled:cursor-progress disabled:opacity-80"
        >
          {status === "submitting" ? (
            <>
              <Loader2 aria-hidden className="size-4 animate-spin" /> Sending enquiry
            </>
          ) : (
            <>
              {variant === "partnership" ? "Submit partnership enquiry" : "Send enquiry"}
              <ArrowRight aria-hidden className="size-4" />
            </>
          )}
        </button>
        <p className="text-sm text-slate"><span className="text-[#a1271b]">*</span> Required field</p>
      </div>
      <p className="sr-only" aria-live="polite">{status === "submitting" ? "Sending your enquiry." : ""}</p>
    </form>
  );
}

const inputClass = (error?: string) =>
  cn(
    "mt-2 block w-full border bg-white px-4 py-3 text-[0.9375rem] text-obsidian transition-colors placeholder:text-slate/70 focus:border-obsidian focus:outline-2 focus:outline-offset-0 focus:outline-olive-deep",
    error ? "border-[#a1271b]" : "border-obsidian/25 hover:border-obsidian/50",
  );

function Label({ htmlFor, required, children }: { htmlFor: string; required?: boolean; children: ReactNode }) {
  return (
    <label htmlFor={htmlFor} className="block text-sm font-medium text-obsidian">
      {children}
      {required && <span className="text-[#a1271b]"> *</span>}
    </label>
  );
}

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-2 flex items-center gap-1.5 text-sm text-[#a1271b]">
      <AlertTriangle aria-hidden className="size-4 shrink-0" />
      {message}
    </p>
  );
}

function Field({
  label,
  name,
  id,
  error,
  hint,
  required,
  type = "text",
  autoComplete,
  placeholder,
}: {
  label: string;
  name: string;
  id: string;
  error?: string;
  hint?: string;
  required?: boolean;
  type?: string;
  autoComplete?: string;
  placeholder?: string;
}) {
  const describedBy = cn(hint && `${id}-hint`, error && `${id}-error`) || undefined;
  return (
    <div>
      <Label htmlFor={id} required={required}>{label}</Label>
      {hint && <p id={`${id}-hint`} className="mt-1 text-sm text-slate">{hint}</p>}
      <input
        id={id}
        name={name}
        type={type}
        required={required}
        autoComplete={autoComplete}
        placeholder={placeholder}
        aria-invalid={Boolean(error)}
        aria-describedby={describedBy}
        className={inputClass(error)}
      />
      <FieldError id={`${id}-error`} message={error} />
    </div>
  );
}

function SelectField({
  label,
  name,
  id,
  error,
  required,
  children,
  defaultValue,
  autoComplete,
  className,
  selectRef,
}: {
  label: string;
  name: string;
  id: string;
  error?: string;
  required?: boolean;
  children: ReactNode;
  selectRef?: Ref<HTMLSelectElement>;
  defaultValue?: string;
  autoComplete?: string;
  className?: string;
}) {
  return (
    <div className={className}>
      <Label htmlFor={id} required={required}>{label}</Label>
      <select
        ref={selectRef}
        id={id}
        name={name}
        required={required}
        defaultValue={defaultValue}
        autoComplete={autoComplete}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        className={cn(inputClass(error), "appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 16 16%22><path fill=%22none%22 stroke=%22%230B1119%22 stroke-width=%221.5%22 d=%22M4 6l4 4 4-4%22/></svg>')] bg-[length:16px] bg-[right_1rem_center] bg-no-repeat pr-10")}
      >
        {children}
      </select>
      <FieldError id={`${id}-error`} message={error} />
    </div>
  );
}
