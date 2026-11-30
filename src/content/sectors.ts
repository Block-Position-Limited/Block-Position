import type { Sector } from "./types";

/**
 * Sectors. Publish only sectors confirmed by the client (set `visible: false`
 * on any that are not). Copy describes sector challenges and how proposed
 * capabilities apply. It must not imply previous engagements unless verified.
 */
export const sectors: Sector[] = [
  {
    slug: "defence-and-national-security",
    title: "Defence & National Security",
    summary: "Supporting organisations responsible for national defence and security with capability, technology and equipment.",
    context:
      "Defence and national security organisations operate in an environment of rapid technological change, contested information and constrained resources. Capability decisions carry long-term consequences and demand rigorous requirement definition, responsible sourcing and dependable support.",
    challenges: [
      "Maintaining capability advantage as technology and threats evolve",
      "Integrating new technology with established systems and doctrine",
      "Ensuring equipment is sourced responsibly and sustained in service",
      "Developing people to operate and lead with new capabilities",
    ],
    relevantCapabilities: [
      "defence-and-security-solutions",
      "intelligence-and-security-technology",
      "equipment-and-protective-systems",
      "training-and-capability-development",
    ],
    value: [
      "One accountable partner across advisory, technology and equipment",
      "Requirement-led recommendations",
      "Discretion and careful handling of sensitive information",
    ],
    visual: { art: "monolith", seed: 31 },
    status: "proposed",
    visible: true,
    approvalRef: "AR-040",
  },
  {
    slug: "government-and-public-institutions",
    title: "Government & Public Institutions",
    summary: "Helping public institutions strengthen security, resilience and institutional capability.",
    context:
      "Public institutions hold critical responsibilities, sensitive information and public trust. They must protect people, premises and data while demonstrating value for money, transparency and sound governance in every procurement.",
    challenges: [
      "Protecting staff, visitors, premises and information",
      "Building resilience to disruption and emergencies",
      "Developing in-house security capability",
      "Meeting governance and procurement obligations",
    ],
    relevantCapabilities: [
      "defence-and-security-solutions",
      "cyber-and-digital-security",
      "training-and-capability-development",
      "procurement-and-lifecycle-support",
    ],
    value: [
      "Structured assessment and clear recommendations",
      "Capacity building that remains within the institution",
      "Transparent, well-documented procurement support",
    ],
    visual: { art: "city", seed: 32 },
    status: "proposed",
    visible: true,
    approvalRef: "AR-041",
  },
  {
    slug: "critical-infrastructure",
    title: "Critical Infrastructure",
    summary: "Supporting the operators of essential services to protect assets and sustain operations.",
    context:
      "Energy, transport, water, communications and other essential services face physical and digital threats that can cascade across society. Operators must protect dispersed assets, converge physical and cyber security and maintain continuity under pressure.",
    challenges: [
      "Protecting dispersed and remote assets",
      "Converging physical and digital security",
      "Maintaining continuity of essential services",
      "Managing security across complex supply chains",
    ],
    relevantCapabilities: [
      "defence-and-security-solutions",
      "cyber-and-digital-security",
      "intelligence-and-security-technology",
      "procurement-and-lifecycle-support",
    ],
    value: [
      "Integrated view of physical and digital risk",
      "Resilience planning for continuity of service",
      "Lifecycle support for security systems and equipment",
    ],
    visual: { art: "wall", seed: 33 },
    status: "proposed",
    visible: true,
    approvalRef: "AR-042",
  },
  {
    slug: "corporate-security",
    title: "Corporate Security",
    summary: "Helping corporate security functions protect people, assets, information and reputation.",
    context:
      "Corporate security teams protect organisations operating across multiple sites and jurisdictions. They must demonstrate value to the business, respond to an expanding range of risks and coordinate physical, personnel and digital security.",
    challenges: [
      "Protecting people and assets across multiple locations",
      "Giving leadership a clear view of security risk",
      "Managing digital and information risk",
      "Equipping teams appropriately and cost-effectively",
    ],
    relevantCapabilities: [
      "defence-and-security-solutions",
      "intelligence-and-security-technology",
      "cyber-and-digital-security",
      "equipment-and-protective-systems",
    ],
    value: [
      "Security risk reporting that informs business decisions",
      "Proportionate, practical recommendations",
      "A single point of coordination across disciplines",
    ],
    visual: { art: "core", seed: 34 },
    status: "proposed",
    visible: true,
    approvalRef: "AR-043",
  },
  {
    slug: "emergency-services",
    title: "Emergency Services",
    summary: "Supporting emergency responders with preparedness training and response equipment.",
    context:
      "Emergency services must be ready to respond at any moment, often in hazardous and unpredictable conditions. Readiness depends on well-maintained equipment, realistic training and coordination across agencies.",
    challenges: [
      "Maintaining readiness of equipment and people",
      "Training for rare but high-consequence events",
      "Coordinating across agencies and jurisdictions",
      "Protecting responders in hazardous environments",
    ],
    relevantCapabilities: [
      "training-and-capability-development",
      "equipment-and-protective-systems",
      "procurement-and-lifecycle-support",
    ],
    value: [
      "Equipment and training considered together",
      "Scenario-based preparedness",
      "Readiness and maintenance planning",
    ],
    visual: { art: "steps", seed: 35 },
    status: "proposed",
    visible: true,
    approvalRef: "AR-044",
  },
  {
    slug: "international-commercial-partners",
    title: "International Commercial Partners",
    summary: "Working with international technology providers and manufacturers to reach new markets responsibly.",
    context:
      "Technology providers and manufacturers seeking to serve institutional clients in new markets need partners who understand local requirements, procurement practice and compliance obligations, and who represent their products responsibly.",
    challenges: [
      "Understanding institutional requirements in new markets",
      "Navigating procurement and compliance obligations",
      "Providing local support and lifecycle services",
      "Protecting brand and product reputation",
    ],
    relevantCapabilities: [
      "procurement-and-lifecycle-support",
      "training-and-capability-development",
      "equipment-and-protective-systems",
    ],
    value: [
      "Requirement insight and responsible representation",
      "Coordination of training and lifecycle support",
      "Rigorous due diligence and compliance discipline",
    ],
    visual: { art: "horizon", seed: 36 },
    status: "proposed",
    visible: true,
    approvalRef: "AR-045",
  },
];
