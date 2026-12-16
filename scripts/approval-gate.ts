/**
 * Approval gate: runs before every build (npm "prebuild").
 *
 * Lists all visible content still marked "proposed" and all unpublished drafts.
 * When NEXT_PUBLIC_SITE_ENV=production, the build FAILS if any visible content
 * is still "proposed", so unverified business claims cannot be published by
 * accident. Override deliberately with APPROVAL_GATE=warn (not recommended).
 *
 *   npm run approvals        # print the live register
 */
import { allContent } from "../src/content";
import { company } from "../src/content/company";
import { approach, brandIdentity, legalPages, partnershipsContent } from "../src/content/site";

type Row = { ref: string; type: string; item: string };
const pending: Row[] = [];

if (company.status === "proposed") {
  pending.push({ ref: "AR-001–006", type: "Company", item: "Corporate statements (introduction, purpose, mission, vision, priorities, values)" });
}
if (approach.status === "proposed") {
  pending.push({ ref: approach.approvalRef, type: "Methodology", item: "Our Approach (5 steps)" });
}
if (partnershipsContent.status === "proposed") {
  pending.push({ ref: "AR-050–051", type: "Partnerships", item: "Partnership section, models, criteria and form wording" });
}
if (legalPages.status === "proposed") {
  pending.push({ ref: legalPages.approvalRef, type: "Legal", item: "Privacy policy and website terms (legal review)" });
}
if (brandIdentity.status === "proposed") {
  pending.push({ ref: brandIdentity.approvalRef, type: "Brand", item: "Logo concepts, colour and typography system" });
}
const groups = [
  ["Capability", allContent.capabilities],
  ["Sector", allContent.sectors],
  ["Product category", allContent.productCategories],
  ["Responsibility principle", allContent.principles],
] as const;
for (const [type, items] of groups) {
  for (const i of items) {
    if (i.visible && i.status === "proposed") {
      pending.push({ ref: i.approvalRef, type, item: i.title });
    }
  }
}

const drafts = [
  ...allContent.products.filter((p) => !p.published).map((p) => `Product: ${p.name}`),
  ...allContent.articles.filter((a) => !a.published).map((a) => `Article: ${a.title}`),
];

// Published products must pass all three publication checks.
const blockedProducts = allContent.products
  .filter((p) => p.published && !(p.compliance.dataVerified && p.compliance.manufacturerAuthorisationOnFile && p.compliance.tradeComplianceReviewed))
  .map((p) => p.name);
// Published articles may not reference unapproved content beyond the editorial itself; flagged for reviewer.

const missingFacts = [
  !company.legalName && "Registered legal entity name",
  !company.registration && "Company registration number",
  !company.contact.email && "Approved enquiries email",
  !company.contact.phone && "Approved telephone number",
  company.contact.offices.length === 0 && "Approved office address",
].filter(Boolean) as string[];

const vercelEnv = process.env.NEXT_PUBLIC_VERCEL_ENV ?? process.env.VERCEL_ENV;
const env =
  process.env.NEXT_PUBLIC_SITE_ENV ||
  (vercelEnv === "production" ? "production" : vercelEnv === "preview" ? "staging" : "development");
const line = "─".repeat(72);
console.log(`\n${line}\nBlock Position approval gate  (NEXT_PUBLIC_SITE_ENV=${env})\n${line}`);
console.log(`Visible content awaiting approval: ${pending.length}`);
for (const r of pending) console.log(`  ${r.ref.padEnd(10)} ${r.type.padEnd(26)} ${r.item}`);
console.log(`\nUnpublished drafts (hidden in production): ${drafts.length}`);
for (const d of drafts) console.log(`  ${d}`);
console.log(`\nCompany facts not yet supplied (hidden until provided): ${missingFacts.length}`);
for (const m of missingFacts) console.log(`  ${m}`);
console.log(line);

// The privacy policy and terms name the controller: these facts are required to go live.
const requiredForLegal = [
  !company.legalName && "Registered legal entity name",
  !company.registration && "Company registration number and jurisdiction",
  !company.registeredAddress && "Registered office address",
  !company.contact.email && "Privacy contact email (company.contact.email)",
].filter(Boolean) as string[];
if (env === "production" && requiredForLegal.length) {
  console.error(
    `BUILD STOPPED: the privacy policy and website terms need these company facts before launch: ${requiredForLegal.join("; ")}.\n` +
      "Add them in src/content/company.ts.\n",
  );
  process.exit(1);
}

if (blockedProducts.length) {
  console.error(`\nPublished products failing publication checks: ${blockedProducts.join(", ")}`);
  if (env === "production") {
    console.error("BUILD STOPPED: a published product lacks verified data, manufacturer authorisation or trade-compliance review.\n");
    process.exit(1);
  }
}

if (env === "production" && pending.length > 0) {
  if (process.env.APPROVAL_GATE === "warn") {
    console.warn("WARNING: APPROVAL_GATE=warn set. Building production with unapproved content.\n");
  } else {
    console.error(
      "BUILD STOPPED: production builds cannot include content marked \"proposed\".\n" +
        "Mark approved items `status: \"approved\"` (or hide them with `visible: false`) in src/content.\n",
    );
    process.exit(1);
  }
}
