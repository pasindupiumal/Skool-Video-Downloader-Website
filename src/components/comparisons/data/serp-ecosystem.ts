import { CHROME_STORE_URL } from '@/lib/site';
import type {
  CostComparisonData,
  FaqItem,
  FeatureRow,
  GitHubAuditColumn,
  PrimarySource,
  RelatedLink,
  ReviewQuoteRecord,
  SerpListingRecord,
  VerdictCard,
} from '../types';

export const SERP_AUDIT_META = {
  breadcrumbLabel: 'Video Saver for Skool vs SERP Skool Video Downloader',
  badgeLabel: 'Ecosystem Audit · 4 CWS Listings',
  title: 'Video Saver for Skool vs SERP Skool Video Downloader (2026)',
  subtitle:
    'Live evidence audit of all four SERP-linked Chrome Web Store listings, skoolvideodownload.com redirects, $37/month no-refund billing, public CWS reviews, and proprietary GitHub ZIPs.',
  updatedLabel: '13 Dec 2026',
  updatedIso: '2026-12-13',
  publishedLabel: '13 Dec 2026',
  publishedIso: '2026-12-13',
  disclosure:
    "We build Video Saver for Skool (Pasindu Piumal / Foundry One LLC), so read this comparison with that context. Every competitor detail below—extension IDs, ratings, review quotes, HTTP redirects, checkout prices, refund clauses, and GitHub repository contents—was live-verified on 13 December 2026 from 15 public primary sources listed below. We also document where SERP's tools still fit.",
};

export const SERP_OUR_CARD: VerdictCard = {
  eyebrow: 'Single Transparent Extension',
  name: 'Video Saver for Skool',
  tagline: 'Pasindu Piumal · Foundry One LLC · 1 CWS listing',
  badge: 'Our Tool',
  isOurs: true,
  priceHighlight: '$25/mo or $49 one-time',
  priceSubtext: 'Lifetime Pro · breaks even in < 2 months',
  freeTier: '5 free/mo (no sign-in)',
  refundPolicy: '7-day on Monthly · no refunds on Lifetime',
  youtubeSupport: 'Yes — in CWS build',
  bullets: [
    'Downloads YouTube embeds as MP4 directly inside the standard Chrome Web Store extension',
    '5 free downloads per month with zero email OTP or credit card upfront',
    'Save $395 in Year 1 with $49 Lifetime Pro (non-refundable) vs $37/month ($444/yr)',
    'Standard Monthly ($25/mo) includes a 7-day no-questions-asked refund; 100% local in browser',
  ],
  ctaLabel: 'Add to Chrome — 5 free downloads per month',
  ctaHref: CHROME_STORE_URL,
  secondaryCtaLabel: 'See $49 Lifetime Pro →',
  secondaryCtaHref: '/#pricing',
  externalCta: true,
};

export const SERP_THEIR_CARD: VerdictCard = {
  eyebrow: '4-Listing Store & Domain Network',
  name: 'SERP Skool Downloader Ecosystem',
  tagline: 'apps.serp.co · serp.store · skoolvideodownload.com',
  badge: 'Audited 13 Dec 2026',
  isOurs: false,
  priceHighlight: '$37.00/mo recurring',
  priceSubtext: 'No lifetime plan · ~$329/yr toggle · $79/mo bundle',
  freeTier: '3/wk or 5/7d (email OTP)',
  refundPolicy: 'All sales final',
  youtubeSupport: 'Omitted on CWS (ZIP only)',
  bullets: [
    '4 separate CWS listings (3.7★, 1.6★, 4.4★, 0★) funnel into serp.store/buy/1-app-premium-plan',
    'Bulk Downloader (1.6★ / 9 ratings) included while subscribed, but bulk backups skip YouTube',
    'All sales are final on apps.serp.co/refund-policy & serp.store/legal/refund-policy (Apr 2026)',
    'github.com/serpapps/skool-downloader is a PROPRIETARY Viewing-Only license shipping compiled Chromium ZIPs',
  ],
  ctaLabel: 'Jump to 4-listing evidence map ↓',
  ctaHref: '#serp-network',
};

export const SERP_LISTINGS: SerpListingRecord[] = [
  {
    name: 'Downloader for Skool',
    cwsId: 'adjbknblejbhfmcefnhgkdboanoboimj',
    cwsUrl:
      'https://chromewebstore.google.com/detail/downloader-for-skool/adjbknblejbhfmcefnhgkdboanoboimj',
    rating: '3.7★',
    ratingCount: 30,
    users: '2K users',
    version: 'v4.0.32',
    updated: 'Dec 12, 2026',
    distribution: { five: 20, one: 10 },
    freeTier: '3 free downloads/week (email OTP)',
    priceDisclosure: 'Paid price omitted on CWS',
    routingNote:
      'serp.co (help@serp.co) → serp.ly/skool-video-downloader → serp.store/buy/1-app-premium-plan',
    developerContact: 'help@serp.co',
  },
  {
    name: 'Bulk Downloader for Skool',
    cwsId: 'nllaldlnaeddjgoaboodnelelhilpbli',
    cwsUrl:
      'https://chromewebstore.google.com/detail/bulk-downloader-for-skool/nllaldlnaeddjgoaboodnelelhilpbli',
    rating: '1.6★',
    ratingCount: 9,
    users: '2K users',
    version: 'v4.0.35',
    updated: 'Dec 12, 2026',
    distribution: { five: 1, two: 1, one: 7 },
    freeTier: '3 single lessons/week (email OTP)',
    priceDisclosure: 'Bulk paid only (included w/ $37/mo)',
    routingNote:
      'Auto-updated from older Downloader build · Bulk backups skip YouTube videos per apps.serp.co',
    developerContact: 'help@serp.co',
  },
  {
    name: 'Skool Video Downloader',
    cwsId: 'fpbpaieogebhjhcinckjdbdomofalppj',
    cwsUrl:
      'https://chromewebstore.google.com/detail/skool-video-downloader/fpbpaieogebhjhcinckjdbdomofalppj',
    rating: '4.4★',
    ratingCount: 13,
    users: '3K users',
    version: 'v1.5.12',
    updated: 'Nov 11, 2026',
    distribution: { five: 11, one: 2 },
    freeTier: '5 successful downloads every 7 days (email OTP)',
    priceDisclosure: '"Prices are shown at checkout" (omitted on CWS)',
    routingNote:
      'skoolvideodownload.com → HTTP 307 → apps.serp.co/skool-video-downloader?via=rako',
    developerContact: 'support@serp.store',
  },
  {
    name: 'Skool Video Downloader – Lesson Saver',
    cwsId: 'eobnmjacjfalknobknombdeninegjfbd',
    cwsUrl:
      'https://chromewebstore.google.com/detail/skool-video-downloader-%E2%80%93/eobnmjacjfalknobknombdeninegjfbd',
    rating: '0★',
    ratingCount: 0,
    users: '157 users',
    version: 'v4.0.32',
    updated: 'Dec 9, 2026',
    distribution: { five: 0, one: 0 },
    freeTier: '3 free downloads/week (email OTP)',
    priceDisclosure: 'Only SERP CWS listing printing $37/month upfront',
    routingNote:
      'Exact manifest name of GitHub v4.0.31 ZIP · auth.serp.co + serp.store/buy/1-app-premium-plan',
    developerContact: 'aifarleythecoder@gmail.com',
  },
];

export const SERP_ROUTING_FACTS = [
  'skoolvideodownload.com returns a live HTTP 307 redirect to apps.serp.co/skool-video-downloader?via=rako, and its CWS listing (fpbpaieogebhjhcinckjdbdomofalppj) uses support@serp.store, serp.store/legal/browser-extensions-privacy, and help.serp.store/en/.',
  'apps.serp.co/checkout/skool-video-downloader returns HTTP 302 to serp.store/buy/1-app-premium-plan?intent=...&ctx=... (preserving partner/affiliate parameters such as serp_partners_id and affiliateId=github).',
  'The compiled v4.0.31 ZIP on github.com/serpapps/skool-downloader carries manifest.json name "Skool Video Downloader – Lesson Saver" and points site-config.js / auth-ui.js to auth.serp.co, ghl-check-license-worker-v2.farleythecoder.workers.dev, serp.ly/skool-video-downloader, and help.serp.store/en/.',
  'skooldownloader.com also routes into the same ecosystem via serp.ly/skool-downloader?via=emd, CWS adjbknblejbhfmcefnhgkdboanoboimj, and github.com/serpapps/skool-downloader.',
];

export const SERP_FEATURE_ROWS: FeatureRow[] = [
  {
    label: 'Publisher & Store Footprint',
    ours: 'Pasindu Piumal / Foundry One LLC (1 CWS listing)',
    theirs: 'serp.co / serp.store / aifarleythecoder@gmail.com (4 CWS listings)',
    oursStatus: 'neutral',
    theirsStatus: 'neutral',
  },
  {
    label: 'CWS Rating & Version (13 Dec 2026)',
    ours: '5.0★ (1 rating), 1K users, v2.3.3 (Dec 4, 2026)',
    theirs:
      '3.7★ (30 ratings, v4.0.32), 1.6★ (9 ratings, v4.0.35), 4.4★ (13 ratings, v1.5.12), 0★ (v4.0.32)',
    oursStatus: 'neutral',
    theirsStatus: 'neutral',
  },
  {
    label: 'Supported Desktop Browsers',
    ours: 'Chrome, Edge, Brave, Opera (Windows, macOS, Linux)',
    theirs:
      'Chromium on CWS + identical Chromium ZIPs on GitHub (Chrome, Brave, Edge, Opera, Whale, Yandex). README.md states Firefox, Safari, and mobile are unsupported.',
    oursStatus: 'yes',
    theirsStatus: 'neutral',
  },
  {
    label: 'Skool Native (Mux), Loom, Vimeo, Wistia',
    ours: 'Yes — MP4 directly inside standard CWS extension',
    theirs: 'Yes — MP4 locally in Chrome',
    oursStatus: 'yes',
    theirsStatus: 'yes',
  },
  {
    label: 'YouTube Embeds',
    ours: 'Yes — works inside standard Chrome Web Store extension',
    theirs:
      'Omitted on all 4 CWS listings; bulk backups skip YouTube videos; single-lesson YouTube requires Developer Mode GitHub ZIP sideload',
    oursStatus: 'yes',
    theirsStatus: 'no',
  },
  {
    label: 'Bulk / Queue Features',
    ours: '1-click per-lesson MP4 download',
    theirs:
      '3-concurrent queue + paired Bulk Downloader for Skool (non-YouTube) while paid subscription is active',
    oursStatus: 'neutral',
    theirsStatus: 'yes',
  },
  {
    label: 'Free Trial & Sign-In Friction',
    ours: '5 free downloads per month (no sign-in or card upfront)',
    theirs:
      '3 downloads/week (or 5 every 7 days on fpbpaieogebhjhcinckjdbdomofalppj) — email OTP sign-in required',
    oursStatus: 'yes',
    theirsStatus: 'neutral',
  },
  {
    label: 'Monthly Price',
    ours: '$25/month (Standard Monthly, cancel anytime)',
    theirs: '$37.00 USD/month (SERP App Premium; all-apps bundle $79/month)',
    oursStatus: 'yes',
    theirsStatus: 'warn',
  },
  {
    label: 'Annual / Lifetime Option',
    ours: '$49 one-time Lifetime Pro (no recurring renewals)',
    theirs:
      'Yearly toggle ("Save $115 USD vs monthly", ~$329/yr implied); bundle $879/yr; no one-time lifetime plan',
    oursStatus: 'yes',
    theirsStatus: 'no',
  },
  {
    label: 'Refund Policy',
    ours: '7-day no-questions-asked refund on Standard Monthly ($25/mo); no refunds on Lifetime Pro ($49 one-time)',
    theirs:
      'All sales are final on all plans (apps.serp.co/refund-policy & serp.store/legal/refund-policy, updated April 2026)',
    oursStatus: 'yes',
    theirsStatus: 'warn',
  },
  {
    label: 'Processing & CWS Data Disclosures',
    ours: '100% local in browser; device ID for free quota',
    theirs:
      'Local HLS-to-MP4 in browser; Downloader for Skool CWS declares PII, Auth, User activity, and Website content',
    oursStatus: 'neutral',
    theirsStatus: 'neutral',
  },
];

export const SERP_COST_DATA: CostComparisonData = {
  title: 'Total Cost Calculator: Video Saver for Skool vs SERP ($37/mo)',
  subtitle:
    'Toggle 1, 3, 6, or 12 months to compare cumulative cost. Video Saver Lifetime Pro ($49 one-time) breaks even in under 2 months against SERP App Premium ($37/mo).',
  ourOptionId: 'vs-lifetime',
  competitorOptionId: 'serp-monthly',
  footnote:
    'SERP Annual reflects the checkout toggle "Save $115 USD vs monthly" (~$329/year implied against $444/year). SERP Bundle is $79/month ($948/yr billed monthly) or $879/year upfront. Checked live on serp.store/buy/1-app-premium-plan on 13 December 2026.',
  options: [
    {
      id: 'vs-lifetime',
      name: 'Video Saver Lifetime Pro',
      badge: 'Best Value',
      isOurs: true,
      isPrimary: true,
      rateLabel: '$49 one-time · non-refundable',
      costs: { 1: 49, 3: 49, 6: 49, 12: 49 },
      notes: {
        1: 'One-time (no refunds)',
        3: 'Saves $62 vs SERP mo',
        6: 'Saves $173 vs SERP mo',
        12: 'Saves $395 vs SERP mo',
      },
    },
    {
      id: 'vs-monthly',
      name: 'Video Saver Monthly',
      badge: '1-Month Backup',
      isOurs: true,
      rateLabel: '$25/month · 7-day refund',
      costs: { 1: 25, 3: 75, 6: 150, 12: 300 },
      notes: {
        1: 'Saves $12 vs SERP mo',
      },
    },
    {
      id: 'serp-monthly',
      name: 'SERP App Premium (Monthly)',
      rateLabel: '$37/month · all sales final',
      costs: { 1: 37, 3: 111, 6: 222, 12: 444 },
      notes: {
        12: 'No lifetime option',
      },
    },
    {
      id: 'serp-annual',
      name: 'SERP Annual Toggle',
      rateLabel: '~$329/yr implied · upfront',
      costs: { 1: 329, 3: 329, 6: 329, 12: 329 },
      notes: {
        1: 'Paid upfront',
        12: 'Saves $115 vs $444',
      },
    },
    {
      id: 'serp-bundle',
      name: 'SERP All-Apps Bundle',
      rateLabel: '$79/month (or $879/yr)',
      costs: { 1: 79, 3: 237, 6: 474, 12: 948 },
      notes: {
        12: '$879/yr if billed annually',
      },
    },
  ],
};

export const SERP_REVIEW_QUOTES: ReviewQuoteRecord[] = [
  {
    listing: 'Bulk Downloader for Skool · 1.6★ (9 ratings)',
    rating: 1,
    reviewer: 'Stuart Baulk',
    date: 'Nov 27, 2026',
    version: 'v4.0.30',
    quote:
      "Didn't work. Gives error message that you need a paid version to perform bulk downloads, can only download a single lesson. Select single lesson instead, get the same error message. Not prepared to pay for pro version if free version can't even demonstrate that it works.",
    contextNote:
      'Bulk Downloader holds 1.6★ across 9 ratings (1×5★, 1×2★, 7×1★) on the Chrome Web Store as of 13 Dec 2026.',
  },
  {
    listing: 'Downloader for Skool · 3.7★ (30 ratings)',
    rating: 1,
    reviewer: 'The Demi God',
    date: 'Jul 11, 2026',
    version: 'v4.0.5',
    quote:
      "it's way too expensive. costs 37$/month. the video downlaoder one time purchase for 17$ did same thing. totally not worth it",
    devReply:
      'brian farley (Developer, Nov 14, 2026): "Thanks for the honest feedback. Downloader for Skool is $37 a month. So you can check it\'s worth it before paying, sign in with your email and you get 3 free downloads a week, no card needed. If something doesn\'t work for you, write to us at serp.store/support."',
  },
  {
    listing: 'Bulk Downloader for Skool · Additional Public Reviews',
    rating: 1,
    reviewer: 'The Demi God, Fakeologist v1 & S',
    date: 'Feb–Jul 2026',
    version: 'v2.2.3 – v4.0.5',
    quote:
      'The Demi God (Jul 11, 2026, 1★) and Fakeologist v1 (May 13, 2026, 1★) both reported "doesn\'t work". Reviewer S (Feb 4, 2026, 2★, v2.2.3) noted confusion over needing a "license key" vs buying a "product key".',
    devReply:
      'brian farley (Developer, Nov 15, 2026) directed both 1★ reviewers to serp.store/support and replied to S that the earlier license-key flow was replaced by email OTP sign-in.',
  },
  {
    listing: 'Skool Video Downloader (fpbpaieogebhjhcinckjdbdomofalppj) · 4.4★',
    rating: 1,
    reviewer: 'Tanya Hopper & rottens shop',
    date: 'Aug 16 & Dec 5, 2026',
    version: 'v1.5.3 & v1.5.12',
    quote:
      'Tanya Hopper (Aug 16, 2026, 1★, v1.5.3): "Doesn\'t work. Downloads 95% of the video and then crashes." A second 1★ reviewer (rottens shop, Dec 5, 2026, v1.5.12) similarly reported stalls at 95%, criticized the $37/month price, and noted multiple Chrome Web Store listings routing into SERP.',
    contextNote:
      'Ratings on this listing split 11×5★ and 2×1★ (zero 2★–4★). Lesson Saver (157 users) currently has 0 ratings.',
  },
  {
    listing: 'Downloader for Skool · Public Display-Name Record',
    rating: 5,
    reviewer: 'Brian Farley (2 public entries)',
    date: 'Nov 22, 2025',
    version: 'v2.2.6',
    quote:
      '(1) "Sick extension works perfectly! Gotta pay but it\'s worth it." (2) "Great for downloading videos from skool. I tested it on vimeo, loom, wistia, skool native and YT embeds and they all work perfectly!"',
    contextNote:
      'Public record note: Developer-badged replies on Nov 14–15, 2026 across both Downloader for Skool and Bulk Downloader for Skool appear under display name "brian farley", and github.com/serpapps/skool-downloader/LICENSE lists "Copyright (c) 2024-2026 Brian Farley & Devin Schumacher / SERP APPS". Readers can inspect the live CWS reviews tab directly.',
  },
  {
    listing: 'Video Saver for Skool · Our Own Transparency Note',
    rating: 5,
    reviewer: 'Own Listing Disclosure',
    date: 'Checked Dec 13, 2026',
    version: 'v2.3.3',
    quote:
      'Video Saver for Skool currently has 1K users and 1 public 5.0★ rating on the Chrome Web Store—a smaller public review sample than SERP\'s 30 ratings.',
    contextNote:
      'That is why we include 5 free downloads per month with zero sign-in upfront plus a 7-day no-questions-asked refund policy on Standard Monthly ($25/mo) so you can verify performance on your own lessons first (Lifetime Pro is non-refundable).',
  },
];

export const SERP_GITHUB_AUDIT: GitHubAuditColumn[] = [
  {
    title: 'Video Saver for Skool (CWS)',
    badge: 'Standard Store Build',
    tone: 'ours',
    sourceLabel: 'Chrome Web Store listing',
    sourceUrl: CHROME_STORE_URL,
    license: 'Commercial extension (Foundry One LLC)',
    codeState: 'Reviewed Chrome Web Store build (v2.3.3) with automatic updates',
    browsers: 'Chrome, Edge, Brave, Opera (Windows, macOS, Linux)',
    points: [
      'YouTube embeds download as MP4 inside the standard CWS build—no manual Developer Mode ZIP sideloading',
      '5 free downloads per month with zero sign-in upfront',
      '$25/month (7-day refund) or $49 one-time Lifetime Pro (non-refundable; test free first)',
    ],
  },
  {
    title: 'serpapps/skool-downloader (GitHub)',
    badge: 'Proprietary ZIPs',
    tone: 'warn',
    sourceLabel: 'github.com/serpapps/skool-downloader',
    sourceUrl: 'https://github.com/serpapps/skool-downloader',
    license: 'PROPRIETARY SOFTWARE LICENSE (Viewing Only / No Forking; overrides stale "MIT" in package.json)',
    codeState:
      'Frozen minified v4.0.13 snapshot (Sep 17, 2026, 014352f) in src/; v4.0.20–v4.0.31 ship only as compiled Chromium ZIPs. serpapps/skool-bulk-downloader main branch has 0 source files (LICENSE + README.md only).',
    browsers:
      '6 identical 1.44 MB Chromium ZIPs (Chrome, Brave, Edge, Opera, Whale, Yandex). README.md (Nov 10, 2026) explicitly states Firefox, Safari, and mobile are NOT supported despite skooldownloader.com copy.',
    points: [
      '459 stars / 38 forks—often mistaken for open-source despite explicit NO COPYING / NO FORKING terms (spdx_id: NOASSERTION)',
      'Required in Developer Mode if you want single-lesson YouTube downloads (Bulk backups still skip YouTube)',
      'README omits $37/month subscription pricing and All sales are final refund terms',
    ],
  },
  {
    title: 'True Open-Source CLI Tools',
    badge: '$0 Auditable Code',
    tone: 'neutral',
    sourceLabel: 'yt-dlp & balmasi/skool-downloader',
    sourceUrl: 'https://github.com/yt-dlp/yt-dlp',
    license: 'Genuine open-source licenses (publicly inspectable CLI repos)',
    codeState: 'Full unminified source code, active commit history, and reproducible builds',
    browsers: 'Cross-platform terminal (Windows, macOS, Linux)',
    points: [
      'yt-dlp + ffmpeg handles any Skool stream including YouTube using browser cookies and Referer headers',
      'balmasi/skool-downloader (npx skool-downloader) mirrors full classrooms offline for $0',
      'Trade-off: Requires command-line setup and manual DevTools inspection per lesson',
    ],
  },
];

export const SERP_CHOOSE_OURS: string[] = [
  'Your Skool communities include unlisted YouTube coaching calls or Q&A replays and you want MP4 downloads inside a standard Chrome Web Store extension without Developer Mode sideloading.',
  'You want predictable, lower pricing—$25/month for a single-month course backup or $49 one-time Lifetime Pro, saving $62 over 3 months and $395 over 12 months compared with $37/month.',
  'You want to test on your real lessons immediately with 5 free downloads per month (no email OTP or card upfront), with a 7-day no-questions-asked refund on Standard Monthly ($25/mo). Note: Lifetime Pro ($49 one-time) is non-refundable.',
  'You prefer one transparent Chrome Web Store listing, publisher (Foundry One LLC), and support channel (hello@skoolvideosaver.com).',
];

export const SERP_CHOOSE_THEIRS: string[] = [
  'You already pay for the SERP all-apps bundle ($79/month or $879/year) for other serp.store tools, so Downloader for Skool and Bulk Downloader cost nothing extra.',
  'You specifically want a 3-concurrent download queue or whole-classroom folder/notes backup for non-YouTube lessons—and you verify on the free weekly quota that your classroom works before buying under the no-refund policy.',
  'You only need 1–5 non-YouTube lessons per week, do not mind email OTP sign-in, and want a free allowance that resets every 7 days.',
  'You run Whale or Yandex desktop browsers and are comfortable installing compiled ZIP packages manually from GitHub Releases.',
];

export const SERP_FAQS: FaqItem[] = [
  {
    q: 'Why are there four different SERP-linked Skool downloader extensions on the Chrome Web Store?',
    a: 'As verified on 13 December 2026, four separate Chrome Web Store listings (Downloader for Skool, Bulk Downloader for Skool, Skool Video Downloader via skoolvideodownload.com, and Skool Video Downloader – Lesson Saver) connect to the same serp.store billing, privacy/support pages, or auth.serp.co OTP login infrastructure. While they carry slightly different titles and free-tier limits (3/week or 5 every 7 days), paid upgrades route into the same $37/month SERP App Premium subscription ecosystem.',
  },
  {
    q: "How much does SERP's Skool Video Downloader actually cost in 2026?",
    a: 'Live checkout on serp.store/buy/1-app-premium-plan and a Nov 14, 2026 Chrome Web Store developer reply confirm that Downloader for Skool costs $37.00 USD/month (which includes Bulk Downloader for Skool while active). There is also a yearly toggle advertised as saving $115 USD vs monthly (~$329/year implied) and a $79/month ($879/year) all-apps bundle. Only the 157-user Lesson Saver listing displays $37/month on its Chrome Web Store page.',
  },
  {
    q: 'Does apps.serp.co or serp.store offer refunds or a one-time lifetime plan?',
    a: 'No. Both apps.serp.co/refund-policy and serp.store/legal/refund-policy (updated April 2026) state that "All sales are final. We do not offer refunds on products or services once a purchase is completed, except where required by law," and no one-time lifetime plan is offered at checkout. By comparison, Video Saver for Skool offers a 7-day no-questions-asked refund policy on Standard Monthly ($25/month) and a $49 one-time Lifetime Pro license (non-refundable—test with the 5 free downloads first).',
  },
  {
    q: 'Is github.com/serpapps/skool-downloader open-source software?',
    a: 'No. Despite a stale "MIT" string in package.json, the repository\'s LICENSE file is a PROPRIETARY SOFTWARE LICENSE (Viewing Only, No Copying, No Modification, No Distribution, No Commercial Use, No Forking). Its src/ directory holds only a frozen, minified v4.0.13 bundle snapshot from Sep 17, 2026, while v4.0.20–v4.0.31 ship solely as compiled Chromium ZIPs on Releases (and serpapps/skool-bulk-downloader has zero source code on its main branch). For genuinely open-source downloads, use yt-dlp or balmasi/skool-downloader.',
  },
  {
    q: "Can SERP's Chrome Web Store extension or Bulk Downloader save YouTube videos in Skool?",
    a: 'No. All four SERP-linked Chrome Web Store listings omit YouTube from their supported platforms, and apps.serp.co/skool-bulk-downloader states that bulk backups skip YouTube videos. To download YouTube embeds through SERP, users must manually sideload the GitHub release ZIP in Developer Mode. Video Saver for Skool downloads YouTube embeds as MP4 directly inside its standard Chrome Web Store extension.',
  },
  {
    q: 'Is skoolvideodownload.com affiliated with SERP, and what about skool-downloader.com?',
    a: "Yes, https://skoolvideodownload.com/ returns a live HTTP 307 redirect to https://apps.serp.co/skool-video-downloader?via=rako, and skooldownloader.com also links into SERP's extension and serp.ly checkout. However, skool-downloader.com (aaronhma/skool-downloader) and www.skoolvideodownloader.com (Jad Taha, $9/month) are independent third-party tools not affiliated with SERP.",
  },
];

export const SERP_SOURCES: PrimarySource[] = [
  {
    label: 'Downloader for Skool CWS',
    url: 'https://chromewebstore.google.com/detail/downloader-for-skool/adjbknblejbhfmcefnhgkdboanoboimj',
  },
  {
    label: 'Bulk Downloader for Skool CWS',
    url: 'https://chromewebstore.google.com/detail/bulk-downloader-for-skool/nllaldlnaeddjgoaboodnelelhilpbli',
  },
  {
    label: 'Skool Video Downloader CWS',
    url: 'https://chromewebstore.google.com/detail/skool-video-downloader/fpbpaieogebhjhcinckjdbdomofalppj',
  },
  {
    label: 'Skool Video Downloader – Lesson Saver CWS',
    url: 'https://chromewebstore.google.com/detail/skool-video-downloader-%E2%80%93/eobnmjacjfalknobknombdeninegjfbd',
  },
  {
    label: 'apps.serp.co/skool-video-downloader',
    url: 'https://apps.serp.co/skool-video-downloader',
  },
  {
    label: 'apps.serp.co/skool-bulk-downloader',
    url: 'https://apps.serp.co/skool-bulk-downloader',
  },
  {
    label: 'apps.serp.co/refund-policy',
    url: 'https://apps.serp.co/refund-policy',
  },
  {
    label: 'serp.store/legal/refund-policy',
    url: 'https://serp.store/legal/refund-policy',
  },
  {
    label: 'skoolvideodownload.com',
    url: 'https://skoolvideodownload.com/',
  },
  {
    label: 'skooldownloader.com',
    url: 'https://skooldownloader.com/',
  },
  {
    label: 'serpapps/skool-downloader on GitHub',
    url: 'https://github.com/serpapps/skool-downloader',
  },
  {
    label: 'serpapps/skool-bulk-downloader on GitHub',
    url: 'https://github.com/serpapps/skool-bulk-downloader',
  },
  {
    label: 'yt-dlp on GitHub',
    url: 'https://github.com/yt-dlp/yt-dlp',
  },
  {
    label: 'balmasi/skool-downloader on GitHub',
    url: 'https://github.com/balmasi/skool-downloader',
  },
  {
    label: 'Video Saver for Skool CWS',
    url: 'https://chromewebstore.google.com/detail/elgolnjjeieninahlmogcoijmmmobdca',
  },
];

export const SERP_RELATED: RelatedLink[] = [
  {
    tag: 'Head-to-Head',
    label: 'Video Saver for Skool vs Downloader for Skool',
    href: '/blog/video-saver-for-skool-vs-downloader-for-skool',
    desc: 'Shorter single-extension comparison focused directly on Downloader for Skool vs Video Saver for Skool.',
  },
  {
    tag: 'Master Comparison',
    label: 'Skool Video Downloader Alternatives (All 10+ Tools)',
    href: '/blog/skool-video-downloader-alternatives',
    desc: 'Interactive comparison matrix covering every Chrome Web Store extension, off-store tool, and $0 CLI.',
  },
  {
    tag: 'CLI vs Extension',
    label: 'yt-dlp vs Browser Extension for Skool Videos',
    href: '/blog/yt-dlp-vs-extension-for-skool-videos',
    desc: 'Compare genuine open-source CLI workflows (yt-dlp and balmasi/skool-downloader) against 1-click MP4 saving.',
  },
];
