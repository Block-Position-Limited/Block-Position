import { z } from "zod";
import { enquiryCategories, partnerTypes } from "@/content/site";

// Avoid zod's eval-based JIT so the strict CSP (no unsafe-eval) is never triggered.
z.config({ jitless: true });

/**
 * Enquiry schema, shared by the client form (instant feedback) and the server
 * route (authoritative validation). The server never trusts client validation.
 */
const text = (label: string, max: number, min = 1) =>
  z
    .string({ error: `${label} is required.` })
    .trim()
    .min(min, min > 1 ? `${label} must be at least ${min} characters.` : `${label} is required.`)
    .max(max, `${label} must be ${max} characters or fewer.`)
    // Reject control characters (header-injection and log-forging defence).
    .refine((v) => !/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/.test(v), `${label} contains invalid characters.`);

const FREE_MAIL = /@(gmail|googlemail|yahoo|hotmail|outlook|live|icloud|aol|proton|protonmail|gmx|mail)\./i;

export const enquirySchema = z
  .object({
    form: z.enum(["contact", "partnership"]),
    fullName: text("Full name", 120, 2),
    organisation: text("Organisation", 160, 2),
    role: text("Professional role", 120, 2),
    email: z
      .string({ error: "Business email is required." })
      .trim()
      .max(254)
      .email("Enter a valid email address, like name@organisation.com."),
    phone: z
      .string()
      .trim()
      .max(32)
      .refine((v) => v === "" || /^\+?[0-9 ()\-.]{6,32}$/.test(v), "Enter a valid telephone number, including the country code.")
      .optional()
      .default(""),
    country: text("Country", 2, 2).refine((v) => /^[A-Z]{2}$/.test(v), "Select a country."),
    category: z.enum(enquiryCategories.map((c) => c.value) as [string, ...string[]], {
      error: "Select an enquiry category.",
    }),
    partnerType: z.enum(partnerTypes).optional(),
    website: z
      .string()
      .trim()
      .max(200)
      .refine((v) => v === "" || /^https?:\/\/[^\s]+\.[^\s]+$/i.test(v), "Enter a full web address beginning with https://")
      .optional()
      .default(""),
    message: text("Message", 4000, 20),
    consent: z.literal(true, { error: "Please confirm you have read the privacy notice." }),
    // ── Anti-spam fields (not shown to people) ──
    /** Honeypot: must be empty. */
    company_url: z.string().max(0).optional().default(""),
    /** Time spent on the form in milliseconds. A duration, so a wrong device clock cannot block a visitor. */
    elapsedMs: z.number().int().nonnegative(),
    /** Cloudflare Turnstile token (required only when Turnstile is configured). */
    turnstileToken: z.string().max(4096).optional().default(""),
  })
  .superRefine((v, ctx) => {
    if (v.form === "partnership" && !v.partnerType) {
      ctx.addIssue({ code: "custom", path: ["partnerType"], message: "Select your organisation type." });
    }
  });

export type EnquiryInput = z.input<typeof enquirySchema>;
export type Enquiry = z.output<typeof enquirySchema>;

/** Soft signal used to flag (not reject) enquiries from consumer email domains. */
export const isFreeMailDomain = (email: string) => FREE_MAIL.test(email);

export type EnquiryResponse =
  | { ok: true; reference: string }
  | { ok: false; error: string; fieldErrors?: Record<string, string> };
