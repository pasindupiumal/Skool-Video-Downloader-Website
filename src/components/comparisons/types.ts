export type YouTubeSupport = 'yes' | 'no' | 'partial';

export type CellStatus = 'yes' | 'no' | 'warn' | 'neutral';

export type CostCheckpoint = 1 | 3 | 6 | 12;

export interface MarketTool {
  id: string;
  name: string;
  subtitle?: string;
  badge?: string;
  isOurs?: boolean;
  slug?: string;
  type: string;
  rating: string;
  ratingCount: string;
  users: string;
  freeTier: string;
  paidPrice: string;
  refundPolicy: string;
  refundTone?: CellStatus;
  youtubeSupport: YouTubeSupport;
  youtubeNote: string;
  bulkNotes: string;
  hasLifetime: boolean;
  hasRealRefund: boolean;
  isCws: boolean;
  isFreeCli: boolean;
  summary: string;
  pros: string[];
  tradeoffs: string[];
  vsSlug?: string;
  vsLabel?: string;
  cwsUrl?: string;
}

export interface VerdictCard {
  eyebrow?: string;
  name: string;
  tagline: string;
  badge?: string;
  isOurs?: boolean;
  priceHighlight: string;
  priceSubtext?: string;
  freeTier: string;
  refundPolicy: string;
  youtubeSupport: string;
  bullets: string[];
  ctaLabel?: string;
  ctaHref?: string;
  secondaryCtaLabel?: string;
  secondaryCtaHref?: string;
  externalCta?: boolean;
}

export interface FeatureRow {
  label: string;
  ours: string;
  theirs: string;
  oursStatus?: CellStatus;
  theirsStatus?: CellStatus;
  /** Optional third column for 3-way tables (e.g. yt-dlp vs balmasi CLI vs Video Saver) */
  thirdCol?: string;
  thirdStatus?: CellStatus;
}

export interface CostOption {
  id: string;
  name: string;
  sublabel?: string;
  isOurs?: boolean;
  /** Highlight this option as the primary recommended bar (e.g. $49 Lifetime Pro) */
  isPrimary?: boolean;
  badge?: string;
  rateLabel?: string;
  costs: Record<CostCheckpoint, number>;
  notes?: Partial<Record<CostCheckpoint, string>>;
}

export interface CostComparisonData {
  title: string;
  subtitle: string;
  options: CostOption[];
  /** Option ID for our primary plan used in the savings banner */
  ourOptionId?: string;
  /** Option ID for the competitor plan compared against in the savings banner */
  competitorOptionId?: string;
  footnote?: string;
}

export interface QuickTakeaway {
  label: string;
  value: string;
  note?: string;
}

export interface SplitCardItem {
  eyebrow?: string;
  title: string;
  tone?: 'ours' | 'neutral' | 'warn';
  summary?: string;
  points: string[];
  ctaLabel?: string;
  ctaHref?: string;
}

export interface RiskCheckItem {
  criterion: string;
  oursTitle: string;
  oursDetail: string;
  theirsTitle: string;
  theirsDetail: string;
  riskLevel?: 'high' | 'medium' | 'info';
}

export interface CliStepItem {
  stepTitle: string;
  description: string;
  command?: string;
  language?: string;
  label?: string;
  note?: string;
}

export interface HighlightBanner {
  title: string;
  body: string;
  linkLabel?: string;
  linkHref?: string;
}

export type HighlightSection =
  | {
      kind: 'split-cards';
      title: string;
      subtitle: string;
      items: SplitCardItem[];
      calloutBanner?: HighlightBanner;
    }
  | {
      kind: 'risk-checklist';
      title: string;
      subtitle: string;
      items: RiskCheckItem[];
      calloutBanner?: HighlightBanner;
    }
  | {
      kind: 'cli-workflow';
      title: string;
      subtitle: string;
      items: CliStepItem[];
      calloutBanner?: HighlightBanner;
    };

export interface RelatedLink {
  label: string;
  href: string;
  desc: string;
  tag?: string;
}

export interface FaqItem {
  q: string;
  a: string;
}

export interface PrimarySource {
  label: string;
  url: string;
}

export interface VsPageData {
  slug: string;
  title?: string;
  competitorName: string;
  competitorDomain?: string;
  competitorTagline: string;
  oursColHeader?: string;
  theirsColHeader?: string;
  thirdColHeader?: string;
  updatedLabel: string;
  updatedIso: string;
  publishedLabel?: string;
  publishedIso?: string;
  disclosure: string;
  verdictHeadline: string;
  verdictSubtext: string;
  ourCard: VerdictCard;
  theirCard: VerdictCard;
  quickTakeaways?: QuickTakeaway[];
  costComparison?: CostComparisonData;
  highlightSection?: HighlightSection;
  deepDiveCards?: SplitCardItem[];
  featureRows: FeatureRow[];
  chooseOurs: string[];
  chooseTheirs: string[];
  crossLinks: RelatedLink[];
  faqs: FaqItem[];
  primarySources: PrimarySource[];
  demoVideo?: boolean;
}

/* Supporting interfaces for flagship pages (Alternatives hub & SERP Ecosystem Audit) */

export interface BestPickCard {
  scenario: string;
  toolName: string;
  priceTag: string;
  summary: string;
  bullets: string[];
  ctaLabel: string;
  ctaHref: string;
  isOurs?: boolean;
  external?: boolean;
}

export interface SerpListingRecord {
  name: string;
  cwsId: string;
  cwsUrl: string;
  rating: string;
  ratingCount: number;
  users: string;
  version: string;
  updated: string;
  distribution: {
    five: number;
    four?: number;
    three?: number;
    two?: number;
    one: number;
  };
  freeTier: string;
  priceDisclosure: string;
  routingNote: string;
  developerContact: string;
}

export interface ReviewQuoteRecord {
  listing: string;
  rating: number;
  reviewer: string;
  date: string;
  version?: string;
  quote: string;
  devReply?: string;
  contextNote?: string;
}

export interface GitHubAuditColumn {
  title: string;
  badge: string;
  tone: 'ours' | 'warn' | 'neutral';
  sourceLabel: string;
  sourceUrl?: string;
  license: string;
  codeState: string;
  browsers: string;
  points: string[];
}
