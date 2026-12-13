import { CHROME_STORE_URL } from '@/lib/site';
import type { VsPageData } from '../types';

export const vsDownloaderForSkool: VsPageData = {
  slug: 'video-saver-for-skool-vs-downloader-for-skool',
  title: 'Video Saver for Skool vs Downloader for Skool: Comparison (2026)',
  competitorName: 'Downloader for Skool',
  competitorDomain: 'serp.co',
  competitorTagline:
    'Both convert Skool videos to MP4 locally, but differ sharply on monthly pricing ($25/mo or $49 lifetime vs $37/mo), refund policy, YouTube support on the Chrome Web Store, and upfront trial friction.',
  oursColHeader: 'Video Saver for Skool',
  theirsColHeader: 'Downloader for Skool (serp.co)',
  updatedLabel: '13 Dec 2026',
  updatedIso: '2026-12-13',
  publishedLabel: '7 Nov 2026',
  publishedIso: '2026-11-07',
  disclosure:
    'We build Video Saver for Skool (Pasindu Piumal / Foundry One LLC), so read this comparison with that context. Every detail about Downloader for Skool comes from its live Chrome Web Store listing, apps.serp.co, serp.store, and github.com/serpapps/skool-downloader checked on 13 December 2026. We also note where serp.co fits—including its 3-concurrent queue, paired Bulk Downloader for non-YouTube classrooms, weekly resetting 3-download allowance, and manual Chromium ZIP builds.',
  verdictHeadline: 'Executive Verdict at a Glance',
  verdictSubtext:
    'Checked 13 December 2026 across live Chrome Web Store listings, checkout pages, and official refund policies.',
  ourCard: {
    eyebrow: 'Video Saver for Skool',
    name: 'Video Saver for Skool',
    tagline: 'All 5 Skool players incl. YouTube · 7-day refund on Monthly',
    badge: 'Our Extension',
    isOurs: true,
    priceHighlight: '$25/mo or $49 one-time',
    priceSubtext: 'Lifetime Pro early-bird (non-refundable) · no recurring lock-in',
    freeTier: '5 free / month (no sign-in)',
    refundPolicy: '7-day on Monthly · no refunds on Lifetime',
    youtubeSupport: 'Yes (standard CWS build)',
    bullets: [
      'Includes 5 free downloads per month with no email OTP or card upfront',
      'Downloads YouTube embeds directly from the standard Chrome Web Store extension alongside Mux, Loom, Vimeo, and Wistia',
      '$49 one-time Lifetime Pro breaks even against $37/mo in under 2 months and saves $395 in Year 1 (non-refundable)',
      'Standard Monthly ($25/mo) includes a 7-day no-questions-asked refund policy (Foundry One LLC)',
    ],
    ctaLabel: 'Add to Chrome — 5 free downloads per month',
    ctaHref: CHROME_STORE_URL,
    secondaryCtaLabel: 'View $49 Lifetime Pro pricing →',
    secondaryCtaHref: '/#pricing',
    externalCta: true,
  },
  theirCard: {
    eyebrow: 'Competitor · serp.co',
    name: 'Downloader for Skool',
    tagline: '3.7★ (30 ratings, 2K users, v4.0.32)',
    badge: 'Subscription Only',
    priceHighlight: '$37/month',
    priceSubtext: 'Yearly saves $115 vs monthly (~$329/yr) · no lifetime plan',
    freeTier: '3 free / week (email OTP)',
    refundPolicy: 'All sales are final',
    youtubeSupport: 'Omitted on CWS (ZIP needed)',
    bullets: [
      '3 free downloads every week after email OTP verification (resets weekly)',
      'Active $37/month SERP App Premium subscription includes paired Bulk Downloader for Skool (1.6★, 9 ratings, v4.0.35)',
      '3-concurrent download queue plus manual Chromium ZIPs (Chrome, Brave, Edge, Opera, Whale, Yandex)',
      'Enforces an all-sales-final refund policy and omits YouTube on its Chrome Web Store build',
    ],
    ctaLabel: 'Read full 4-listing SERP ecosystem audit →',
    ctaHref: '/blog/skoolvideosaver-vs-serp-skool-video-download',
  },
  quickTakeaways: [
    {
      label: 'Free Trial',
      value: '5/mo no sign-in vs 3/wk OTP',
      note: 'Zero upfront email required on Video Saver for Skool',
    },
    {
      label: 'Year-1 Savings',
      value: 'Save $395 with $49 Lifetime',
      note: '$49 one-time vs $444/yr at $37/mo (~$280 vs SERP annual)',
    },
    {
      label: 'YouTube Embeds',
      value: 'Built-in CWS vs GitHub ZIP',
      note: 'Downloader for Skool omits YouTube on the Chrome Web Store',
    },
    {
      label: 'Refund Policy',
      value: '7-day (Monthly) vs All sales final',
      note: 'Lifetime Pro is non-refundable; SERP has no refunds on any plan',
    },
  ],
  featureRows: [
    {
      label: 'CWS Rating & Users',
      ours: '5.0★ (1 rating), 1K users, v2.3.3',
      theirs: '3.7★ (30 ratings), 2K users, v4.0.32 (paired Bulk Downloader: 1.6★, 9 ratings, v4.0.35)',
    },
    {
      label: 'Supported Desktop Browsers',
      ours: 'Chrome, Edge, Brave, Opera (Windows, macOS, Linux)',
      theirs: 'Chrome/Chromium on CWS; compiled Chromium ZIPs on GitHub Releases (Chrome, Brave, Edge, Opera, Whale, Yandex; README states Firefox/Safari/mobile unsupported)',
    },
    {
      label: 'Skool Native (Mux), Loom, Vimeo, Wistia',
      ours: 'Yes (MP4 locally in browser)',
      theirs: 'Yes (MP4 locally in browser)',
      oursStatus: 'yes',
      theirsStatus: 'yes',
    },
    {
      label: 'YouTube Embeds',
      ours: 'Yes — works directly in standard Chrome Web Store extension',
      theirs: 'Not listed on CWS; vendor site states YouTube embeds "need the full version" (manual GitHub ZIP)',
      oursStatus: 'yes',
      theirsStatus: 'warn',
    },
    {
      label: 'Free Trial Allowance',
      ours: '5 free downloads per month (no card or sign-in upfront)',
      theirs: '3 free downloads a week (email OTP sign-in required)',
      oursStatus: 'yes',
      theirsStatus: 'neutral',
    },
    {
      label: 'Monthly Subscription',
      ours: '$25/month (cancel anytime)',
      theirs: '$37.00 USD/month (SERP App Premium; bundle $79/mo or $879/yr)',
    },
    {
      label: 'Annual / Lifetime Option',
      ours: '$49 one-time Lifetime Pro (early-bird pricing)',
      theirs: 'Yearly toggle ("Save $115 USD vs monthly", ~$329/yr implied); no one-time lifetime plan',
      oursStatus: 'yes',
      theirsStatus: 'no',
    },
    {
      label: 'Bulk / Queue Features',
      ours: 'Single-lesson 1-click MP4 download',
      theirs: '3-concurrent queue + paired Bulk Downloader for Skool (skips YouTube in bulk backups)',
    },
    {
      label: 'Refund Policy',
      ours: '7-day no-questions-asked refund on Monthly (no refunds on Lifetime Pro)',
      theirs: 'All sales are final on all plans (apps.serp.co/refund-policy)',
      oursStatus: 'yes',
      theirsStatus: 'warn',
    },
    {
      label: 'Processing & Privacy Disclosures',
      ours: '100% local in browser; device ID for free quota',
      theirs: 'Local HLS-to-MP4 in Chrome; CWS declares PII, Auth, User activity, and Website content',
    },
  ],
  costComparison: {
    title: 'Subscription Cost Over 1 to 12 Months (Including Lifetime Break-Even)',
    subtitle:
      'At $49 one-time, Video Saver for Skool Lifetime Pro pays for itself in under 2 months compared with $37/month ($74 after two months) and saves ~$280 in Year 1 versus serp.co’s discounted annual rate.',
    ourOptionId: 'vs-lifetime',
    competitorOptionId: 'serp-monthly',
    options: [
      {
        id: 'vs-lifetime',
        name: 'Video Saver Lifetime Pro',
        sublabel: 'One-time payment',
        badge: 'Best Long-Term Value',
        rateLabel: '$49 one-time',
        isOurs: true,
        isPrimary: true,
        costs: { 1: 49, 3: 49, 6: 49, 12: 49 },
        notes: {
          1: 'One-time',
          3: 'Saves $62 vs serp.co',
          6: 'Saves $173 vs serp.co',
          12: 'Saves $395 vs serp.co',
        },
      },
      {
        id: 'vs-monthly',
        name: 'Video Saver Monthly',
        sublabel: 'Cancel anytime',
        rateLabel: '$25/mo',
        isOurs: true,
        costs: { 1: 25, 3: 75, 6: 150, 12: 300 },
        notes: {
          1: 'Saves $12 vs serp.co',
          12: 'Saves $144/yr vs serp.co',
        },
      },
      {
        id: 'serp-monthly',
        name: 'Downloader for Skool Monthly',
        sublabel: 'SERP App Premium',
        rateLabel: '$37/mo',
        costs: { 1: 37, 3: 111, 6: 222, 12: 444 },
        notes: {
          12: 'Annual toggle saves $115 (~$329/yr)',
        },
      },
      {
        id: 'serp-annual',
        name: 'Downloader for Skool Annual',
        sublabel: 'Implied ($444 − $115)',
        rateLabel: '~$329/yr upfront',
        costs: { 1: 329, 3: 329, 6: 329, 12: 329 },
        notes: {
          1: 'Billed yearly upfront',
          12: '~$280 more than $49 Lifetime',
        },
      },
    ],
    footnote:
      'Checked 13 December 2026 on skoolvideosaver.com and serp.store checkout. SERP also sells an all-apps bundle at $79/month or $879/year.',
  },
  highlightSection: {
    kind: 'split-cards',
    title: 'YouTube Embeds, Trial Friction & Refund Protection',
    subtitle:
      'Beyond the $12/month price gap, three practical differences determine how smoothly each extension handles real Skool classrooms.',
    items: [
      {
        eyebrow: 'Video Saver for Skool',
        title: 'Standard CWS YouTube Support & 7-Day Monthly Refund',
        tone: 'ours',
        summary:
          'Everything works from one Chrome Web Store install without sideloading ZIPs or verifying an email OTP first.',
        points: [
          'Detects and saves unlisted YouTube coaching calls and Q&A replays inside the standard Chrome Web Store extension',
          '5 free downloads per month right after installation—no email address, OTP code, or credit card upfront',
          '7-day no-questions-asked refund policy on Standard Monthly ($25/mo) via hello@skoolvideosaver.com (Lifetime Pro is non-refundable—test free first)',
        ],
      },
      {
        eyebrow: 'Downloader for Skool · serp.co',
        title: 'Off-Store GitHub ZIP for YouTube & All Sales Final',
        tone: 'warn',
        summary:
          'Store builds omit YouTube and enforce strict non-refundable billing terms on checkout.',
        points: [
          'Chrome Web Store listing omits YouTube; vendor pages state YouTube embeds "need the full version" via manual GitHub ZIP install',
          'Paired Bulk Downloader for Skool (1.6★ across 9 reviews, v4.0.35) explicitly skips YouTube videos during bulk backups',
          '3 free downloads/week require email OTP verification first, and apps.serp.co/refund-policy (April 2026) states "All sales are final"',
        ],
      },
    ],
    calloutBanner: {
      title: 'Looking for the full 4-listing SERP ecosystem audit?',
      body: 'This page compares Video Saver for Skool against Downloader for Skool head to head. Read our deep dive covering all 4 SERP-linked Chrome Web Store listings (including skoolvideodownload.com redirecting to apps.serp.co/skool-video-downloader?via=rako and Lesson Saver), the proprietary GitHub license inspection, and live public CWS reviews.',
      linkLabel: 'Read SERP Ecosystem Audit →',
      linkHref: '/blog/skoolvideosaver-vs-serp-skool-video-download',
    },
  },
  chooseOurs: [
    'You want a lower monthly price ($25/mo vs $37/mo) or a $49 one-time Lifetime Pro license with no recurring renewal.',
    'Your Skool classrooms embed unlisted YouTube replays and you want YouTube downloads inside the standard Chrome Web Store extension.',
    'You prefer 5 free downloads per month with zero upfront email OTP sign-in or credit card.',
    'You want a published 7-day no-questions-asked refund policy on your monthly subscription ($25/mo) before paying.',
  ],
  chooseTheirs: [
    'You already subscribe to a SERP Apps bundle ($79/mo or $879/yr) where Skool tools are included.',
    'You specifically want the 3-concurrent download queue or paired Bulk Downloader for non-YouTube classrooms.',
    'You only need 1–3 non-YouTube lessons per week on a weekly resetting free allowance and do not mind email OTP sign-in or sideloading a GitHub ZIP for YouTube.',
  ],
  crossLinks: [
    {
      label: 'SERP Skool Video Downloader (Full 4-Listing Audit)',
      href: '/blog/skoolvideosaver-vs-serp-skool-video-download',
      desc: 'All 4 SERP-linked Chrome Web Store listings, redirect chains, public CWS review trail, and GitHub license inspection.',
      tag: 'Ecosystem Audit',
    },
    {
      label: 'Video Saver for Skool vs Skool Backup',
      href: '/blog/video-saver-for-skool-vs-skool-backup',
      desc: 'Compare YouTube MP4 support and 7-day Monthly refunds against $9.99/mo whole-course Markdown archiving.',
      tag: 'Head-to-Head',
    },
    {
      label: 'All 10+ Skool Video Downloader Alternatives',
      href: '/blog/skool-video-downloader-alternatives',
      desc: 'Interactive side-by-side matrix covering every verified Chrome Web Store extension, off-store tool, and CLI option.',
      tag: 'Full Market Matrix',
    },
  ],
  faqs: [
    {
      q: 'How much do you save with Video Saver for Skool vs Downloader for Skool?',
      a: 'On monthly billing, you save $12/month ($25/mo vs $37/mo, or $144/year). With Video Saver for Skool’s $49 one-time Lifetime Pro license, you save $62 over 3 months and $395 over 12 months compared with $37/month.',
    },
    {
      q: 'Does Downloader for Skool offer a refund or one-time lifetime plan?',
      a: 'No. As checked on 13 December 2026, apps.serp.co/refund-policy states that all sales are final with no refunds, and neither the Chrome Web Store listing nor serp.store checkout offers a one-time lifetime plan (only monthly at $37/mo, yearly, or the $79/mo SERP bundle).',
    },
    {
      q: 'Which is better if my Skool course uses unlisted YouTube videos?',
      a: 'Video Saver for Skool supports YouTube embeds directly in its Chrome Web Store extension. Downloader for Skool’s CWS listing omits YouTube, and its vendor site states that YouTube embeds require downloading the separate full ZIP build from GitHub.',
    },
    {
      q: 'Are the two extensions made by the same developer?',
      a: 'No. Downloader for Skool is published by serp.co (help@serp.co). Video Saver for Skool is an independent product built by Pasindu Piumal (Foundry One LLC).',
    },
    {
      q: 'Do either of these extensions work on mobile phones?',
      a: 'No. Both are desktop browser extensions; save MP4 files on Windows, macOS, or Linux, then transfer them to your phone or tablet.',
    },
  ],
  primarySources: [
    {
      label: 'Downloader for Skool on Chrome Web Store',
      url: 'https://chromewebstore.google.com/detail/adjbknblejbhfmcefnhgkdboanoboimj',
    },
    {
      label: 'Bulk Downloader for Skool on Chrome Web Store',
      url: 'https://chromewebstore.google.com/detail/nllaldlnaeddjgoaboodnelelhilpbli',
    },
    {
      label: 'SERP Skool Video Downloader Product Page',
      url: 'https://apps.serp.co/skool-video-downloader',
    },
    {
      label: 'SERP Apps Refund Policy',
      url: 'https://apps.serp.co/refund-policy',
    },
    {
      label: 'serpapps/skool-downloader on GitHub',
      url: 'https://github.com/serpapps/skool-downloader',
    },
    {
      label: 'Video Saver for Skool on Chrome Web Store',
      url: 'https://chromewebstore.google.com/detail/elgolnjjeieninahlmogcoijmmmobdca',
    },
  ],
  demoVideo: true,
};

export const vsSkoolBackup: VsPageData = {
  slug: 'video-saver-for-skool-vs-skool-backup',
  title: 'Video Saver for Skool vs Skool Backup: Comparison (2026)',
  competitorName: 'Skool Backup',
  competitorDomain: 'downloadskoolvideos.com',
  competitorTagline:
    'Video Saver for Skool downloads all 5 players including YouTube across Chrome, Edge, Brave, and Opera (7-day refund on Monthly; Lifetime Pro non-refundable); Skool Backup offers Chrome-only whole-course Markdown folders from $9.99/month but leaves YouTube lessons as links.',
  oursColHeader: 'Video Saver for Skool',
  theirsColHeader: 'Skool Backup (downloadskoolvideos.com)',
  updatedLabel: '13 Dec 2026',
  updatedIso: '2026-12-13',
  publishedLabel: '13 Dec 2026',
  publishedIso: '2026-12-13',
  disclosure:
    'We build Video Saver for Skool (Pasindu Piumal / Foundry One LLC), so we have a commercial interest in this comparison. Every fact about Skool Backup (Skool Video Downloader – Bulk Course Backup to MP4, published by NextGen Apps) comes directly from its live Chrome Web Store listing and downloadskoolvideos.com checked on 13 December 2026. Where Skool Backup wins—its $9.99/month price, whole-course Markdown + attachment archiving, and 3-device lifetime license—we state that plainly.',
  verdictHeadline: 'Executive Verdict at a Glance',
  verdictSubtext:
    'Both process video locally with zero upfront sign-in. Your decision comes down to YouTube MP4 downloads, browser choice, refund window, and whole-course folder export.',
  ourCard: {
    eyebrow: 'Video Saver for Skool',
    name: 'Video Saver for Skool',
    tagline: 'All 5 players incl. YouTube MP4 · Multi-browser · 7-day Monthly refund',
    badge: 'Our Extension',
    isOurs: true,
    priceHighlight: '$25/mo or $49 one-time',
    priceSubtext: 'Lifetime Pro (non-refundable) · v2.3.3 (1K users)',
    freeTier: '5 free / month (no sign-in)',
    refundPolicy: '7-day on Monthly · no refunds on Lifetime',
    youtubeSupport: 'Yes (MP4 downloads)',
    bullets: [
      'Downloads YouTube embeds directly as MP4 files alongside Skool native (Mux), Loom, Vimeo, and Wistia',
      'Works across Chrome, Edge, Brave, and Opera on Windows, macOS, and Linux',
      '7-day unconditional refund on Standard Monthly ($25/mo); Lifetime Pro ($49 one-time) is non-refundable',
      '$49 one-time Lifetime Pro matches Skool Backup’s $49.99 lifetime tier while covering YouTube replays',
    ],
    ctaLabel: 'Add to Chrome — 5 free downloads per month',
    ctaHref: CHROME_STORE_URL,
    secondaryCtaLabel: 'View $49 Lifetime Pro pricing →',
    secondaryCtaHref: '/#pricing',
    externalCta: true,
  },
  theirCard: {
    eyebrow: 'Competitor · NextGen Apps',
    name: 'Skool Backup',
    tagline: '5.0★ (7 ratings, 537 users, v0.1.18)',
    badge: 'Bulk Markdown Folders',
    priceHighlight: '$9.99/mo or $49.99 lifetime',
    priceSubtext: 'Founder launch lifetime covers up to 3 devices',
    freeTier: '5 backups / rolling week',
    refundPolicy: '24h / 5-lesson max window',
    youtubeSupport: 'No (.link.md files only)',
    bullets: [
      'Whole-course bulk export creates numbered module folders, COURSE.md, manifest.json, Markdown notes, and attachments',
      '5 full lesson backups every rolling week with no signup, email, or credit card required',
      'Cheaper for 1–4 month short-term backups ($9.99/mo vs $25/mo) and 3-device lifetime license ($49.99)',
      'Chrome-only (File System Access API), does not download YouTube videos, and caps discretionary refunds at 24 hours / 5 lessons',
    ],
  },
  quickTakeaways: [
    {
      label: 'Free Plan',
      value: '5/mo (ours) vs 5/wk backups',
      note: 'Neither requires an email wall or credit card upfront',
    },
    {
      label: 'YouTube Embeds',
      value: 'MP4 download vs .link.md only',
      note: 'Skool Backup does not download YouTube video files',
    },
    {
      label: 'Browser Support',
      value: '4 Chromium browsers vs Chrome',
      note: 'Skool Backup relies on Chrome’s File System Access API',
    },
    {
      label: 'Refund Policy',
      value: '7-day (Monthly) vs 24h / 5 lessons',
      note: 'Lifetime Pro is non-refundable; Skool Backup caps refunds at 24h',
    },
  ],
  featureRows: [
    {
      label: 'Publisher / Trader Status',
      ours: 'Pasindu Piumal / Foundry One LLC',
      theirs: 'NextGen Apps (shraey96@gmail.com, non-trader)',
    },
    {
      label: 'Chrome Web Store Rating',
      ours: '5.0★ (1 rating, 1K users, v2.3.3)',
      theirs: '5.0★ (7 ratings, 537 users, v0.1.18)',
    },
    {
      label: 'Last Extension Update',
      ours: 'December 4, 2026',
      theirs: 'December 11, 2026',
    },
    {
      label: 'Supported Browsers',
      ours: 'Chrome, Edge, Brave, Opera (Windows, macOS, Linux)',
      theirs: 'Chrome only (Firefox & Safari unsupported per vendor FAQ)',
      oursStatus: 'yes',
      theirsStatus: 'warn',
    },
    {
      label: 'Free Allowance',
      ours: '5 free downloads per month (no card or sign-in)',
      theirs: '5 full lesson backups per rolling week (no signup)',
    },
    {
      label: 'Monthly Price',
      ours: '$25/month (Standard Monthly)',
      theirs: '$9.99/month (unlocks whole-course bulk export)',
    },
    {
      label: 'Lifetime Price',
      ours: '$49 one-time (Lifetime Pro early-bird)',
      theirs: '$49.99 one-time (founder launch, up to 3 devices)',
      oursStatus: 'yes',
      theirsStatus: 'yes',
    },
    {
      label: 'Refund Policy',
      ours: '7-day no-questions-asked on Monthly; no refunds on Lifetime Pro',
      theirs: '24-hour / 5-lesson max window (or proof-gated tech refund)',
      oursStatus: 'yes',
      theirsStatus: 'warn',
    },
    {
      label: 'Skool Native (Mux), Loom, Vimeo, Wistia',
      ours: 'Yes (MP4)',
      theirs: 'Yes (MP4, including unlisted/domain-restricted Vimeo)',
      oursStatus: 'yes',
      theirsStatus: 'yes',
    },
    {
      label: 'YouTube Embeds',
      ours: 'Yes (downloaded as MP4)',
      theirs: 'No (saved as .link.md link files only)',
      oursStatus: 'yes',
      theirsStatus: 'no',
    },
    {
      label: 'Download Workflow',
      ours: '1-click per-lesson MP4 download',
      theirs: 'Whole-course tree export (modules, Markdown, attachments, checkpoint resume)',
    },
    {
      label: 'Processing & Privacy',
      ours: '100% local in browser; random device ID / paid login',
      theirs: 'Local in Chrome via File System Access API; Authentication information',
    },
  ],
  costComparison: {
    title: 'Cost & Break-Even Math: $9.99/mo vs $25/mo and $49 Lifetime',
    subtitle:
      'Skool Backup costs less for 1 to 4 months on monthly billing ($9.99/mo). At 5+ months or permanent access, Video Saver Lifetime Pro ($49) and Skool Backup Lifetime ($49.99) sit within $0.99 of each other.',
    ourOptionId: 'vs-lifetime',
    competitorOptionId: 'sb-monthly',
    options: [
      {
        id: 'vs-lifetime',
        name: 'Video Saver Lifetime Pro',
        sublabel: 'All 5 players incl. YouTube',
        badge: 'Breaks Even Month 5',
        rateLabel: '$49 one-time',
        isOurs: true,
        isPrimary: true,
        costs: { 1: 49, 3: 49, 6: 49, 12: 49 },
        notes: {
          6: 'Saves $10.94 vs $9.99/mo',
          12: 'Saves $70.88 vs $9.99/mo',
        },
      },
      {
        id: 'vs-monthly',
        name: 'Video Saver Monthly',
        sublabel: 'Cancel anytime',
        rateLabel: '$25/mo',
        isOurs: true,
        costs: { 1: 25, 3: 75, 6: 150, 12: 300 },
      },
      {
        id: 'sb-monthly',
        name: 'Skool Backup Monthly',
        sublabel: 'Chrome-only · no YouTube MP4',
        rateLabel: '$9.99/mo',
        costs: { 1: 9.99, 3: 29.97, 6: 59.94, 12: 119.88 },
        notes: {
          1: 'Cheapest 1-month non-YT backup',
          3: 'Under $30 for 3 months',
        },
      },
      {
        id: 'sb-lifetime',
        name: 'Skool Backup Lifetime',
        sublabel: 'Up to 3 devices · no YouTube MP4',
        rateLabel: '$49.99 one-time',
        costs: { 1: 49.99, 3: 49.99, 6: 49.99, 12: 49.99 },
        notes: {
          12: '$0.99 more than Video Saver Lifetime',
        },
      },
    ],
    footnote:
      'Checked 13 December 2026 on skoolvideosaver.com and downloadskoolvideos.com. Both lifetime tiers break even against Skool Backup’s $9.99/mo plan at month 5 ($49.95).',
  },
  highlightSection: {
    kind: 'split-cards',
    title: 'YouTube MP4 & 7-Day Protection vs Whole-Course Markdown Archiving',
    subtitle:
      'The sharpest workflow trade-off is whether you need YouTube replays saved as actual MP4s or prefer automated module folders on Chrome.',
    items: [
      {
        eyebrow: 'Where Video Saver for Skool Leads',
        title: 'All 5 Players incl. YouTube, Multi-Browser & 7-Day Monthly Refund',
        tone: 'ours',
        summary:
          'Built for mixed Skool communities where weekly coaching calls live on unlisted YouTube alongside native Mux, Loom, Vimeo, and Wistia.',
        points: [
          'Downloads YouTube embeds as real local MP4 files instead of leaving .link.md shortcuts that break if access changes',
          'Runs on Chrome, Edge, Brave, and Opera across Windows, macOS, and Linux (mature v2.3.3 release, 1K CWS users)',
          '7-day no-questions-asked refund window on Standard Monthly ($25/mo) with no 5-lesson cap (Lifetime Pro is non-refundable—test with 5 free downloads first)',
        ],
      },
      {
        eyebrow: 'Where Skool Backup Leads',
        title: 'Whole-Course Folders, Markdown Notes & 3-Device Lifetime',
        tone: 'neutral',
        summary:
          'Purpose-built for Google Chrome users who want full-classroom Markdown + attachment backups on non-YouTube courses.',
        points: [
          'Enumerates the course tree automatically into numbered folders with COURSE.md, manifest.json, Markdown notes, attachments, and checkpointed resume',
          '5 full lesson backups per rolling week (~20/month) free with no signup, plus $9.99/mo or $49.99 3-device lifetime',
          'Limitations to note: Chrome-only (File System Access API), v0.1.18 early build, skips YouTube MP4s, and limits discretionary refunds to 24 hours / 5 lessons',
        ],
      },
    ],
  },
  chooseOurs: [
    'Your Skool classroom or community posts include YouTube embeds that you need saved offline as actual MP4 files.',
    'You use Edge, Brave, or Opera (or Chrome) and prefer a fast 1-click per-lesson workflow.',
    'You want a 7-day unconditional refund window on Standard Monthly ($25/mo) while archiving a course before your membership expires.',
  ],
  chooseTheirs: [
    'You use Google Chrome on desktop and want automated whole-course folder backups (Markdown notes, attachments, and MP4s) without opening every lesson.',
    'Your courses use only Skool native (Mux), Loom, Vimeo, or Wistia and do not rely on YouTube embeds.',
    'You want a $9.99/month short-term plan or a $49.99 lifetime license covering up to 3 devices.',
  ],
  crossLinks: [
    {
      label: 'Video Saver for Skool vs Keep My Course',
      href: '/blog/video-saver-for-skool-vs-keep-my-course',
      desc: 'Compare YouTube MP4 downloads and 7-day Monthly refunds against free forever transcripts and Firefox support.',
      tag: 'Head-to-Head',
    },
    {
      label: 'Video Saver for Skool vs skoolHarbor',
      href: '/blog/video-saver-for-skool-vs-skoolharbor',
      desc: 'Compare $49 Lifetime Pro and YouTube support against skoolHarbor’s $7.99/mo multi-page queue.',
      tag: 'Head-to-Head',
    },
    {
      label: 'All 10+ Skool Video Downloader Alternatives',
      href: '/blog/skool-video-downloader-alternatives',
      desc: 'Filter every verified Skool downloader side by side on YouTube support, pricing, and refund rules.',
      tag: 'Full Market Matrix',
    },
  ],
  faqs: [
    {
      q: 'Does Skool Backup download YouTube videos embedded in Skool?',
      a: 'No. Per Skool Backup’s official documentation (checked 13 December 2026), YouTube lessons are not downloaded as MP4 files and are instead saved as .link.md links inside the exported course manifest. Video Saver for Skool downloads YouTube embeds directly as MP4 files.',
    },
    {
      q: 'Which is cheaper: Video Saver for Skool or Skool Backup?',
      a: 'For a 1-to-4-month backup, Skool Backup is cheaper at $9.99/month compared with Video Saver for Skool’s $25/month plan. For long-term use, both lifetime licenses are nearly identical in price: $49 one-time for Video Saver for Skool Lifetime Pro versus $49.99 one-time for Skool Backup Lifetime (up to 3 devices).',
    },
    {
      q: 'Can I use Skool Backup on Brave, Edge, or Firefox?',
      a: 'Skool Backup’s FAQ states it is built specifically for Google Chrome using the File System Access API and does not support Firefox or Safari. Video Saver for Skool supports Chrome, Edge, Brave, and Opera on Windows, macOS, and Linux.',
    },
    {
      q: 'How do the refund policies compare?',
      a: 'Video Saver for Skool offers a 7-day no-questions-asked refund policy on Standard Monthly ($25/month), while Lifetime Pro ($49 one-time) is non-refundable (test with the 5 free downloads per month first). Skool Backup limits change-of-mind refunds to within 24 hours of purchase and no more than 5 saved lessons (and before finishing a whole-course export), with technical refunds requiring a screenshot, manifest.json, and classroom URL.',
    },
    {
      q: 'Which has the better free plan?',
      a: 'Video Saver for Skool gives you 5 free downloads per month with no sign-in upfront across all 5 supported players including YouTube. Skool Backup gives you 5 full lesson backups per rolling week with no signup, including Markdown text and attachments, on non-YouTube lessons.',
    },
  ],
  primarySources: [
    {
      label: 'Skool Backup on Chrome Web Store',
      url: 'https://chromewebstore.google.com/detail/ecgcpbebclgdbgoloomppbeggfnnkklb',
    },
    {
      label: 'Skool Backup Official Site',
      url: 'https://downloadskoolvideos.com/',
    },
    {
      label: 'Skool Backup Refund Policy',
      url: 'https://downloadskoolvideos.com/refunds',
    },
    {
      label: 'Video Saver for Skool on Chrome Web Store',
      url: 'https://chromewebstore.google.com/detail/elgolnjjeieninahlmogcoijmmmobdca',
    },
  ],
  demoVideo: true,
};

export const vsKeepMyCourse: VsPageData = {
  slug: 'video-saver-for-skool-vs-keep-my-course',
  title: 'Video Saver for Skool vs Keep My Course: Comparison (2026)',
  competitorName: 'Keep My Course',
  competitorDomain: 'keepmycourse.online',
  competitorTagline:
    'Video Saver for Skool covers YouTube MP4 downloads, resetting monthly free downloads, and 7-day refunds on Monthly (Lifetime Pro non-refundable); Keep My Course offers free forever searchable transcripts, Firefox support, and a $29.99 launch Gumroad deal.',
  oursColHeader: 'Video Saver for Skool',
  theirsColHeader: 'Keep My Course (keepmycourse.online)',
  updatedLabel: '13 Dec 2026',
  updatedIso: '2026-12-13',
  publishedLabel: '13 Dec 2026',
  publishedIso: '2026-12-13',
  disclosure:
    'We build Video Saver for Skool (Pasindu Piumal / Foundry One LLC), so take our framing with healthy skepticism. Every metric below for Keep My Course (Skool Video Downloader & Transcript, published by UK-registered The Mak House Ltd) comes directly from its live Chrome Web Store listing, Firefox Add-ons listing, and keepmycourse.online checked on 13 December 2026. Keep My Course has real strengths in free searchable transcripts/chapters, Firefox support, and its $29.99 launch deal.',
  verdictHeadline: 'Executive Verdict at a Glance',
  verdictSubtext:
    'Both process videos locally in your browser from named business entities. Compare YouTube coverage, free tier resets, transcript exports, and refund rules below.',
  ourCard: {
    eyebrow: 'Video Saver for Skool',
    name: 'Video Saver for Skool',
    tagline: 'YouTube MP4 included · 5 free/month · 7-day Monthly refund',
    badge: 'Our Extension',
    isOurs: true,
    priceHighlight: '$25/mo or $49 one-time',
    priceSubtext: 'Account-based login · 5.0★ (1 rating, 1K users)',
    freeTier: '5 free / month (resets)',
    refundPolicy: '7-day on Monthly · no refunds on Lifetime',
    youtubeSupport: 'Yes (MP4 downloads)',
    bullets: [
      'Downloads YouTube embeds as MP4 files alongside Skool native (Mux), Loom, Vimeo, and Wistia',
      '5 free downloads per month replenish every month with zero credit card or login upfront',
      'Flexible $25 single-month backup option (7-day refund) or $49 one-time Lifetime Pro (non-refundable) tied to your account login',
      '7-day no-questions-asked refund policy on Standard Monthly (hello@skoolvideosaver.com)',
    ],
    ctaLabel: 'Add to Chrome — 5 free downloads per month',
    ctaHref: CHROME_STORE_URL,
    secondaryCtaLabel: 'View $49 Lifetime Pro pricing →',
    secondaryCtaHref: '/#pricing',
    externalCta: true,
  },
  theirCard: {
    eyebrow: 'Competitor · The Mak House Ltd (UK)',
    name: 'Keep My Course',
    tagline: '3.4★ (5 ratings, 262 users, v1.3.1)',
    badge: 'Free Transcripts + Firefox',
    priceHighlight: '$29.99 launch ($59.99 reg.)',
    priceSubtext: '+$10 (+$20 reg.) Course Bundle · Gumroad one-time only',
    freeTier: '5 total + free transcripts',
    refundPolicy: 'Broken-tool only (no change of mind)',
    youtubeSupport: 'No (links page only)',
    bullets: [
      'Searchable transcripts, keyword search, and auto-chapters (.txt/.srt export for captioned videos) are free forever',
      'Official Firefox Add-ons extension alongside Chromium browsers, plus public source on GitHub',
      '50%-off launch deal ($29.99 base, $39.99 with Course Bundle) undercuts $49 Lifetime while launch pricing lasts',
      'Does not download YouTube MP4s, caps free MP4s at 5 total, locks licenses to 1 browser, and excludes change-of-mind refunds',
    ],
  },
  quickTakeaways: [
    {
      label: 'Free Plan',
      value: '5/mo resets vs 5 total + text',
      note: 'Keep My Course transcripts/chapters stay free forever',
    },
    {
      label: 'YouTube Embeds',
      value: 'MP4 download vs links only',
      note: 'Keep My Course does not download YouTube videos',
    },
    {
      label: 'Pricing Structure',
      value: '$25/mo or $49 vs $29.99–$39.99',
      note: 'Keep My Course regular price is $59.99 ($79.99 w/ Bundle)',
    },
    {
      label: 'Refund Policy',
      value: '7-day (Monthly) vs broken-tool',
      note: 'Lifetime Pro is non-refundable; Keep My Course excludes change of mind',
    },
  ],
  featureRows: [
    {
      label: 'Publisher / Entity',
      ours: 'Pasindu Piumal / Foundry One LLC',
      theirs: 'The Mak House Ltd (UK Ltd, DUNS 235171684)',
    },
    {
      label: 'Chrome Web Store Rating',
      ours: '5.0★ (1 rating, 1K users, v2.3.3)',
      theirs: '3.4★ (5 ratings, 262 users, v1.3.1)',
    },
    {
      label: 'Last Extension Update',
      ours: 'December 4, 2026',
      theirs: 'December 1, 2026',
    },
    {
      label: 'Supported Browsers',
      ours: 'Chrome, Edge, Brave, Opera',
      theirs: 'Chrome, Edge, Brave, Opera, and Firefox',
      oursStatus: 'neutral',
      theirsStatus: 'yes',
    },
    {
      label: 'Free Tier',
      ours: '5 free downloads per month (resets, no sign-in)',
      theirs: '5 total video downloads (one-time) + free forever transcripts & chapters',
    },
    {
      label: 'Monthly Subscription',
      ours: '$25/month (Standard Monthly, cancel anytime)',
      theirs: 'None (one-time Gumroad purchase only)',
    },
    {
      label: 'One-Time Lifetime Price',
      ours: '$49 one-time (Lifetime Pro early-bird)',
      theirs: '$29.99 launch ($59.99 regular); +$10 (+$20 regular) Course Bundle',
    },
    {
      label: 'License Portability',
      ours: 'Account-based login across installs',
      theirs: '1 browser license (moving computers requires emailing support@keepmycourse.online)',
      oursStatus: 'yes',
      theirsStatus: 'warn',
    },
    {
      label: 'Refund Policy',
      ours: '7-day no-questions-asked on Monthly; no refunds on Lifetime Pro',
      theirs: '7-day broken-tool / billing-error only (no change-of-mind refunds)',
      oursStatus: 'yes',
      theirsStatus: 'warn',
    },
    {
      label: 'Skool Native (Mux), Loom, Vimeo, Wistia',
      ours: 'Yes (MP4)',
      theirs: 'Yes (MP4)',
      oursStatus: 'yes',
      theirsStatus: 'yes',
    },
    {
      label: 'YouTube Embeds',
      ours: 'Yes (downloaded as MP4)',
      theirs: 'No (Course Bundle saves YouTube lessons as a page of links)',
      oursStatus: 'yes',
      theirsStatus: 'no',
    },
    {
      label: 'Transcripts & Bulk Export',
      ours: 'Focused single-lesson 1-click MP4 download',
      theirs: 'Searchable transcripts, auto-chapters (.txt/.srt), optional Course Bundle add-on',
    },
    {
      label: 'Processing & Privacy',
      ours: '100% local in browser; device ID / account login',
      theirs: 'Local in browser (nothing uploaded, no tracking); Gumroad license check',
    },
  ],
  highlightSection: {
    kind: 'split-cards',
    title: 'YouTube MP4 & Monthly Refund Flexibility vs Free Transcripts & Firefox',
    subtitle:
      'Compare launch vs regular pricing ($29.99/$39.99 launch vs $59.99/$79.99 regular), browser portability, and refund protections side by side.',
    items: [
      {
        eyebrow: 'Video Saver for Skool',
        title: 'YouTube MP4s, Resetting Free Plan & Account Portability',
        tone: 'ours',
        summary:
          'Designed for learners who need every embedded video saved as MP4—including unlisted YouTube replays—with 5 resetting free downloads/month and a 7-day refund on Monthly.',
        points: [
          'Saves YouTube embeds directly as MP4 alongside native Mux, Loom, Vimeo, and Wistia',
          '5 free downloads every month rather than a one-time 5-download cap, plus a $25 single-month option',
          'Account login avoids single-browser lockouts when switching devices; Standard Monthly ($25/mo) includes a 7-day unconditional refund (Lifetime Pro is non-refundable)',
          'Cheaper than Keep My Course once Keep My Course returns to its $59.99 regular ($79.99 with Course Bundle) pricing',
        ],
      },
      {
        eyebrow: 'Keep My Course · keepmycourse.online',
        title: 'Free Transcripts, Firefox Add-on & $29.99 Launch Deal',
        tone: 'neutral',
        summary:
          'Strong fit for Firefox users or note-takers archiving non-YouTube lessons who value searchable transcripts.',
        points: [
          'Free forever searchable transcripts, keyword search, and auto-chapters (.txt and .srt export where captions exist)',
          'Official Firefox Add-ons support plus public source repository (yasir926/skool-video-downloader)',
          '$29.99 launch lifetime ($39.99 with Course Bundle) saves $9.01–$19.01 upfront versus $49 Lifetime Pro while launch pricing holds',
          'Trade-offs: no YouTube MP4 downloads, 3.4★ CWS rating (5 ratings), 1-browser key lock, and no change-of-mind refunds',
        ],
      },
    ],
  },
  chooseOurs: [
    'Your courses or weekly coaching calls use YouTube embeds that you need saved as offline MP4 files.',
    'You want 5 free downloads every month instead of a one-time 5-download limit, or a $25 single-month backup option.',
    'You want a 7-day unconditional refund on Standard Monthly ($25/mo), portable account login, and a 5.0★ (1K-user) Chromium extension.',
  ],
  chooseTheirs: [
    'You primarily want free searchable video transcripts, auto-chapters, and .txt/.srt subtitle exports.',
    'You browse Skool on Firefox or want the $29.99 / $39.99 launch deal while it lasts.',
    'Your Skool classrooms use only Mux, Loom, Vimeo, or Wistia (no YouTube replays) and you accept single-browser key licensing and broken-tool-only refunds.',
  ],
  crossLinks: [
    {
      label: 'Video Saver for Skool vs Skool Backup',
      href: '/blog/video-saver-for-skool-vs-skool-backup',
      desc: 'Compare whole-course Markdown folder archiving and $9.99/mo pricing against YouTube MP4 downloads.',
      tag: 'Head-to-Head',
    },
    {
      label: 'Video Saver for Skool vs Downloader for Skool',
      href: '/blog/video-saver-for-skool-vs-downloader-for-skool',
      desc: 'Compare $25/mo (7-day refund) & $49 lifetime against serp.co’s $37/mo all-sales-final subscription.',
      tag: 'Head-to-Head',
    },
    {
      label: 'All 10+ Skool Video Downloader Alternatives',
      href: '/blog/skool-video-downloader-alternatives',
      desc: 'Full side-by-side matrix comparing every verified extension and CLI downloader for Skool.',
      tag: 'Full Market Matrix',
    },
  ],
  faqs: [
    {
      q: 'Does Keep My Course download YouTube videos in Skool?',
      a: 'No. Keep My Course’s documentation (checked 13 December 2026) states that YouTube lessons are not downloaded as MP4 files; its Course Bundle saves YouTube lessons as a page of links. Video Saver for Skool downloads YouTube embeds as MP4 files.',
    },
    {
      q: 'Are Keep My Course transcripts really free?',
      a: 'Yes. Keep My Course provides searchable transcripts, keyword search, and automatic chapters (exportable as .txt and .srt where captions exist) free forever, while its free MP4 video download quota is capped at 5 downloads total.',
    },
    {
      q: 'What happens if I change my mind after buying Keep My Course?',
      a: 'Keep My Course’s refund policy (keepmycourse.online/refund/) explicitly excludes change-of-mind refunds and only refunds billing errors or unresolved technical failures reported within 7 days. Video Saver for Skool includes a 7-day no-questions-asked refund policy on Standard Monthly ($25/month), while Lifetime Pro ($49 one-time) is non-refundable—test with the 5 free downloads first.',
    },
    {
      q: 'Which tool supports Firefox?',
      a: 'Keep My Course offers an official Firefox Add-ons extension in addition to Chromium browsers. Video Saver for Skool supports desktop Chromium browsers (Chrome, Edge, Brave, and Opera) and does not support Firefox.',
    },
    {
      q: 'Which is better value over a few months?',
      a: 'If you only need a single-month backup of a course with YouTube embeds, Video Saver for Skool costs $25 for one month with a 7-day refund (versus $29.99–$39.99 launch or $59.99–$79.99 regular for Keep My Course with no monthly tier). If you want permanent access and do not need YouTube downloads, Keep My Course’s $29.99 launch price is lower than Video Saver for Skool’s $49 Lifetime Pro (note: neither one-time tier offers change-of-mind refunds).',
    },
  ],
  primarySources: [
    {
      label: 'Keep My Course on Chrome Web Store',
      url: 'https://chromewebstore.google.com/detail/nnlmfkoececbehonipncpnemnmajinph',
    },
    {
      label: 'Keep My Course Official Site',
      url: 'https://keepmycourse.online/',
    },
    {
      label: 'Keep My Course Refund Policy',
      url: 'https://keepmycourse.online/refund/',
    },
    {
      label: 'Keep My Course on Firefox Add-ons',
      url: 'https://addons.mozilla.org/en-US/firefox/addon/skool-video-downloader-mp4/',
    },
    {
      label: 'Video Saver for Skool on Chrome Web Store',
      url: 'https://chromewebstore.google.com/detail/elgolnjjeieninahlmogcoijmmmobdca',
    },
  ],
  demoVideo: true,
};

export const vsSkoolVideoDownloadTools: VsPageData = {
  slug: 'video-saver-for-skool-vs-skool-video-download-tools',
  title: 'Video Saver for Skool vs Skool Video Download Tools (A5): Comparison',
  competitorName: 'Skool Video Download Tools (A5)',
  competitorDomain: 'allenfive.com',
  competitorTagline:
    'A5 sells a $25 one-time license on allenfive.com with US phone support, but omits its price on the Chrome Web Store, explicitly excludes YouTube videos, and enforces an all-sales-final refund policy.',
  oursColHeader: 'Video Saver for Skool',
  theirsColHeader: 'Skool Video Download Tools (A5)',
  updatedLabel: '13 Dec 2026',
  updatedIso: '2026-12-13',
  publishedLabel: '7 Nov 2026',
  publishedIso: '2026-11-07',
  disclosure:
    'Video Saver for Skool is our own extension (Pasindu Piumal / Foundry One LLC), so read this comparison with that context. Details about Skool Video Download Tools - by A5 (Allen Five Holdings LLC) reflect its live Chrome Web Store listing, allenfive.com/products/a5-skool-video-download-tool/, and allenfive.com/docs/refund/ checked on 13 December 2026. We also highlight A5’s real strengths, including its $25 one-time vendor price and US phone/email support.',
  verdictHeadline: 'Executive Verdict at a Glance',
  verdictSubtext:
    'Both are desktop Chrome extensions with minimal data disclosures and 1K CWS users. The decisive differences are YouTube support, refund risk, and store transparency.',
  ourCard: {
    eyebrow: 'Video Saver for Skool',
    name: 'Video Saver for Skool',
    tagline: 'All 5 players incl. YouTube · 5 free/month · 7-day Monthly refund',
    badge: 'Our Extension',
    isOurs: true,
    priceHighlight: '$25/mo or $49 one-time',
    priceSubtext: 'Published pricing · 5.0★ (1 rating, 1K users, v2.3.3)',
    freeTier: '5 free / month (no sign-in)',
    refundPolicy: '7-day on Monthly · no refunds on Lifetime',
    youtubeSupport: 'Yes (MP4 downloads)',
    bullets: [
      'Downloads unlisted YouTube embeds alongside Skool native (Mux/HLS), Loom, Vimeo, and Wistia',
      '5 free downloads per month (failed downloads do not count) to test every player before paying',
      'Published pricing: $25/mo (7-day no-questions-asked refund) or $49 one-time Lifetime Pro (non-refundable)',
      '100% local in-browser MP4 conversion across Chrome, Edge, Brave, and Opera',
    ],
    ctaLabel: 'Add to Chrome — 5 free downloads per month',
    ctaHref: CHROME_STORE_URL,
    secondaryCtaLabel: 'View $49 Lifetime Pro pricing →',
    secondaryCtaHref: '/#pricing',
    externalCta: true,
  },
  theirCard: {
    eyebrow: 'Competitor · Allen Five Holdings LLC',
    name: 'Skool Video Download Tools (A5)',
    tagline: '4.0★ (10 ratings, 1K users, v2026.11.29.0000)',
    badge: 'No YouTube · No Refunds',
    priceHighlight: '$25 one-time (on site)',
    priceSubtext: 'Price unlisted on CWS · email license key on allenfive.com',
    freeTier: 'Up to 3 downloads',
    refundPolicy: 'All sales are final',
    youtubeSupport: 'No (explicitly excluded)',
    bullets: [
      'Lower $25 USD one-time license on allenfive.com (no subscription) with US phone (+1 603-617-3885) and email support',
      'Registered US trader (Allen Five Holdings LLC) with minimal CWS privacy footprint (Website content)',
      'Explicitly states on allenfive.com: "Due to restrictions, this will not work with YouTube videos"',
      'Caps free use at 3 downloads, omits price on CWS, and enforces an all-sales-final refund policy',
    ],
  },
  quickTakeaways: [
    {
      label: 'Free Downloads',
      value: '5/mo (ours) vs up to 3 (A5)',
      note: 'Enough to test all 5 Skool players before upgrading',
    },
    {
      label: 'YouTube Embeds',
      value: 'Supported vs Explicitly Excluded',
      note: 'allenfive.com states it will not work with YouTube',
    },
    {
      label: 'Pricing & Refunds',
      value: '$25/mo (7d refund) or $49 vs $25',
      note: 'Lifetime Pro & A5 are both non-refundable; A5 omits price on CWS',
    },
    {
      label: 'CWS Ratings',
      value: '5.0★ (1) vs 4.0★ (10)',
      note: 'Both hold 1K users on the Chrome Web Store',
    },
  ],
  featureRows: [
    {
      label: 'Developer / Publisher',
      ours: 'Pasindu Piumal (Foundry One LLC)',
      theirs: 'Allen Five Holdings LLC (US-registered trader)',
    },
    {
      label: 'CWS Rating & Users',
      ours: '5.0★ (1 rating), 1K users, v2.3.3',
      theirs: '4.0★ (10 ratings), 1K users, v2026.11.29.0000',
    },
    {
      label: 'Desktop Compatibility',
      ours: 'Chrome, Edge, Brave, Opera (Windows, macOS, Linux)',
      theirs: 'Chrome / Chromium browsers',
    },
    {
      label: 'Video Hosts',
      ours: 'Skool Native (Mux/HLS), YouTube, Loom, Vimeo, Wistia',
      theirs: 'Skool native, Loom, Vimeo, Wistia (explicitly does not work with YouTube)',
      oursStatus: 'yes',
      theirsStatus: 'no',
    },
    {
      label: 'Free Usage Cap',
      ours: '5 free downloads per month (no sign-in upfront)',
      theirs: 'Up to 3 downloads',
    },
    {
      label: 'Paid Tiers',
      ours: '$25/month or $49 one-time Lifetime Pro',
      theirs: 'Price unlisted on CWS; $25 USD one-time on allenfive.com (email license key)',
    },
    {
      label: 'Refund Policy',
      ours: '7-day no-questions-asked on Monthly; no refunds on Lifetime Pro',
      theirs: 'Unlisted on CWS; All sales are final on allenfive.com/docs/refund/',
      oursStatus: 'yes',
      theirsStatus: 'warn',
    },
    {
      label: 'Where Videos Process',
      ours: '100% locally in your browser',
      theirs: 'CWS says "built-in converter"; vendor site says "saved directly to your device"',
    },
    {
      label: 'Customer Support',
      ours: 'Email (hello@skoolvideosaver.com) and Discord',
      theirs: 'Support hub, email (support@allenfive.com), phone (+1 603-617-3885)',
    },
  ],
  highlightSection: {
    kind: 'split-cards',
    title: 'Price ($49 vs $25) vs YouTube Coverage & Refund Risk',
    subtitle:
      'A5’s $25 one-time vendor license is $24 less than our $49 Lifetime Pro upfront—here is what you give up for that $24 gap.',
    items: [
      {
        eyebrow: 'Video Saver for Skool',
        title: 'YouTube MP4 Support, Upfront Pricing & Zero Refund Risk',
        tone: 'ours',
        summary:
          'Built so you never get stuck when a community hosts weekly coaching calls on unlisted YouTube.',
        points: [
          'Saves YouTube embeds inside Skool classrooms alongside native Mux, Loom, Vimeo, and Wistia',
          '5 free downloads per month let you test every single host on your real courses before spending a dollar',
          'Full pricing ($25/mo with a 7-day unconditional refund, or $49 non-refundable Lifetime Pro) published on skoolvideosaver.com and /pricing.md',
        ],
      },
      {
        eyebrow: 'Skool Video Download Tools (A5)',
        title: 'Lower $25 Price, But No YouTube & All Sales Final',
        tone: 'warn',
        summary:
          'Official disclosures on allenfive.com reveal two critical restrictions absent from the Chrome Web Store summary.',
        points: [
          'allenfive.com explicitly states: "Due to restrictions, this will not work with YouTube videos"',
          'Chrome Web Store listing says "Paid upgrade: unlimited downloads" without printing the $25 price',
          'allenfive.com/docs/refund/ states: "We do not offer refunds on any products or services once a purchase is completed"',
          'Positives: US-registered LLC trader, published phone/email support, and $25 one-time email key for non-YouTube courses',
        ],
      },
    ],
  },
  chooseOurs: [
    'Your Skool communities embed unlisted YouTube videos for coaching calls, Q&As, or guest workshops.',
    'You want 5 free downloads per month to test every video player with zero upfront risk.',
    'You want a 7-day unconditional refund policy on Standard Monthly ($25/mo), or want to test free before buying non-refundable $49 Lifetime Pro.',
  ],
  chooseTheirs: [
    'You strictly only download native Skool, Loom, Vimeo, or Wistia videos and never encounter YouTube embeds.',
    'You verify all 3 of your target lessons work cleanly during A5’s 3-download free trial before paying.',
    'You prefer a $25 one-time email license key with US phone support despite the all-sales-final refund policy.',
  ],
  crossLinks: [
    {
      label: 'Video Saver for Skool vs Skool Backup',
      href: '/blog/video-saver-for-skool-vs-skool-backup',
      desc: 'Compare YouTube MP4 downloads against Skool Backup’s $9.99/mo whole-course folder export.',
      tag: 'Head-to-Head',
    },
    {
      label: 'Video Saver for Skool vs Downloader for Skool',
      href: '/blog/video-saver-for-skool-vs-downloader-for-skool',
      desc: 'Compare $25/mo & $49 Lifetime Pro against serp.co’s $37/mo subscription and no-refund terms.',
      tag: 'Head-to-Head',
    },
    {
      label: 'All 10+ Skool Video Downloader Alternatives',
      href: '/blog/skool-video-downloader-alternatives',
      desc: 'Compare every verified Skool downloader side by side across players, free limits, prices, and refunds.',
      tag: 'Full Market Matrix',
    },
  ],
  faqs: [
    {
      q: 'How much does Skool Video Download Tools (A5) cost?',
      a: 'As checked on 13 December 2026, A5 does not publish its price on its Chrome Web Store listing, but its official product page at allenfive.com sells a $25 USD one-time license (no subscription) after up to 3 free downloads. Video Saver for Skool includes 5 free downloads per month, then costs $25/month or $49 one-time for Lifetime Pro.',
    },
    {
      q: 'Does Skool Video Download Tools (A5) work with YouTube videos on Skool?',
      a: 'No. A5’s official product page on allenfive.com explicitly states: "Due to restrictions, this will not work with YouTube videos." Video Saver for Skool supports YouTube embeds in addition to Skool native (Mux/HLS), Loom, Vimeo, and Wistia.',
    },
    {
      q: 'Does A5 offer refunds if it does not work on my course?',
      a: 'No. As checked on 13 December 2026, allenfive.com/docs/refund/ states that all sales are final and refunds are not offered once a purchase is completed. Video Saver for Skool includes a 7-day no-questions-asked refund policy on Standard Monthly ($25/month), while Lifetime Pro ($49 one-time) is non-refundable (test with the 5 free downloads per month first).',
    },
    {
      q: 'Who builds Video Saver for Skool vs Skool Video Download Tools?',
      a: 'Video Saver for Skool is an independent product built by Pasindu Piumal (Foundry One LLC). Skool Video Download Tools is published by Allen Five Holdings LLC ("A5"). They are unrelated products.',
    },
    {
      q: 'Can I try both extensions before paying?',
      a: 'Yes. Disable one extension in chrome://extensions while testing the other so Download buttons do not overlap, then test your own Skool lessons using each extension’s free allowance.',
    },
  ],
  primarySources: [
    {
      label: 'Skool Video Download Tools (A5) on Chrome Web Store',
      url: 'https://chromewebstore.google.com/detail/mhebdlhipncfhofbgfllklhfgkaojklb',
    },
    {
      label: 'allenfive.com Official Product Page',
      url: 'https://allenfive.com/products/a5-skool-video-download-tool/',
    },
    {
      label: 'allenfive.com Refund Policy',
      url: 'https://allenfive.com/docs/refund/',
    },
    {
      label: 'Video Saver for Skool on Chrome Web Store',
      url: 'https://chromewebstore.google.com/detail/elgolnjjeieninahlmogcoijmmmobdca',
    },
  ],
  demoVideo: true,
};

export const VS_PAGES_BATCH1: Record<string, VsPageData> = {
  [vsDownloaderForSkool.slug]: vsDownloaderForSkool,
  [vsSkoolBackup.slug]: vsSkoolBackup,
  [vsKeepMyCourse.slug]: vsKeepMyCourse,
  [vsSkoolVideoDownloadTools.slug]: vsSkoolVideoDownloadTools,
};
