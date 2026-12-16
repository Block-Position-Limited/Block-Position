# Integration Configuration Checklist

## 1. Enquiry delivery (required before launch)
The endpoint is `POST /api/enquiry` (`src/app/api/enquiry/route.ts`). Delivery is in `src/lib/enquiry-delivery.ts`. With no provider configured, submissions fail with a genuine "temporarily unavailable" message (HTTP 503). Nothing is silently dropped.

### Option A: email via Resend
- [ ] Create a Resend account; add and verify the sending domain (adds DKIM/SPF `TXT` records: **add, do not replace** existing records; coordinate with whoever manages email)
- [ ] Set `RESEND_API_KEY`, `ENQUIRY_TO_EMAIL=blockpositionlimited@gmail.com` (agreed 8 Dec 2026), `ENQUIRY_FROM_EMAIL` (for example `Block Position Website <website@blockposition.com>`; the sending domain blockposition.com must be verified in Resend)
- [ ] Enquiries arrive with subject `[BP-YYMMDD-XXXXXX] <Category>: <Organisation>` and `Reply-To` set to the enquirer
- [ ] In Resend, disable inbound/receiving features that are not needed

### Option B: webhook / CRM
- [ ] Set `ENQUIRY_WEBHOOK_URL` (HubSpot workflow webhook, Salesforce endpoint, Zapier, Make, Power Automate…)
- [ ] Optional: set `ENQUIRY_WEBHOOK_SECRET` and verify `X-BlockPosition-Signature` = HMAC-SHA256(hex) of the raw body
- [ ] Map fields: `reference, receivedAt, source, form, category, categoryLabel, partnerType, fullName, organisation, role, email, phone, country (ISO-3166 alpha-2), website, message, flags[]`

### Verify
- [ ] Submit a real enquiry on staging and production; confirm receipt and reference
- [ ] Confirm the failure state by temporarily removing the provider on a preview deployment
- [ ] `BASE_URL=<staging-url> npm run test:forms` (exhausts the rate limit for your IP for 10 minutes)

## 2. Anti-spam
**Vercel BotID (Basic, free on all plans)** protects `POST /api/enquiry`. It is invisible to visitors and needs no keys. Requests without a valid browser token get a 403 and never reach Resend. The route list and check level live in `src/lib/bot-protection.ts`; the client (`src/instrumentation-client.ts`) and the API route both read them from there.
- [ ] After deploying, submit the form once in a normal browser (expect success), then run `BASE_URL=https://www.blockposition.com npm run test:forms` (expect the scripted enquiries to be blocked with 403)
- [ ] Vercel → Settings → Security: keep **Secure Backend Access with OIDC** enabled; BotID needs it. If the check cannot run, enquiries are still delivered but flagged `bot-check-unavailable`

Also built in: honeypot field, minimum fill time (3s) and maximum form age (12h), same-origin check, 16KB body limit, input sanitisation, rate limits (20 attempts and 5 accepted submissions per IP per 10 minutes), review flags for consumer email domains and link-heavy messages.
- Optional, not in use: Cloudflare Turnstile. To add a visible challenge, create a widget for `www.blockposition.com` (+ staging host) and set `NEXT_PUBLIC_TURNSTILE_SITE_KEY` and `TURNSTILE_SECRET_KEY`. The widget and CSP entries activate automatically.

## 3. Rate limiting at scale
The built-in limiter is in-memory per server instance (see KNOWN-LIMITATIONS).
- [ ] For strict global limits, add a Vercel Firewall rate-limit rule for `/api/enquiry` (Firewall → Rules; one rule is included on Hobby; suggested: 10 requests per 10 minutes per IP), **or** replace `src/lib/rate-limit.ts` with Upstash Redis (`@upstash/ratelimit`); the function signature can stay the same.

## 4. Analytics
- [x] Decided 4 Dec 2026: Vercel Web Analytics now (already reflected in the privacy policy); GA4 later
- [ ] Vercel Web Analytics: enable in Vercel, set `NEXT_PUBLIC_ENABLE_ANALYTICS=true` in Production
- [ ] GA4 (later): add a consent banner, CSP entries and a privacy policy update first (see DEPLOYMENT §7)

## 5. Search
- [ ] Search Console domain property and sitemap submission (DEPLOYMENT §7)

## 6. Monitoring
- [ ] Vercel → Logs: alert on `[enquiry] delivery failed` (Log Drains or a monitoring integration)
- [ ] Uptime monitor on `/` and a synthetic POST check if desired
