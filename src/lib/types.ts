export interface CustomerContext {
  customerName: string;
  geography: string;
  industry: Industry;
  audienceProfile: AudienceProfile;
  meetingContext: string;
  currentCloudProvider: string;
  digitalMaturity: DigitalMaturity;
  painPoints: string[];
  dealStage: DealStage;
  competitiveDisplacement: string;
}

export type Industry =
  | "financial-services"
  | "telco"
  | "retail"
  | "manufacturing"
  | "healthcare"
  | "public-sector"
  | "gaming";

export type AudienceProfile =
  | "c-suite"
  | "vp-director"
  | "technical-leadership"
  | "practitioner";

export type DigitalMaturity =
  | "early"
  | "developing"
  | "advanced"
  | "leading";

export type DealStage =
  | "discovery"
  | "evaluation"
  | "proof-of-concept"
  | "negotiation"
  | "expansion";

export interface Slide {
  id: string;
  title: string;
  subtitle?: string;
  type: "cover" | "narrative" | "product" | "architecture" | "case-study" | "deep-dive" | "closing";
  content: SlideContent;
  speakerNotes: string;
  products?: ProductReference[];
}

export interface SlideContent {
  headline?: string;
  body?: string;
  bullets?: string[];
  stats?: Stat[];
  capabilities?: Capability[];
  caseStudy?: CaseStudy;
  cta?: string;
  visualType?: "diagram" | "chart" | "icon-grid" | "flow";
}

export interface Stat {
  value: string;
  label: string;
  icon?: string;
}

export interface Capability {
  name: string;
  description: string;
  icon: string;
}

export interface CaseStudy {
  company: string;
  industry: string;
  challenge: string;
  solution: string;
  results: string[];
  productsUsed: string[];
}

export interface ProductReference {
  name: string;
  category: "ai-ml" | "data-analytics" | "infrastructure";
  description: string;
  deepDiveUrl?: string;
}

export interface GeneratedPresentation {
  id: string;
  customerContext: CustomerContext;
  slides: Slide[];
  createdAt: string;
  title: string;
}

export const INDUSTRY_LABELS: Record<Industry, string> = {
  "financial-services": "Financial Services",
  "telco": "Telecommunications",
  "retail": "Retail & E-Commerce",
  "manufacturing": "Manufacturing",
  "healthcare": "Healthcare & Life Sciences",
  "public-sector": "Public Sector",
  "gaming": "Gaming & Entertainment",
};

export const AUDIENCE_LABELS: Record<AudienceProfile, string> = {
  "c-suite": "C-Suite (CEO, CTO, CIO, CDO)",
  "vp-director": "VP / Director Level",
  "technical-leadership": "Technical Leadership (Principal, Staff, Architect)",
  "practitioner": "Practitioner (Engineer, Data Scientist, Analyst)",
};

export const MATURITY_LABELS: Record<DigitalMaturity, string> = {
  "early": "Early Stage — Exploring cloud",
  "developing": "Developing — Partial cloud adoption",
  "advanced": "Advanced — Multi-cloud, data-driven",
  "leading": "Leading — AI-native, fully cloud-native",
};

export const DEAL_STAGE_LABELS: Record<DealStage, string> = {
  "discovery": "Discovery",
  "evaluation": "Evaluation",
  "proof-of-concept": "Proof of Concept",
  "negotiation": "Negotiation",
  "expansion": "Expansion",
};

export const GEOGRAPHY_OPTIONS = [
  "Japan",
  "Australia & New Zealand",
  "India",
  "Southeast Asia",
  "South Korea",
  "Greater China",
  "JAPAC (Multi-region)",
];

export const PAIN_POINT_OPTIONS = [
  "AI/ML adoption & scaling",
  "Data unification & governance",
  "Legacy modernization",
  "Cost optimization",
  "Real-time analytics",
  "Security & compliance",
  "Developer productivity",
  "Multi-cloud complexity",
  "Generative AI strategy",
  "Edge & IoT analytics",
];

export const COMPETITOR_OPTIONS = [
  "AWS",
  "Microsoft Azure",
  "Alibaba Cloud",
  "Oracle Cloud",
  "On-premises / Private DC",
  "Multi-cloud (mixed)",
  "None / Greenfield",
];
