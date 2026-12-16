import { randomBytes } from "node:crypto";
import { checkBotId } from "botid/server";
import { NextResponse, type NextRequest } from "next/server";
import { BOT_CHECK_LEVEL } from "@/lib/bot-protection";
import { deliverEnquiry } from "@/lib/enquiry-delivery";
import { enquirySchema, isFreeMailDomain, type EnquiryResponse } from "@/lib/enquiry-schema";
import { rateLimit } from "@/lib/rate-limit";
import { siteUrl } from "@/lib/site-config";

const MAX_BODY_BYTES = 16_000;
const MIN_FILL_MS = 3_000; // humans take longer than 3s to complete the form
const BOT_CHECK_TIMEOUT_MS = 5_000;
const MAX_FORM_AGE_MS = 1000 * 60 * 60 * 12;

const json = (body: EnquiryResponse, status: number, headers?: Record<string, string>) =>
  NextResponse.json(body, { status, headers: { "Cache-Control": "no-store", ...headers } });

function clientIp(req: NextRequest) {
  return (
    req.headers.get("x-real-ip") ??
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    "unknown"
  );
}

function allowedOrigin(req: NextRequest) {
  const origin = req.headers.get("origin");
  if (!origin) return false;
  const allowed = new Set([siteUrl, new URL(req.url).origin]);
  for (const extra of (process.env.ENQUIRY_ALLOWED_ORIGINS ?? "").split(",")) {
    if (extra.trim()) allowed.add(extra.trim().replace(/\/$/, ""));
  }
  return allowed.has(origin);
}

async function verifyTurnstile(token: string, ip: string) {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return true; // Turnstile not configured: honeypot + timing + rate limit still apply.
  if (!token) return false;
  const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
    method: "POST",
    body: new URLSearchParams({ secret, response: token, remoteip: ip }),
    signal: AbortSignal.timeout(8_000),
  }).catch(() => null);
  if (!res?.ok) return false;
  const data = (await res.json()) as { success?: boolean };
  return data.success === true;
}

/**
 * Vercel BotID: rejects requests that did not come from a genuine browser
 * session on this site. A missing or forged token is always reported as "bot".
 * "unavailable" means the check itself could not run (Vercel outage, or the app
 * is running outside Vercel). Those enquiries are let through and flagged, so
 * an outage never silently blocks real customers.
 */
async function botCheck(): Promise<"human" | "bot" | "unavailable"> {
  try {
    const result = await Promise.race([
      checkBotId({ advancedOptions: { checkLevel: BOT_CHECK_LEVEL } }),
      new Promise<never>((_, reject) => setTimeout(() => reject(new Error("timed out")), BOT_CHECK_TIMEOUT_MS)),
    ]);
    if (typeof result.isBot !== "boolean") throw new Error("unexpected BotID response");
    return result.isBot ? "bot" : "human";
  } catch (err) {
    console.error(`[enquiry] bot check unavailable: ${err instanceof Error ? err.message : "unknown"}`);
    return "unavailable";
  }
}

export async function POST(req: NextRequest) {
  // 1. Same-origin requests only.
  if (!allowedOrigin(req)) {
    return json({ ok: false, error: "This form can only be submitted from the Block Position website." }, 403);
  }

  // 2. Content type and size.
  if (!req.headers.get("content-type")?.includes("application/json")) {
    return json({ ok: false, error: "Unsupported request format." }, 415);
  }
  const raw = await req.text();
  if (raw.length > MAX_BODY_BYTES) {
    return json({ ok: false, error: "Your message is too long. Please shorten it and try again." }, 413);
  }

  // 3. Rate limit: 20 attempts per IP per 10 minutes (any outcome).
  const ip = clientIp(req);
  const limit = rateLimit(`enquiry-attempt:${ip}`, 20, 10 * 60_000);
  if (!limit.ok) {
    return json(
      { ok: false, error: "Too many submissions from your connection. Please wait a few minutes and try again." },
      429,
      { "Retry-After": String(limit.retryAfter) },
    );
  }

  // 4. Parse and validate.
  let body: unknown;
  try {
    body = JSON.parse(raw);
  } catch {
    return json({ ok: false, error: "The submission could not be read. Please try again." }, 400);
  }
  const parsed = enquirySchema.safeParse(body);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? "form");
      if (!fieldErrors[key]) fieldErrors[key] = issue.message;
    }
    // Honeypot or timing field failures are reported generically.
    if (fieldErrors.company_url || fieldErrors.elapsedMs) {
      return json({ ok: false, error: "Your submission could not be accepted. Please try again." }, 400);
    }
    return json({ ok: false, error: "Please correct the highlighted fields.", fieldErrors }, 422);
  }
  const data = parsed.data;

  // 5. Bot heuristics.
  if (data.elapsedMs < MIN_FILL_MS || data.elapsedMs > MAX_FORM_AGE_MS) {
    return json({ ok: false, error: "Your submission could not be accepted. Please refresh the page and try again." }, 400);
  }
  const bot = await botCheck();
  if (bot === "bot") {
    console.warn("[enquiry] blocked by bot check");
    return json(
      { ok: false, error: "We could not confirm this submission came from a person. Please refresh the page and try again." },
      403,
    );
  }
  if (!(await verifyTurnstile(data.turnstileToken, ip))) {
    return json({ ok: false, error: "We could not verify the security check. Please try again." }, 400);
  }

  // 6. Stricter limit on valid submissions: 5 per IP per 10 minutes.
  const sendLimit = rateLimit(`enquiry-send:${ip}`, 5, 10 * 60_000);
  if (!sendLimit.ok) {
    return json(
      { ok: false, error: "Too many submissions from your connection. Please wait a few minutes and try again." },
      429,
      { "Retry-After": String(sendLimit.retryAfter) },
    );
  }

  // 7. Review flags (informational, passed to the recipient; never shown to the visitor).
  const flags: string[] = [];
  if (bot === "unavailable") flags.push("bot-check-unavailable");
  if (isFreeMailDomain(data.email)) flags.push("consumer-email-domain");
  if (/(https?:\/\/[^\s]+[\s\S]*){3,}/i.test(data.message)) flags.push("multiple-links");

  // 8. Deliver.
  const reference = `BP-${new Date().toISOString().slice(2, 10).replace(/-/g, "")}-${randomBytes(3).toString("hex").toUpperCase()}`;
  const result = await deliverEnquiry(data, reference, flags);
  if (!result.ok) {
    console.error(`[enquiry] delivery failed ref=${reference} reason=${result.reason}`);
    return json(
      {
        ok: false,
        error:
          result.reason === "not_configured"
            ? "Online enquiries are temporarily unavailable. Please try again later."
            : "We could not send your enquiry just now. Please try again in a few minutes.",
      },
      503,
    );
  }
  return json({ ok: true, reference }, 200);
}

export function GET() {
  return json({ ok: false, error: "Method not allowed." }, 405, { Allow: "POST" });
}
