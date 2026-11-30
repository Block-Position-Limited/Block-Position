import { LegalPage } from "@/components/sections/legal-page";
import { company } from "@/content";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Privacy Policy",
  description: "How Block Position collects, uses and protects personal information submitted through this website.",
  path: "/privacy-policy",
});

/**
 * DRAFT TEMPLATE. Must be reviewed and completed by legal counsel before launch.
 * Bracketed items require client input. Do not publish with brackets remaining.
 */
export default function PrivacyPage() {
  const controller = company.legalName ?? "[Registered legal entity name]";
  const email = company.contact.email ?? "[privacy contact email]";
  return (
    <LegalPage
      title="Privacy Policy"
      intro="How we collect, use and protect personal information submitted through this website."
      path="/privacy-policy"
      updated="[Date of legal approval]"
    >
      <h2>Who we are</h2>
      <p>This website is operated by {controller} (&ldquo;Block Position&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;). We are the controller of personal information collected through this website. [Registered address and registration number.]</p>
      <h2>Information we collect</h2>
      <p>When you submit an enquiry, we collect the information you provide: your name, organisation, professional role, business email address, telephone number (optional), country, enquiry category and message. For partnership enquiries we also collect your organisation type and website.</p>
      <p>Our servers and hosting provider process technical information such as IP address and browser type to deliver the website securely and to protect it against abuse (for example, rate limiting of the enquiry form).</p>
      <h2>How we use your information</h2>
      <ul>
        <li>To respond to your enquiry and manage any resulting business relationship</li>
        <li>To protect the website and our systems against misuse</li>
        <li>To meet our legal and regulatory obligations</li>
      </ul>
      <h2>Lawful basis</h2>
      <p>[Legal counsel to confirm the lawful basis, for example legitimate interests in responding to business enquiries, and any jurisdiction-specific requirements.]</p>
      <h2>Sharing</h2>
      <p>We share personal information only with service providers who help us operate the website and handle enquiries (such as our hosting and email delivery providers), under appropriate contractual safeguards, or where required by law. [List providers and any international transfer safeguards.]</p>
      <h2>Retention</h2>
      <p>[Retention period for enquiries that do not lead to a business relationship.]</p>
      <h2>Analytics and cookies</h2>
      <p>[If enabled: this website uses privacy-friendly, cookieless analytics that do not identify individual visitors.] This website does not use advertising or tracking cookies.</p>
      <h2>Your rights</h2>
      <p>Depending on your location, you may have rights to access, correct, delete or restrict the use of your personal information, and to object to its processing. To exercise these rights, contact {email}. [Supervisory authority details.]</p>
      <h2>Confidential information</h2>
      <p>Please do not submit confidential, classified or sensitive information through this website. We will agree an appropriate secure channel where further detail is needed.</p>
      <h2>Changes</h2>
      <p>We may update this policy from time to time. The date at the top of this page shows when it was last revised.</p>
    </LegalPage>
  );
}
