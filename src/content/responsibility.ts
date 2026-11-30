import type { Principle } from "./types";

/**
 * Corporate responsibility principles.
 *
 * ALL STATEMENTS ARE PROPOSED AND REQUIRE CLIENT AND LEGAL APPROVAL.
 * They describe intended principles and commitments. They must not be edited to
 * claim certification or compliance with a named standard unless that has been
 * independently verified and evidence is held on file.
 */
export const principles: Principle[] = [
  {
    slug: "ethical-business-conduct",
    title: "Ethical business conduct",
    statement: "We conduct business honestly, lawfully and with respect for the trust our clients and partners place in us.",
    commitments: ["A written code of conduct for all personnel and representatives", "Clear routes to raise concerns without fear of retaliation", "Accurate representation of our capabilities and products"],
    status: "proposed", visible: true, approvalRef: "AR-060",
  },
  {
    slug: "responsible-procurement",
    title: "Responsible procurement",
    statement: "We source equipment and services responsibly, with attention to quality, provenance and supplier conduct.",
    commitments: ["Documented supplier due diligence before engagement", "Verification of product information against source documents", "Preference for suppliers with transparent ownership and practices"],
    status: "proposed", visible: true, approvalRef: "AR-061",
  },
  {
    slug: "anti-bribery-and-corruption",
    title: "Anti-bribery and corruption",
    statement: "We do not offer, pay, solicit or accept bribes or improper advantages in any form.",
    commitments: ["Zero tolerance of bribery and facilitation payments", "Controls on gifts, hospitality and third-party intermediaries", "Due diligence on agents, representatives and partners"],
    status: "proposed", visible: true, approvalRef: "AR-062",
  },
  {
    slug: "information-protection",
    title: "Information protection",
    statement: "We protect the information entrusted to us and handle personal data lawfully.",
    commitments: ["Need-to-know access to client information", "Secure handling and storage of sensitive material", "Data protection practices aligned with applicable law"],
    status: "proposed", visible: true, approvalRef: "AR-063",
  },
  {
    slug: "regulatory-compliance",
    title: "Regulatory compliance",
    statement: "We comply with the laws and regulations that apply to our activities, including trade and export controls.",
    commitments: ["Screening of transactions against applicable trade controls and sanctions", "Licensing obtained where required before any transfer", "Records maintained to support regulatory obligations"],
    status: "proposed", visible: true, approvalRef: "AR-064",
  },
  {
    slug: "human-rights",
    title: "Human rights",
    statement: "We respect human rights and consider the potential impact of our activities on people.",
    commitments: ["Consideration of end use and end user in relevant transactions", "Rejection of forced, compulsory and child labour in our supply chain", "Fair treatment of everyone who works with us"],
    status: "proposed", visible: true, approvalRef: "AR-065",
  },
  {
    slug: "responsible-use-of-technology",
    title: "Responsible use of technology",
    statement: "We promote the lawful, proportionate and accountable use of security technology.",
    commitments: ["Attention to privacy and proportionality in technology recommendations", "Human oversight of technology that informs consequential decisions", "Transparency with clients about technology capabilities and limits"],
    status: "proposed", visible: true, approvalRef: "AR-066",
  },
  {
    slug: "environmental-responsibility",
    title: "Environmental responsibility",
    statement: "We seek to reduce the environmental impact of our operations and the products we supply.",
    commitments: ["Consideration of durability and repairability when sourcing", "Lifecycle planning that extends the service life of equipment", "Responsible end-of-life disposal and recycling"],
    status: "proposed", visible: true, approvalRef: "AR-067",
  },
  {
    slug: "supplier-due-diligence",
    title: "Supplier due diligence",
    statement: "We expect our suppliers and partners to meet the same standards we hold ourselves to.",
    commitments: ["Risk-based due diligence before onboarding suppliers", "Contractual commitments to ethical and legal conduct", "Periodic review of supplier relationships"],
    status: "proposed", visible: true, approvalRef: "AR-068",
  },
];
