/**
 * Content model for the Block Position website.
 *
 * Every business statement carries a review status. "proposed" content is draft
 * copy written for client review; "approved" content has been signed off by the
 * client (and, for policy statements, by legal counsel). The production build
 * refuses to ship visible "proposed" content (see scripts/approval-gate.ts).
 */

export type ReviewStatus = "proposed" | "approved";

export interface Reviewable {
  /** Draft for client approval, or approved for publication. */
  status: ReviewStatus;
  /** Set false to hide the item everywhere without deleting it. */
  visible: boolean;
  /** Reference in docs/CLIENT-APPROVAL-REGISTER.md */
  approvalRef: string;
}

export type ArtVariant =
  | "city"
  | "monolith"
  | "steps"
  | "array"
  | "stack"
  | "lattice"
  | "wall"
  | "core"
  | "horizon";

export interface Photo {
  /** Path under /public or an allowed remote host. Must be licensed or owned. */
  src: string;
  alt: string;
  width: number;
  height: number;
  credit?: string;
}

/**
 * Visual slot. Until approved photography is supplied, a generated geometric
 * composition (`art`) is rendered. Supply `photo` to replace it.
 */
export interface Visual {
  art: ArtVariant;
  seed?: number;
  photo?: Photo;
}

export interface CapabilityArea {
  title: string;
  description: string;
}

export interface Capability extends Reviewable {
  slug: string;
  number: string;
  title: string;
  navTitle: string;
  summary: string;
  intro: string;
  areas: CapabilityArea[];
  outcomes: string[];
  relatedSectors: string[];
  relatedProductCategories: string[];
  visual: Visual;
}

export interface ProductCategory extends Reviewable {
  slug: string;
  title: string;
  summary: string;
  intro: string;
  applications: string[];
  procurementConsiderations: string[];
  relatedCapabilities: string[];
  visual: Visual;
}

export interface Specification {
  label: string;
  value: string;
  /** Source document the value was verified against. Required for publication. */
  source: string;
}

export interface Certification {
  name: string;
  issuer: string;
  reference: string;
  /** Date the certificate was checked against the issuer record. */
  verifiedOn: string;
}

export interface ProductDocument {
  title: string;
  href: string;
  fileType: "PDF" | "DOCX" | "XLSX";
}

export interface ProductComplianceReview {
  /** Export control / trade compliance review completed for this product page. */
  tradeComplianceReviewed: boolean;
  /** Manufacturer has authorised Block Position to present this product. */
  manufacturerAuthorisationOnFile: boolean;
  /** Specification and certification data checked against source documents. */
  dataVerified: boolean;
  reviewedBy?: string;
  reviewedOn?: string;
}

export interface Product {
  slug: string;
  categorySlug: string;
  name: string;
  /** Only published products appear in production. Unpublished products are never indexed. */
  published: boolean;
  overview: string;
  applications: string[];
  specifications: Specification[];
  manufacturer?: { name: string; url?: string };
  certifications: Certification[];
  documents: ProductDocument[];
  photos: Photo[];
  compliance: ProductComplianceReview;
}

export interface Sector extends Reviewable {
  slug: string;
  title: string;
  summary: string;
  context: string;
  challenges: string[];
  relevantCapabilities: string[];
  value: string[];
  visual: Visual;
}

export type ArticleBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "quote"; text: string };

export interface ArticleCategory {
  slug: string;
  title: string;
  description: string;
}

export interface Article {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  /** ISO date of publication (or planned publication). */
  date: string;
  author?: { name: string; role: string };
  /** Drafts are never shown in production and never indexed. */
  published: boolean;
  seoTitle?: string;
  seoDescription?: string;
  body: ArticleBlock[];
  visual: Visual;
}

export interface Principle extends Reviewable {
  slug: string;
  title: string;
  statement: string;
  commitments: string[];
}
