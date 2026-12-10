import { LegalPage } from "@/components/sections/legal-page";
import { company } from "@/content";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Website Terms and Conditions",
  description: "The terms and conditions governing use of the Block Position website.",
  path: "/website-terms",
});

/**
 * Website terms of use. Approved 4 Dec 2026 under delegated client authority
 * (AR-070). Governing law: Federal Republic of Nigeria.
 */
export default function TermsPage() {
  const owner = company.legalName ?? "[Registered legal entity name]";
  return (
    <LegalPage
      title="Website Terms and Conditions"
      intro="The terms that govern your use of this website."
      path="/website-terms"
      updated="10 December 2026"
    >
      <h2>About these terms</h2>
      <p>
        This website is operated by {owner} (&ldquo;Block Position&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;). By using
        it, you accept these terms. If you do not accept them, please do not use the website.
      </p>

      <h2>Information on this website</h2>
      <p>
        Content on this website is provided for general information about Block Position and its services. It does not
        constitute an offer, a contract or professional advice, and you should not rely on it as such. Product
        information is indicative and must be confirmed in writing before any order. We aim to keep the content accurate
        and up to date but make no warranty that it is complete or current.
      </p>

      <h2>No online sales</h2>
      <p>
        This website does not offer products for sale to the public and does not accept orders or payments. Any supply
        of products or services is subject to a separate written agreement, applicable law, licensing where required and
        end-user verification.
      </p>

      <h2>Intellectual property</h2>
      <p>
        The content, design, logos and graphics on this website are owned by or licensed to Block Position. Third-party
        names and marks belong to their respective owners. You may view and print pages for your own reference, but you
        may not otherwise copy, reproduce or distribute them without our written permission.
      </p>

      <h2>Acceptable use</h2>
      <p>
        You must not misuse this website, attempt to gain unauthorised access to it or to any system connected to it,
        introduce malicious code, or submit content that is unlawful, misleading or harmful. Do not submit confidential
        or classified information through this website.
      </p>

      <h2>Links to other websites</h2>
      <p>Links to third-party websites are provided for convenience only. We are not responsible for their content or availability.</p>

      <h2>Availability</h2>
      <p>We may change, suspend or withdraw the website, in whole or in part, at any time and without notice.</p>

      <h2>Limitation of liability</h2>
      <p>
        To the fullest extent permitted by law, Block Position excludes all liability for any loss or damage arising from
        your use of, or reliance on, this website or its content, including indirect or consequential loss, loss of
        profit, loss of data and business interruption. Nothing in these terms excludes or limits any liability that
        cannot lawfully be excluded or limited.
      </p>

      <h2>Privacy</h2>
      <p>Our use of personal information submitted through this website is described in our privacy policy.</p>

      <h2>Changes to these terms</h2>
      <p>We may update these terms from time to time. The date at the top of this page shows when they were last revised.</p>

      <h2>Governing law</h2>
      <p>
        These terms are governed by the laws of the Federal Republic of Nigeria, and the courts of Nigeria have exclusive
        jurisdiction over any dispute arising from them or from your use of this website.
      </p>
    </LegalPage>
  );
}
