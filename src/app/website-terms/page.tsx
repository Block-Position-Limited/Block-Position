import { LegalPage } from "@/components/sections/legal-page";
import { company } from "@/content";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Website Terms",
  description: "Terms governing use of the Block Position website.",
  path: "/website-terms",
});

/** DRAFT TEMPLATE. Must be reviewed and completed by legal counsel before launch. */
export default function TermsPage() {
  const owner = company.legalName ?? "[Registered legal entity name]";
  return (
    <LegalPage
      title="Website Terms"
      intro="The terms that govern your use of this website."
      path="/website-terms"
      updated="[Date of legal approval]"
    >
      <h2>About these terms</h2>
      <p>This website is operated by {owner}. By using it, you accept these terms. If you do not accept them, please do not use the website.</p>
      <h2>Information on this website</h2>
      <p>Content on this website is provided for general information about Block Position and its services. It does not constitute an offer, a contract or professional advice. Product information is indicative and must be confirmed in writing before any order.</p>
      <h2>No online sales</h2>
      <p>This website does not offer products for sale to the public and does not accept orders or payments. Any supply of products or services is subject to separate written agreement, applicable law, licensing where required and end-user verification.</p>
      <h2>Intellectual property</h2>
      <p>The content, design, logo concepts and graphics on this website are owned by or licensed to Block Position. Third-party names and marks belong to their respective owners. You may view and print pages for your own reference but may not otherwise reproduce them without permission.</p>
      <h2>Acceptable use</h2>
      <p>You must not misuse this website, attempt to gain unauthorised access to it, or submit content that is unlawful, misleading or harmful. Do not submit confidential or classified information through this website.</p>
      <h2>Links</h2>
      <p>Links to third-party websites are provided for convenience. We are not responsible for their content.</p>
      <h2>Liability</h2>
      <p>[Limitation of liability wording to be provided by legal counsel.]</p>
      <h2>Governing law</h2>
      <p>[Governing law and jurisdiction to be confirmed by legal counsel.]</p>
    </LegalPage>
  );
}
