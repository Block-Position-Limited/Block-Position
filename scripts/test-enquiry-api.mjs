/**
 * Enquiry API tests. Run against a running server:
 *
 *   ENQUIRY_DELIVERY=log npm start          # terminal 1 (or point at staging)
 *   BASE_URL=http://localhost:3000 npm run test:forms
 *
 * Against a Vercel deployment, BotID must reject this script, so otherwise valid
 * enquiries are expected to return 403 and no email is sent. Test a real
 * submission there through the form in a browser.
 *
 * Note: the rate-limit test intentionally exhausts the limit for your IP for
 * ten minutes on the target instance.
 */
const BASE = (process.env.BASE_URL ?? "http://localhost:3000").replace(/\/$/, "");
const origin = BASE;
const isLocal = ["localhost", "127.0.0.1"].includes(new URL(BASE).hostname);
const accepted = isLocal ? 200 : 403;

const valid = () => ({
  form: "contact",
  fullName: "Test Person",
  organisation: "Test Organisation",
  role: "Head of Security",
  email: "test.person@example.org",
  phone: "+44 20 7946 0000",
  country: "GB",
  category: "institutional",
  message: "This is an automated test enquiry used for quality assurance.",
  consent: true,
  company_url: "",
  elapsedMs: 10_000,
  turnstileToken: "",
});

const post = (body, headers = {}) =>
  fetch(`${BASE}/api/enquiry`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Origin: origin, ...headers },
    body: typeof body === "string" ? body : JSON.stringify(body),
  });

const cases = [
  [isLocal ? "valid contact enquiry is accepted" : "scripted contact enquiry is blocked by BotID", () => post(valid()), accepted],
  [isLocal ? "valid partnership enquiry is accepted" : "scripted partnership enquiry is blocked by BotID", () => post({ ...valid(), form: "partnership", category: "partnership", partnerType: "Technology provider", website: "https://example.org" }), accepted],
  ["missing required fields are rejected with field errors", () => post({ ...valid(), fullName: "", email: "not-an-email" }), 422],
  ["partnership without organisation type is rejected", () => post({ ...valid(), form: "partnership", category: "partnership" }), 422],
  ["consent is required", () => post({ ...valid(), consent: false }), 422],
  ["honeypot submissions are rejected", () => post({ ...valid(), company_url: "http://spam.example" }), 400],
  ["too-fast submissions are rejected", () => post({ ...valid(), elapsedMs: 500 }), 400],
  ["cross-origin submissions are rejected", () => post(valid(), { Origin: "https://evil.example" }), 403],
  ["non-JSON content type is rejected", () => fetch(`${BASE}/api/enquiry`, { method: "POST", headers: { Origin: origin, "Content-Type": "text/plain" }, body: "x" }), 415],
  ["oversized body is rejected", () => post({ ...valid(), message: "x".repeat(20_000) }), 413],
  ["malformed JSON is rejected", () => post("{not json"), 400],
  ["GET is not allowed", () => fetch(`${BASE}/api/enquiry`), 405],
];

let failed = 0;
for (const [name, run, expected] of cases) {
  const res = await run();
  const ok = res.status === expected;
  if (!ok) failed++;
  const body = await res.text();
  console.log(`${ok ? "PASS" : "FAIL"}  ${name}  (expected ${expected}, got ${res.status})${ok ? "" : `  ${body.slice(0, 160)}`}`);
}

// Rate limit. Local: 5 accepted per 10 minutes. Deployed: 20 attempts per 10 minutes,
// counted per server instance, so a busy deployment may need more than one run.
let limited = false;
for (let i = 0; i < 25; i++) {
  const res = await post(valid());
  if (res.status === 429) { limited = true; break; }
}
console.log(`${limited ? "PASS" : "FAIL"}  rate limit returns 429 after repeated submissions`);
if (!limited) failed++;

console.log(failed ? `\n${failed} test(s) failed` : "\nAll enquiry API tests passed");
process.exit(failed ? 1 : 0);
