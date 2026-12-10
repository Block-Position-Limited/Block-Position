/**
 * Smaller structured content: navigation, approach, partnership models and
 * enquiry configuration.
 */

export const primaryNav = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about-us" },
  { label: "Capabilities", href: "/capabilities", mega: "capabilities" as const },
  { label: "Products & Systems", href: "/products-and-systems", mega: "products" as const },
  { label: "Sectors", href: "/sectors" },
  { label: "Partnerships", href: "/partnerships" },
  { label: "Insights", href: "/insights" },
  { label: "Contact", href: "/contact" },
];

export const primaryCta = { label: "Discuss Your Requirements", href: "/contact" };

export const legalNav = [
  { label: "Corporate Responsibility", href: "/corporate-responsibility" },
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms and Conditions", href: "/website-terms" },
];

/** Proposed delivery methodology (approval ref AR-020). */
export const approach = {
  status: "approved" as "proposed" | "approved",
  approvalRef: "AR-020",
  steps: [
    { number: "01", title: "Understand requirements", text: "We begin by understanding the operating context, objectives, constraints and stakeholders behind each requirement." },
    { number: "02", title: "Assess risks and capability needs", text: "We assess the risks involved and the capability gaps to be closed, so that solutions address real needs." },
    { number: "03", title: "Design appropriate solutions", text: "We design proportionate solutions that combine expertise, technology and equipment as the requirement demands." },
    { number: "04", title: "Coordinate implementation and delivery", text: "We coordinate suppliers, specialists and timelines to deliver to an agreed plan, with clear accountability." },
    { number: "05", title: "Support long-term performance", text: "We support capability in service through training, maintenance coordination and continuous improvement." },
  ],
};

/** Partnership section, models, criteria, process and form wording (approval refs AR-050, AR-051). */
export const partnershipsContent = {
  status: "approved" as "proposed" | "approved",
  approvalRefs: ["AR-050", "AR-051"],
};

/** Partnership models (approval ref AR-050). These describe possible models, not existing relationships. */
export const partnershipModels = [
  { title: "Technology collaboration", text: "For technology providers whose solutions could strengthen security and decision-making for institutional clients.", audience: "Technology providers" },
  { title: "Manufacturer representation", text: "For equipment manufacturers seeking responsible representation, requirement insight and lifecycle support in new markets.", audience: "Equipment manufacturers" },
  { title: "Professional services alliances", text: "For specialist consultancies and training providers whose expertise complements an integrated client offer.", audience: "Professional services" },
  { title: "Institutional collaboration", text: "For research, academic and institutional bodies working on capability development and responsible innovation.", audience: "Institutional collaborators" },
];

export const partnershipCriteria = [
  "Demonstrable quality and reliability of products or services",
  "Transparent ownership and lawful business conduct",
  "Commitment to trade compliance and responsible end use",
  "Willingness to support training and lifecycle services",
  "Alignment with Block Position's ethical principles",
];

export const enquiryCategories = [
  { value: "general", label: "General corporate enquiry" },
  { value: "institutional", label: "Institutional requirement" },
  { value: "product", label: "Product information" },
  { value: "partnership", label: "Partnership" },
  { value: "services", label: "Professional services" },
] as const;

export type EnquiryCategory = (typeof enquiryCategories)[number]["value"];

export const partnerTypes = [
  "Technology provider",
  "Equipment manufacturer",
  "Professional services organisation",
  "Institutional collaborator",
  "Other",
] as const;

/** Legal templates (privacy policy, website terms). Approval ref AR-070. */
export const legalPages = { status: "approved" as "proposed" | "approved", approvalRef: "AR-070" };
/** Brand identity concepts (logo, palette, typography). Approval ref AR-080. */
export const brandIdentity = { status: "approved" as "proposed" | "approved", approvalRef: "AR-080" };
