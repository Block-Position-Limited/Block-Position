import type { Capability } from "./types";

/**
 * The six proposed capability pillars.
 * To rename: edit `title`/`navTitle`. To hide: set `visible: false`.
 * To add: append an object with a unique `slug`; routes, navigation, sitemap
 * and footer update automatically.
 */
export const capabilities: Capability[] = [
  {
    slug: "defence-and-security-solutions",
    number: "01",
    title: "Defence & Security Solutions",
    navTitle: "Defence & Security Solutions",
    summary:
      "Strategic advisory and assessment that help institutions understand their security position and strengthen it with purpose.",
    intro:
      "Institutions facing evolving threats need a clear, objective view of where they stand and what capability they need next. This practice provides structured advisory support, from independent assessment through governance design to long-term capability planning.",
    areas: [
      { title: "Strategic advisory", description: "Independent counsel to leadership on security strategy, priorities and investment decisions." },
      { title: "Institutional security assessments", description: "Structured reviews of physical, personnel, procedural and information security posture." },
      { title: "Security governance", description: "Frameworks, roles and oversight arrangements that make security accountable and sustainable." },
      { title: "Organisational resilience", description: "Planning that helps organisations anticipate disruption, continue operating and recover." },
      { title: "Capability development", description: "Roadmaps that translate strategic intent into people, process and technology investment." },
      { title: "Risk management", description: "Methods to identify, prioritise and treat security risk in proportion to its impact." },
    ],
    outcomes: [
      "A documented, evidence-based view of current security posture",
      "Prioritised recommendations aligned to institutional objectives",
      "Governance arrangements with clear ownership and oversight",
    ],
    relatedSectors: ["defence-and-national-security", "government-and-public-institutions", "critical-infrastructure"],
    relatedProductCategories: ["infrastructure-security-systems"],
    visual: { art: "monolith", seed: 3 },
    status: "approved",
    visible: true,
    approvalRef: "AR-010",
  },
  {
    slug: "equipment-and-protective-systems",
    number: "02",
    title: "Equipment & Protective Systems",
    navTitle: "Equipment & Protective Systems",
    summary:
      "Responsibly sourced protective and field equipment, specified against operational need and supported throughout its service life.",
    intro:
      "The right equipment protects people and sustains operations. This practice focuses on understanding the operational requirement first, then identifying suitable, compliant equipment from appropriate manufacturers and supporting it in service.",
    areas: [
      { title: "Personal protective equipment", description: "Protective equipment specified to the hazards and duties of the user." },
      { title: "Professional protective clothing", description: "Workwear and protective garments for demanding professional environments." },
      { title: "Safety equipment", description: "Equipment that supports safe working practices across operational settings." },
      { title: "Field support equipment", description: "Equipment that sustains teams operating away from fixed infrastructure." },
      { title: "Protective storage and transport", description: "Cases, containers and systems that protect sensitive equipment in transit and storage." },
    ],
    outcomes: [
      "Equipment matched to a documented operational requirement",
      "Supplier and product information verified before recommendation",
      "A clear plan for maintenance, replacement and support",
    ],
    relatedSectors: ["defence-and-national-security", "emergency-services", "corporate-security"],
    relatedProductCategories: ["personal-protective-equipment", "field-infrastructure-and-support-equipment", "operational-logistics-equipment"],
    visual: { art: "stack", seed: 7 },
    status: "approved",
    visible: true,
    approvalRef: "AR-011",
  },
  {
    slug: "intelligence-and-security-technology",
    number: "03",
    title: "Intelligence & Security Technology",
    navTitle: "Intelligence & Security Technology",
    summary:
      "Information management and decision-support technology that turn dispersed data into timely, usable insight.",
    intro:
      "Security decisions are only as good as the information behind them. This practice helps organisations structure, analyse and report the information they hold, and integrate the technology that supports sound, timely decisions.",
    areas: [
      { title: "Information management", description: "Approaches to collect, structure and govern operational and security information." },
      { title: "Decision-support technology", description: "Tools that present relevant information to decision-makers when it is needed." },
      { title: "Security risk analytics", description: "Analysis that identifies patterns, trends and emerging risks in security data." },
      { title: "Situational reporting", description: "Reporting frameworks that give leadership a consistent, current operating picture." },
      { title: "Technology integration", description: "Connecting new and existing systems so that information flows where it is needed." },
    ],
    outcomes: [
      "Clearer, more consistent reporting to leadership",
      "Information structured for analysis and retrieval",
      "Technology choices aligned to operational workflows",
    ],
    relatedSectors: ["defence-and-national-security", "government-and-public-institutions", "corporate-security"],
    relatedProductCategories: ["rugged-computing-and-field-technology"],
    visual: { art: "core", seed: 11 },
    status: "approved",
    visible: true,
    approvalRef: "AR-012",
  },
  {
    slug: "cyber-and-digital-security",
    number: "04",
    title: "Cyber & Digital Security",
    navTitle: "Cyber & Digital Security",
    summary:
      "Advisory and resilience support that protects digital operations, information and infrastructure.",
    intro:
      "Digital systems now underpin almost every security function. This practice helps organisations understand their digital risk, protect their information and build infrastructure that can withstand and recover from disruption.",
    areas: [
      { title: "Cybersecurity advisory", description: "Guidance on cyber strategy, controls and investment priorities." },
      { title: "Cyber resilience", description: "Preparation to detect, respond to and recover from cyber incidents." },
      { title: "Information assurance", description: "Measures that protect the confidentiality, integrity and availability of information." },
      { title: "Digital risk management", description: "Identification and treatment of risk across digital services and supply chains." },
      { title: "Secure digital infrastructure", description: "Design principles for infrastructure that is secure by default." },
    ],
    outcomes: [
      "A prioritised understanding of digital risk exposure",
      "Practical controls proportionate to the threat",
      "Tested plans for incident response and recovery",
    ],
    relatedSectors: ["critical-infrastructure", "government-and-public-institutions", "corporate-security"],
    relatedProductCategories: ["rugged-computing-and-field-technology"],
    visual: { art: "lattice", seed: 5 },
    status: "approved",
    visible: true,
    approvalRef: "AR-013",
  },
  {
    slug: "training-and-capability-development",
    number: "05",
    title: "Training & Capability Development",
    navTitle: "Training & Capability Development",
    summary:
      "Professional training and capacity building that develop people, leaders and institutions.",
    intro:
      "Capability is ultimately carried by people. This practice designs and coordinates learning that develops individual skills, strengthens leadership and builds lasting institutional capacity.",
    areas: [
      { title: "Professional training", description: "Structured programmes that develop specialist professional skills." },
      { title: "Leadership development", description: "Development for leaders responsible for security and operational outcomes." },
      { title: "Simulation-based learning", description: "Scenario and simulation exercises that build judgement under realistic conditions." },
      { title: "Institutional capacity building", description: "Programmes that strengthen an organisation's ability to sustain its own capability." },
      { title: "Specialist technology education", description: "Training that helps teams adopt and use security technology effectively." },
      { title: "Emergency preparedness training", description: "Exercises and instruction that prepare teams to respond to emergencies." },
    ],
    outcomes: [
      "Learning objectives mapped to operational roles",
      "Practical, scenario-based development",
      "Capacity that remains within the institution",
    ],
    relatedSectors: ["government-and-public-institutions", "emergency-services", "defence-and-national-security"],
    relatedProductCategories: ["emergency-response-equipment"],
    visual: { art: "steps", seed: 2 },
    status: "approved",
    visible: true,
    approvalRef: "AR-014",
  },
  {
    slug: "procurement-and-lifecycle-support",
    number: "06",
    title: "Procurement & Lifecycle Support",
    navTitle: "Procurement & Lifecycle Support",
    summary:
      "Responsible sourcing, supplier coordination and lifecycle management for equipment and technology.",
    intro:
      "Capability must be acquired responsibly and sustained over time. This practice supports clients from technical requirement definition through supplier coordination to maintenance and end-of-life planning.",
    areas: [
      { title: "Responsible equipment sourcing", description: "Sourcing with due diligence on suppliers, provenance and compliance." },
      { title: "Technical requirements assessment", description: "Translation of operational need into clear, testable technical requirements." },
      { title: "Supplier coordination", description: "Management of supplier relationships, timelines and deliverables." },
      { title: "Asset lifecycle management", description: "Planning for the full service life of equipment and systems." },
      { title: "Maintenance coordination", description: "Scheduling and coordination of servicing, inspection and repair." },
      { title: "Technical support", description: "Ongoing support that keeps equipment and systems performing." },
    ],
    outcomes: [
      "Requirements that are clear before procurement begins",
      "Documented supplier due diligence",
      "Visibility of asset condition and replacement needs",
    ],
    relatedSectors: ["government-and-public-institutions", "critical-infrastructure", "international-commercial-partners"],
    relatedProductCategories: ["operational-logistics-equipment", "field-infrastructure-and-support-equipment"],
    visual: { art: "array", seed: 9 },
    status: "approved",
    visible: true,
    approvalRef: "AR-015",
  },
];
