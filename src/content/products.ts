import type { Product, ProductCategory } from "./types";

/**
 * Products & Systems portfolio.
 *
 * Categories describe the proposed scope of the portfolio. Individual products
 * are added to `products` ONLY when Block Position has verified the product
 * data, holds the manufacturer's authorisation to present it, and has completed
 * a trade-compliance review. See docs/CONTENT-GUIDE.md, "Publishing a product".
 *
 * This is an enquiry-led portfolio, not a shop: there is no pricing, stock,
 * basket or checkout, by design.
 */
export const productCategories: ProductCategory[] = [
  {
    slug: "personal-protective-equipment",
    title: "Personal Protective Equipment",
    summary: "Protective equipment and clothing specified to the hazards, duties and environment of the user.",
    intro:
      "Personal protective equipment is selected by starting with the user: the hazards they face, the tasks they perform and the conditions they work in. Recommendations follow from that requirement, never the reverse.",
    applications: [
      "Protective equipment for security and response personnel",
      "Professional protective clothing for demanding environments",
      "Safety equipment for operational and industrial settings",
    ],
    procurementConsiderations: [
      "Documented hazard and duty requirement",
      "Applicable standards confirmed against manufacturer documentation",
      "Sizing, fit and user trials where appropriate",
      "Care, inspection and replacement schedule",
    ],
    relatedCapabilities: ["equipment-and-protective-systems", "procurement-and-lifecycle-support"],
    visual: { art: "monolith", seed: 21 },
    status: "approved",
    visible: true,
    approvalRef: "AR-030",
  },
  {
    slug: "rugged-computing-and-field-technology",
    title: "Rugged Computing & Field Technology",
    summary: "Durable computing and communications technology for use beyond the office.",
    intro:
      "Field teams need technology that keeps working in heat, cold, dust, moisture and motion. This category covers rugged devices and supporting technology selected for reliability in the environments where they will be used.",
    applications: [
      "Rugged laptops, tablets and handheld devices",
      "Field data capture and reporting",
      "Mobile command and coordination support",
    ],
    procurementConsiderations: [
      "Environmental and durability requirements",
      "Compatibility with existing systems and security policies",
      "Device management and information security",
      "Support, repair and replacement arrangements",
    ],
    relatedCapabilities: ["intelligence-and-security-technology", "cyber-and-digital-security"],
    visual: { art: "lattice", seed: 22 },
    status: "approved",
    visible: true,
    approvalRef: "AR-031",
  },
  {
    slug: "infrastructure-security-systems",
    title: "Infrastructure Security Systems",
    summary: "Systems that help protect facilities, perimeters and critical assets.",
    intro:
      "Protecting infrastructure means layering physical, electronic and procedural measures in proportion to the risk. Systems in this category are considered as part of a site-specific security design, not as standalone purchases.",
    applications: [
      "Perimeter and access control",
      "Site monitoring and detection",
      "Protection of critical assets and facilities",
    ],
    procurementConsiderations: [
      "Site survey and risk assessment",
      "Integration with existing security operations",
      "Installation, commissioning and acceptance",
      "Maintenance and service-level arrangements",
    ],
    relatedCapabilities: ["defence-and-security-solutions", "intelligence-and-security-technology"],
    visual: { art: "wall", seed: 23 },
    status: "approved",
    visible: true,
    approvalRef: "AR-032",
  },
  {
    slug: "field-infrastructure-and-support-equipment",
    title: "Field Infrastructure & Support Equipment",
    summary: "Equipment that establishes and sustains operations away from permanent facilities.",
    intro:
      "Temporary and remote operations depend on reliable shelter, power and support equipment. This category addresses the infrastructure teams need to establish a working presence and sustain it.",
    applications: [
      "Deployable shelters and working spaces",
      "Field power and lighting",
      "Support equipment for temporary operations",
    ],
    procurementConsiderations: [
      "Deployment, transport and set-up requirements",
      "Climate and terrain considerations",
      "Interoperability with other field equipment",
      "Spares, servicing and storage",
    ],
    relatedCapabilities: ["equipment-and-protective-systems", "procurement-and-lifecycle-support"],
    visual: { art: "horizon", seed: 24 },
    status: "approved",
    visible: true,
    approvalRef: "AR-033",
  },
  {
    slug: "emergency-response-equipment",
    title: "Emergency Response Equipment",
    summary: "Equipment that helps teams prepare for, respond to and recover from emergencies.",
    intro:
      "Emergency response relies on equipment that is ready when needed and familiar to the people using it. This category is considered alongside preparedness training, so equipment and skills develop together.",
    applications: [
      "Emergency and first-response equipment",
      "Preparedness and readiness stocks",
      "Equipment to support training and exercises",
    ],
    procurementConsiderations: [
      "Readiness and inspection regimes",
      "Shelf life and rotation of consumables",
      "Training for users and maintainers",
      "Storage and rapid deployment",
    ],
    relatedCapabilities: ["training-and-capability-development", "equipment-and-protective-systems"],
    visual: { art: "steps", seed: 25 },
    status: "approved",
    visible: true,
    approvalRef: "AR-034",
  },
  {
    slug: "operational-logistics-equipment",
    title: "Operational Logistics Equipment",
    summary: "Storage, transport and handling equipment that keeps capability where it is needed.",
    intro:
      "Capability has to be moved, stored and protected. This category covers the containers, storage systems and handling equipment that keep operational assets secure, organised and ready.",
    applications: [
      "Protective cases and transport containers",
      "Secure storage systems",
      "Handling and movement equipment",
    ],
    procurementConsiderations: [
      "Protection requirements for the stored assets",
      "Transport modes and regulations",
      "Inventory and asset tracking",
      "Durability and lifecycle costs",
    ],
    relatedCapabilities: ["procurement-and-lifecycle-support", "equipment-and-protective-systems"],
    visual: { art: "array", seed: 26 },
    status: "approved",
    visible: true,
    approvalRef: "AR-035",
  },
];

/**
 * Individual product pages.
 *
 * The single entry below is a TEMPLATE EXAMPLE only. It is unpublished, so it
 * appears on staging (to demonstrate the product page layout) and never in
 * production. Replace or delete it when the first approved product is added.
 */
export const products: Product[] = [
  {
    slug: "product-page-template",
    categorySlug: "personal-protective-equipment",
    name: "Product Page Template",
    published: false,
    overview:
      "This is a template product page that demonstrates the layout for an approved product. Every field on a live product page must be supplied and verified by Block Position, with the manufacturer's authorisation on file and a trade-compliance review completed.",
    applications: [
      "Intended professional application one (verified with manufacturer)",
      "Intended professional application two (verified with manufacturer)",
    ],
    specifications: [
      { label: "Specification label", value: "Verified value", source: "Manufacturer datasheet, revision and date" },
      { label: "Specification label", value: "Verified value", source: "Manufacturer datasheet, revision and date" },
    ],
    manufacturer: { name: "Manufacturer name (authorisation on file)" },
    certifications: [],
    documents: [],
    photos: [],
    compliance: {
      tradeComplianceReviewed: false,
      manufacturerAuthorisationOnFile: false,
      dataVerified: false,
    },
  },
];
