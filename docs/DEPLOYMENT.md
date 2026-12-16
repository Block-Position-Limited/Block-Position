# Deployment: GitHub, Vercel and www.blockposition.com

> **Authorisation:** on 4 Dec 2026 the client authorised **Victor Sonde or Levi Udoh** to make DNS and hosting changes for blockposition.com. Record who made each change and when, and back up the DNS zone first.

## 1. GitHub repository
```bash
git remote add origin git@github.com:<org>/blockposition-website.git
git push -u origin main
```
- Create the repository as **private**.
- Protect `main`: require pull requests and passing checks.
- Recommended branches: `main` → production, `staging` → staging preview.
- Enable Dependabot alerts and security updates (Settings → Code security).

## 2. Vercel project
1. Vercel → Add New → Project → import the repository. Framework preset: **Next.js**. Build command `npm run build`, install `npm ci`, Node.js **20.x or later**.
2. Environment variables (Settings → Environment Variables). See `.env.example`.

| Variable | Production | Preview / Staging |
|---|---|---|
| `NEXT_PUBLIC_SITE_ENV` | `production` | `staging` |
| `NEXT_PUBLIC_SITE_URL` | `https://www.blockposition.com` | staging URL |
| `NEXT_PUBLIC_ALLOW_INDEXING` | `false` until launch approval, then `true` | `false` |
| Enquiry delivery (one option) | live provider | test inbox / webhook |
| `ENQUIRY_ALLOWED_ORIGINS` | — | staging URL(s) if different from the request host |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY`, `TURNSTILE_SECRET_KEY` | leave unset (BotID is used) | leave unset |
| `NEXT_PUBLIC_ENABLE_ANALYTICS` | `true` (approved 4 Dec 2026) | `false` |

3. **Production builds fail while any visible content is still `proposed`.** This is intentional. Complete approvals first (or, for a rehearsal only, set `APPROVAL_GATE=warn` on a non-public deployment).

## 3. Staging deployment
- Assign the `staging` branch a domain, e.g. `staging.blockposition.com` (Settings → Domains → assign to branch), or use the Vercel preview URL.
- Turn on **Vercel Authentication / Deployment Protection** for previews so staging is not public.
- Staging is always `noindex` (meta robots, `X-Robots-Tag` header, `robots.txt` disallow, empty sitemap) and shows the yellow environment banner and approval markers.

## 4. Production domain, DNS and SSL
**Canonical host: `https://www.blockposition.com`.** The apex `blockposition.com` permanently redirects to `www`.

1. Vercel → Settings → Domains: add `www.blockposition.com` and `blockposition.com`. Set `blockposition.com` to **redirect (308) to www.blockposition.com**.
2. At the DNS provider (first export a **full backup** of the current zone):

| Type | Name | Value | Notes |
|---|---|---|---|
| A | `@` | `76.76.21.21` | Vercel apex. **Confirm the value shown in the Vercel dashboard**, as Vercel may issue project-specific records. |
| CNAME | `www` | `cname.vercel-dns.com` | **Confirm in dashboard.** |

3. **Preserve all email-related records exactly as they are:** `MX`, SPF `TXT` (`v=spf1 …`), DKIM (`*._domainkey`), DMARC (`_dmarc`), and any verification `TXT` records. Do **not** move nameservers to Vercel unless every existing record is recreated first. Changing only the `A`/`CNAME` records above is the low-risk path.
4. If a `CAA` record exists, ensure it permits Let's Encrypt (`0 issue "letsencrypt.org"`).
5. SSL: Vercel issues and renews certificates automatically once DNS resolves. HSTS (`max-age=63072000; includeSubDomains; preload`) is sent by the app. Submit to the HSTS preload list **only** after confirming every subdomain serves HTTPS.
6. Lower DNS TTL to 300s a day before cut-over; restore afterwards.

## 5. Canonical URLs
`NEXT_PUBLIC_SITE_URL` drives canonical tags, Open Graph URLs, JSON-LD, the sitemap and robots. Keep it `https://www.blockposition.com` in production.

## 6. Launch checklist
- [ ] All register items approved; `npm run approvals` shows zero pending
- [ ] Legal pages reviewed; brackets removed
- [ ] Company facts supplied (`company.ts`)
- [ ] Enquiry delivery configured and a live test enquiry received (see INTEGRATION-CHECKLIST)
- [ ] DNS cut-over authorised and email records verified unchanged afterwards (send and receive a test email)
- [ ] `NEXT_PUBLIC_ALLOW_INDEXING=true` set, production redeployed
- [ ] `https://www.blockposition.com/robots.txt` allows crawling; `/sitemap.xml` lists pages
- [ ] Apex redirects to www; HTTP redirects to HTTPS
- [ ] Lighthouse re-run on the live URL; results added to TESTING-RESULTS

## 7. Search Console and analytics
- **Google Search Console:** add a *Domain property* for `blockposition.com` (DNS TXT verification: add the TXT record **without** removing others). Submit `https://www.blockposition.com/sitemap.xml`.
- **Bing Webmaster Tools:** import from Search Console.
- **Google Analytics 4 (planned later):** GA4 sets cookies, so before adding it you will need a cookie consent banner (consent before any GA script loads), CSP additions in `next.config.ts` for `https://www.googletagmanager.com` and `https://*.google-analytics.com`, and an update to the privacy policy's "Analytics and cookies" section.
- **Analytics:** Vercel Web Analytics is built in and cookieless. Enable it in the Vercel project, then set `NEXT_PUBLIC_ENABLE_ANALYTICS=true`. The CSP already permits it. If another analytics tool is chosen, update the CSP in `next.config.ts` and the privacy policy.

## 8. Rollback
Vercel → Deployments → select the previous production deployment → **Promote to Production**. DNS rollback: restore the zone backup.
