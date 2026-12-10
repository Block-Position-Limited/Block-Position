import { LegalPage } from "@/components/sections/legal-page";
import { company } from "@/content";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Privacy Policy",
  description: "How Block Position collects, uses and protects personal information submitted through this website.",
  path: "/privacy-policy",
});

/**
 * Privacy policy, prepared under the Nigeria Data Protection Act 2023 (NDPA).
 * Approved 4 Dec 2026 under delegated client authority (AR-070).
 *
 * Company facts (legal name, registration, address, privacy email) are read
 * from src/content/company.ts. Until they are supplied, staging shows bracketed
 * placeholders and the production build is blocked by the approval gate.
 */
export default function PrivacyPage() {
  const controller = company.legalName ?? "[Registered legal entity name]";
  const rc = company.registration
    ? `, a company registered in ${company.registration.jurisdiction} under number ${company.registration.number}`
    : ", [registration details]";
  const address = company.registeredAddress ?? "[registered office address]";
  const email = company.contact.email ?? "[privacy contact email]";

  return (
    <LegalPage
      title="Privacy Policy"
      intro="How we collect, use and protect personal information submitted through this website."
      path="/privacy-policy"
      updated="10 December 2026"
    >
      <h2>Who we are</h2>
      <p>
        This website is operated by {controller}
        {rc}, with its registered office at {address} (&ldquo;Block Position&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;).
        We are the data controller for personal information collected through this website, and we process it in
        accordance with the Nigeria Data Protection Act 2023 (&ldquo;NDPA&rdquo;) and its implementing directives.
      </p>

      <h2>Information we collect</h2>
      <p>
        When you submit an enquiry, we collect the information you provide: your name, organisation, professional role,
        business email address, telephone number (optional), country, enquiry category and message. For partnership
        enquiries we also collect your organisation type and website.
      </p>
      <p>
        Our hosting provider processes technical information, such as your IP address and browser type, to deliver the
        website securely and to protect it against abuse, for example by limiting repeated form submissions.
      </p>

      <h2>How we use your information and our lawful basis</h2>
      <ul>
        <li>To respond to your enquiry and to manage any resulting business relationship. Our lawful basis is our legitimate interest in responding to business enquiries and, where you go on to engage us, taking steps towards a contract.</li>
        <li>To protect the website and our systems against misuse. Our lawful basis is our legitimate interest in keeping the website secure.</li>
        <li>To meet our legal and regulatory obligations, where they apply.</li>
      </ul>
      <p>We do not use your information for automated decision-making, and we do not sell it.</p>

      <h2>Who we share it with</h2>
      <p>
        Your enquiry is delivered to the team that handles Block Position&rsquo;s corporate enquiries. We share personal
        information only with service providers that help us operate the website and handle enquiries, under contracts
        that require them to protect it:
      </p>
      <ul>
        <li>Vercel Inc. (website hosting and privacy-friendly, cookieless website analytics)</li>
        <li>Resend Inc. (email delivery, which transmits enquiries to our team)</li>
      </ul>
      <p>We may also disclose information where required by law or by a competent authority.</p>

      <h2>International transfers</h2>
      <p>
        Some of our service providers store or process data outside Nigeria, including in the United States. Where
        personal information is transferred outside Nigeria, we rely on the bases for cross-border transfer permitted by
        the NDPA, including appropriate contractual safeguards with those providers.
      </p>

      <h2>How long we keep it</h2>
      <p>
        We keep enquiries that do not lead to a business relationship for up to 24 months from our last contact with you,
        and then delete them. Where an enquiry leads to a business relationship, we keep the relevant records for as long
        as the relationship continues and for as long afterwards as the law requires.
      </p>

      <h2>Analytics and cookies</h2>
      <p>
        This website uses Vercel Web Analytics, which measures page visits without cookies and without identifying
        individual visitors. This website does not use advertising or tracking cookies. If we introduce any analytics or
        other tools that use cookies, we will update this policy and ask for your consent where the law requires it.
      </p>

      <h2>Security</h2>
      <p>
        We use appropriate technical and organisational measures to protect personal information, including encrypted
        connections (HTTPS) and restricted access to enquiries.
      </p>

      <h2>Your rights</h2>
      <p>Under the NDPA you have the right to:</p>
      <ul>
        <li>be informed about how your personal information is used and to access a copy of it</li>
        <li>have inaccurate information corrected</li>
        <li>have your information deleted</li>
        <li>restrict or object to how we use it</li>
        <li>receive your information in a portable format</li>
        <li>withdraw consent at any time, where we rely on consent</li>
      </ul>
      <p>
        To exercise any of these rights, contact us at {email}. We will respond within the period required by law. If you
        are not satisfied with our response, you may lodge a complaint with the Nigeria Data Protection Commission
        (ndpc.gov.ng).
      </p>

      <h2>Confidential information</h2>
      <p>
        Please do not submit confidential, classified or sensitive information through this website. We will agree an
        appropriate secure channel where further detail is needed.
      </p>

      <h2>Changes to this policy</h2>
      <p>We may update this policy from time to time. The date at the top of this page shows when it was last revised.</p>
    </LegalPage>
  );
}
