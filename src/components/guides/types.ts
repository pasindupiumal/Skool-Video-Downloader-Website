export type GuideCategoryLabel =
  | 'Guide'
  | 'Player Guide'
  | 'Free Plan'
  | 'Checklist'
  | 'Rules & FAQ';

export type SplitTone = 'ours' | 'neutral' | 'good' | 'warn';

export interface GuideQuickSpec {
  label: string;
  value: string;
}

export interface GuideQuickSummary {
  headline: string;
  body: string;
  quickSpecs: GuideQuickSpec[];
}

export interface GuideStepItem {
  step: number;
  title: string;
  detail: string;
}

export interface GuideStepsModule {
  title: string;
  subtitle?: string;
  items: GuideStepItem[];
}

export interface GuidePlayerCard {
  name: string;
  format: string;
  notes: string;
  guideHref?: string;
  guideLabel?: string;
}

export interface GuidePlayerMatrix {
  title: string;
  subtitle?: string;
  players: GuidePlayerCard[];
}

export interface GuidePricingTier {
  name: string;
  badge?: string;
  price: string;
  period: string;
  highlighted?: boolean;
  points: string[];
  ctaLabel?: string;
  ctaHref?: string;
  externalCta?: boolean;
}

export interface GuidePricingTiersModule {
  title: string;
  subtitle?: string;
  tiers: GuidePricingTier[];
}

export interface GuideChecklistItem {
  id: string;
  title: string;
  detail: string;
  tag?: string;
}

export interface GuideInteractiveChecklistModule {
  title: string;
  subtitle?: string;
  items: GuideChecklistItem[];
}

export interface GuideSplitPane {
  badge: string;
  title: string;
  tone: SplitTone;
  points: string[];
  footer?: string;
}

export interface GuideSplitExplainer {
  title: string;
  subtitle?: string;
  left: GuideSplitPane;
  right: GuideSplitPane;
}

export interface GuideMiniTableRow {
  cells: string[];
  highlight?: boolean;
  href?: string;
}

export interface GuideMiniTable {
  title: string;
  subtitle?: string;
  headers: string[];
  rows: GuideMiniTableRow[];
}

export interface GuideInfoCard {
  badge?: string;
  title: string;
  body: string;
  codeSnippet?: string;
  linkLabel?: string;
  linkHref?: string;
}

export interface GuideInfoCardsModule {
  title: string;
  subtitle?: string;
  columns?: 2 | 3 | 4;
  cards: GuideInfoCard[];
}

export interface GuideTroubleshootingItem {
  symptom: string;
  cause: string;
  fix: string;
}

export interface GuideTroubleshootingModule {
  title: string;
  subtitle?: string;
  items: GuideTroubleshootingItem[];
}

export interface GuideFaqItem {
  q: string;
  a: string;
}

export interface GuideRelatedLink {
  label: string;
  href: string;
  desc: string;
  tag?: string;
}

export interface GuidePageData {
  slug: string;
  categoryLabel: GuideCategoryLabel;
  badgeLabel: string;
  title: string;
  subtitle: string;
  readingTime: string;
  updatedLabel: string;
  updatedIso: string;
  publishedLabel?: string;
  publishedIso?: string;
  noticeBanner?: string;
  quickSummary: GuideQuickSummary;
  showHeroActions?: boolean;
  ctaPrimaryLabel?: string;
  ctaSecondaryLabel?: string;
  steps?: GuideStepsModule;
  playerMatrix?: GuidePlayerMatrix;
  pricingTiers?: GuidePricingTiersModule;
  interactiveChecklist?: GuideInteractiveChecklistModule;
  splitExplainer?: GuideSplitExplainer;
  miniTable?: GuideMiniTable;
  infoCards?: GuideInfoCardsModule;
  troubleshooting?: GuideTroubleshootingModule;
  showDemoVideo?: boolean;
  demoHeading?: string;
  demoSubtext?: string;
  faqs: GuideFaqItem[];
  relatedLinks: GuideRelatedLink[];
  ctaHeadline?: string;
  ctaSubtext?: string;
}
