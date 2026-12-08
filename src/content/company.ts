/**
 * Company information.
 *
 * IMPORTANT: Fields set to `null` are deliberately empty. They must be supplied
 * and verified by Block Position before they are published. Components render
 * nothing for `null` values, so no placeholder is ever shown on the live site.
 */
import type { ReviewStatus } from "./types";

export const company = {
  name: "Block Position",
  /** Registered legal entity name, e.g. "Block Position Limited". TBC by client. */
  legalName: "Block Position Limited" as string | null,
  /** Company registration number and jurisdiction. TBC by client. */
  registration: { number: "RC 8546088", jurisdiction: "Nigeria" } as { number: string; jurisdiction: string } | null,
  /** Registered office address. TBC by client. */
  registeredAddress: "598 Sunrise Estate, Asokoro, Abuja, Nigeria" as string | null,

  domain: "www.blockposition.com",
  proposition: "Defence, Security & Strategic Technology Solutions",
  tagline: "Strategic Capability. Operational Confidence.",
  heroHeadline: ["Strengthening Security.", "Advancing Capability."],
  heroSupporting:
    "Integrated defence, security and technology solutions for an increasingly complex world.",

  /** Approval status for all corporate statements on this page (ref AR-001 to AR-006). */
  status: "approved" as ReviewStatus,

  introduction: {
    heading: "One partner across advice, technology and equipment.",
    body: [
      "Block Position is a defence, security and strategic technology company. It is established to help institutions and organisations strengthen the capabilities they depend on: the judgement of their people, the technology that informs their decisions and the equipment that protects their operations.",
      "Security outcomes rarely come from one discipline alone. Our proposition brings professional advisory expertise, security technology and physical equipment solutions together under one accountable relationship, so that requirements are understood once and delivered coherently.",
    ],
    pillars: [
      { title: "Professional expertise", text: "Advisory, assessment and training that build institutional judgement." },
      { title: "Security technology", text: "Information, analytics and digital resilience that support better decisions." },
      { title: "Equipment solutions", text: "Responsibly sourced protective and field equipment, supported through its lifecycle." },
    ],
  },

  purpose:
    "To help institutions and organisations build the capability and confidence they need to protect people, assets and operations.",
  mission:
    "To deliver integrated defence, security and technology solutions that are responsibly sourced, professionally delivered and matched precisely to each client's operational requirements.",
  vision:
    "To be a trusted international partner for strategic capability: recognised for precision, integrity and the long-term performance of everything we deliver.",

  strategicPriorities: [
    { title: "Requirement-led delivery", text: "Begin every engagement with a disciplined understanding of the client's operating context, constraints and objectives." },
    { title: "Integrated capability", text: "Connect advisory, technology, training and equipment so that each strengthens the others." },
    { title: "Responsible sourcing", text: "Work only with suppliers and partners that meet rigorous standards of quality, legality and conduct." },
    { title: "Lifecycle commitment", text: "Support capability beyond delivery, through maintenance coordination, training and continuous improvement." },
    { title: "International collaboration", text: "Build relationships with technology providers and manufacturers that extend what we can offer our clients." },
  ],

  values: [
    { title: "Integrity", text: "We act lawfully, transparently and in accordance with the trust placed in us." },
    { title: "Precision", text: "We take care with detail, because detail determines performance." },
    { title: "Discretion", text: "We treat client information with the confidentiality it requires." },
    { title: "Accountability", text: "We take ownership of commitments and their outcomes." },
    { title: "Resilience", text: "We design for the conditions our clients actually operate in." },
  ],

  /** Leadership profiles: publish only with written consent from each individual. */
  leadership: [] as { name: string; role: string; bio: string; photo?: string }[],

  contact: {
    /** Approved general enquiries address, e.g. "enquiries@blockposition.com". TBC. */
    email: "blockpositionlimited@gmail.com" as string | null,
    /** Approved telephone number in international format. TBC. */
    phone: null as string | null,
    /** Approved office address(es) for publication. TBC. */
    offices: [{ label: "Office", address: "598 Sunrise Estate, Asokoro, Abuja, Nigeria" }] as { label: string; address: string }[],
    responseCommitment:
      "We aim to acknowledge business enquiries within two working days.",
  },

  /** Approved social profiles only. Empty arrays render nothing. */
  social: [] as { label: "LinkedIn" | "X"; href: string }[],
} as const;

export type Company = typeof company;
