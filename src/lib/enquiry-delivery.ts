import "server-only";
import { createHmac } from "node:crypto";
import { enquiryCategories } from "@/content/site";
import type { Enquiry } from "./enquiry-schema";

/**
 * ENQUIRY DELIVERY: integration point.
 *
 * Choose ONE provider with environment variables (see .env.example):
 *
 *   1. Email via Resend   RESEND_API_KEY, ENQUIRY_TO_EMAIL, ENQUIRY_FROM_EMAIL
 *   2. Webhook / CRM      ENQUIRY_WEBHOOK_URL (+ optional ENQUIRY_WEBHOOK_SECRET)
 *                         POSTs JSON; works with HubSpot workflows, Zapier, Make,
 *                         Power Automate, Salesforce endpoints, etc.
 *   3. Log only           ENQUIRY_DELIVERY=log (development and testing ONLY)
 *
 * If nothing is configured, delivery fails and the visitor sees a genuine
 * error state with alternative contact guidance. Enquiries are never silently
 * dropped and success is never reported unless a provider accepted the message.
 */

export type DeliveryResult = { ok: true; provider: string } | { ok: false; reason: string };

const categoryLabel = (v: string) => enquiryCategories.find((c) => c.value === v)?.label ?? v;

function toPlainText(e: Enquiry, ref: string, meta: { flags: string[] }) {
  return [
    `Reference: ${ref}`,
    `Form: ${e.form}`,
    `Category: ${categoryLabel(e.category)}`,
    e.partnerType ? `Organisation type: ${e.partnerType}` : null,
    "",
    `Name: ${e.fullName}`,
    `Organisation: ${e.organisation}`,
    `Role: ${e.role}`,
    `Email: ${e.email}`,
    e.phone ? `Telephone: ${e.phone}` : null,
    `Country: ${e.country}`,
    e.website ? `Website: ${e.website}` : null,
    "",
    "Message:",
    e.message,
    "",
    meta.flags.length ? `Review flags: ${meta.flags.join(", ")}` : null,
  ]
    .filter((l) => l !== null)
    .join("\n");
}

async function viaResend(e: Enquiry, ref: string, flags: string[]): Promise<DeliveryResult> {
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: process.env.ENQUIRY_FROM_EMAIL,
      to: process.env.ENQUIRY_TO_EMAIL!.split(",").map((s) => s.trim()),
      reply_to: e.email,
      subject: `[${ref}] ${categoryLabel(e.category)}: ${e.organisation}`,
      text: toPlainText(e, ref, { flags }),
    }),
    signal: AbortSignal.timeout(10_000),
  });
  if (!res.ok) return { ok: false, reason: `resend_${res.status}` };
  return { ok: true, provider: "resend" };
}

async function viaWebhook(e: Enquiry, ref: string, flags: string[]): Promise<DeliveryResult> {
  const payload = JSON.stringify({
    reference: ref,
    receivedAt: new Date().toISOString(),
    source: "blockposition.com",
    form: e.form,
    category: e.category,
    categoryLabel: categoryLabel(e.category),
    partnerType: e.partnerType ?? null,
    fullName: e.fullName,
    organisation: e.organisation,
    role: e.role,
    email: e.email,
    phone: e.phone || null,
    country: e.country,
    website: e.website || null,
    message: e.message,
    flags,
  });
  const headers: Record<string, string> = { "Content-Type": "application/json" };
  if (process.env.ENQUIRY_WEBHOOK_SECRET) {
    headers["X-BlockPosition-Signature"] = createHmac("sha256", process.env.ENQUIRY_WEBHOOK_SECRET)
      .update(payload)
      .digest("hex");
  }
  const res = await fetch(process.env.ENQUIRY_WEBHOOK_URL!, {
    method: "POST",
    headers,
    body: payload,
    signal: AbortSignal.timeout(10_000),
  });
  if (!res.ok) return { ok: false, reason: `webhook_${res.status}` };
  return { ok: true, provider: "webhook" };
}

export async function deliverEnquiry(e: Enquiry, ref: string, flags: string[]): Promise<DeliveryResult> {
  try {
    if (process.env.RESEND_API_KEY && process.env.ENQUIRY_TO_EMAIL && process.env.ENQUIRY_FROM_EMAIL) {
      return await viaResend(e, ref, flags);
    }
    if (process.env.ENQUIRY_WEBHOOK_URL) {
      return await viaWebhook(e, ref, flags);
    }
    if (process.env.ENQUIRY_DELIVERY === "log") {
      // Development/testing only. Never enable in production.
      console.info(`[enquiry:log] ${ref}\n${toPlainText(e, ref, { flags })}`);
      return { ok: true, provider: "log" };
    }
    return { ok: false, reason: "not_configured" };
  } catch (err) {
    return { ok: false, reason: err instanceof Error ? err.name : "unknown" };
  }
}
