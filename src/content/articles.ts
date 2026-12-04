import type { Article, ArticleCategory } from "./types";

export const articleCategories: ArticleCategory[] = [
  { slug: "industry-perspectives", title: "Industry Perspectives", description: "Viewpoints on developments across defence and security." },
  { slug: "technology-commentary", title: "Technology Commentary", description: "Analysis of technology shaping security capability." },
  { slug: "corporate-announcements", title: "Corporate Announcements", description: "Official news from Block Position." },
  { slug: "security-and-resilience", title: "Security & Resilience", description: "Perspectives on protecting organisations and sustaining operations." },
  { slug: "capability-development", title: "Capability Development", description: "Developing people, leaders and institutions." },
  { slug: "responsible-innovation", title: "Responsible Innovation", description: "Using technology lawfully, ethically and responsibly." },
];

/**
 * Articles. Every article starts with `published: false`. Drafts appear on
 * staging for review (with a draft banner) and are never shown or indexed in
 * production. Set `published: true` only after client approval.
 *
 * The three launch articles below were approved on 4 Dec 2026. Their dates are
 * set to 4 Dec 2026: change `date` to the actual launch day before go-live.
 */
export const articles: Article[] = [
  {
    slug: "integrated-capability-why-security-outcomes-need-more-than-one-discipline",
    title: "Integrated capability: why security outcomes need more than one discipline",
    excerpt:
      "Equipment, technology and expertise are often procured separately. The capability they are meant to create is not.",
    category: "industry-perspectives",
    date: "2026-12-04",
    published: true,
    seoDescription:
      "Why institutions achieve better security outcomes when advisory, technology, training and equipment are planned together.",
    visual: { art: "city", seed: 41 },
    body: [
      { type: "p", text: "Institutions rarely lack individual products or services. What they often lack is the connection between them: equipment bought without the training to use it well, technology deployed without the processes to act on what it reveals, advice delivered without a route to implementation." },
      { type: "h2", text: "Capability is a system, not a purchase" },
      { type: "p", text: "Operational capability emerges when people, process, technology and equipment work together. Weakness in any one of them limits the value of the others. A well-specified piece of equipment delivers little if users have not been trained, if maintenance has not been planned, or if it does not fit the way an organisation actually operates." },
      { type: "h2", text: "Starting with the requirement" },
      { type: "p", text: "An integrated approach begins with a disciplined understanding of the requirement: the operating context, the risks, the constraints and the outcomes that matter. Only then do decisions about technology, equipment and training follow, each informed by the others." },
      { type: "ul", items: ["Define the operational outcome before the solution", "Consider people, process, technology and equipment together", "Plan for the full service life, not just delivery"] },
      { type: "h2", text: "Accountability across the whole" },
      { type: "p", text: "When one partner is accountable for how the parts fit together, gaps are harder to overlook. That is the principle behind Block Position's integrated proposition." },
    ],
  },
  {
    slug: "responsible-sourcing-in-defence-and-security-supply-chains",
    title: "Responsible sourcing in defence and security supply chains",
    excerpt:
      "Due diligence is not an administrative step. It is part of what makes equipment fit for institutional use.",
    category: "responsible-innovation",
    date: "2026-12-04",
    published: true,
    seoDescription:
      "Why supplier due diligence, provenance and compliance are central to responsible equipment sourcing for institutions.",
    visual: { art: "array", seed: 42 },
    body: [
      { type: "p", text: "For institutional buyers, where equipment comes from matters as much as what it does. Provenance, supplier conduct and regulatory compliance all affect whether equipment can be relied upon, and whether its acquisition can withstand scrutiny." },
      { type: "h2", text: "What responsible sourcing involves" },
      { type: "ul", items: ["Verifying the identity, ownership and standing of suppliers", "Confirming that product information is accurate and documented", "Checking applicable trade and export control obligations", "Assessing supplier conduct against ethical standards"] },
      { type: "h2", text: "Building it into the process" },
      { type: "p", text: "Responsible sourcing works best when it is built into procurement from the outset rather than applied at the end. Clear requirements, documented checks and transparent records protect both the buyer and the supplier." },
    ],
  },
  {
    slug: "preparing-for-disruption-the-case-for-scenario-based-training",
    title: "Preparing for disruption: the case for scenario-based training",
    excerpt:
      "The events organisations most need to be ready for are often the ones they rarely experience. Scenario-based learning closes that gap.",
    category: "capability-development",
    date: "2026-12-04",
    published: true,
    seoDescription:
      "How scenario and simulation-based training helps organisations prepare for rare, high-consequence events.",
    visual: { art: "steps", seed: 43 },
    body: [
      { type: "p", text: "Most organisations train for the work they do every day. Far fewer are as well prepared for the disruptive events they hope never to face, yet those are the moments when preparation matters most." },
      { type: "h2", text: "Learning through realistic conditions" },
      { type: "p", text: "Scenario-based training places participants in realistic situations where they must interpret information, make decisions and coordinate with others under pressure. It builds judgement in a way that instruction alone cannot." },
      { type: "h2", text: "Designing effective scenarios" },
      { type: "ul", items: ["Ground scenarios in the organisation's real risks", "Focus on decisions and coordination, not only procedures", "Debrief thoroughly and capture lessons", "Repeat regularly so that preparedness is sustained"] },
    ],
  },
];
