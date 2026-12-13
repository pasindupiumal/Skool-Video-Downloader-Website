import { CHROME_STORE_URL } from '@/lib/site';
import type { VsPageData } from '../types';

export const vsSkoolHarbor: VsPageData = {
  slug: 'video-saver-for-skool-vs-skoolharbor',
  title: 'Video Saver for Skool vs skoolHarbor: Comparison (2026)',
  competitorName: 'skoolHarbor',
  competitorDomain: 'Chrome Web Store (no standalone site)',
  competitorTagline:
    'skoolHarbor holds a strong 4.8★ rating across 36 reviews with a $7.99/mo multi-page queue, while Video Saver for Skool adds YouTube MP4 downloads, zero-sign-in monthly free trials, a $49 lifetime option, and a 7-day refund policy on Monthly.',
  oursColHeader: 'Video Saver for Skool',
  theirsColHeader: 'skoolHarbor',
  updatedLabel: '13 Dec 2026',
  updatedIso: '2026-12-13',
  publishedLabel: '13 Dec 2026',
  publishedIso: '2026-12-13',
  disclosure:
    'We build Video Saver for Skool (Pasindu Piumal / Foundry One LLC), so read every comparison with that context. All facts about skoolHarbor (skool Harbor: Downloader For Skool, published by Leksautomate) come directly from its live Chrome Web Store listing and linked Blogger privacy policy checked on 13 December 2026. skoolHarbor earns one of the highest multi-review ratings in this category (4.8★ from 36 ratings) alongside $7.99/month pricing and a multi-page selection queue.',
  verdictHeadline: 'Executive Verdict at a Glance',
  verdictSubtext:
    'Both convert HLS streams to MP4 locally in Chrome. Compare multi-review track record and batch queuing against YouTube support, lifetime break-even, and published refund protection.',
  ourCard: {
    eyebrow: 'Video Saver for Skool',
    name: 'Video Saver for Skool',
    tagline: 'YouTube MP4 · $49 lifetime · 7-day Monthly refund · 4 browsers',
    badge: 'Our Extension',
    isOurs: true,
    priceHighlight: '$25/mo or $49 one-time',
    priceSubtext: 'Beats $50/yr & $95.88/yr from Year 1 onward · v2.3.3',
    freeTier: '5 free / month (no sign-in)',
    refundPolicy: '7-day on Monthly · no refunds on Lifetime',
    youtubeSupport: 'Yes (MP4 downloads)',
    bullets: [
      'Explicitly supports YouTube embeds as MP4 downloads alongside Mux, Loom, Vimeo, and Wistia',
      '5 free downloads per month with zero upfront email sign-in or credit card',
      '$49 one-time Lifetime Pro (non-refundable) beats skoolHarbor’s $50/year recurring plan even in Year 1 ($49 vs $100 over 2 years)',
      'Dedicated website (skoolvideosaver.com), 7-day refund on Monthly, active Dec 4, 2026 updates, and Edge/Brave/Opera support',
    ],
    ctaLabel: 'Add to Chrome — 5 free downloads per month',
    ctaHref: CHROME_STORE_URL,
    secondaryCtaLabel: 'View $49 Lifetime Pro pricing →',
    secondaryCtaHref: '/#pricing',
    externalCta: true,
  },
  theirCard: {
    eyebrow: 'Competitor · Leksautomate',
    name: 'skoolHarbor',
    tagline: '4.8★ (36 ratings, 347 users, v1.3.1)',
    badge: 'Multi-Page Queue',
    priceHighlight: '$7.99/mo or $50/year',
    priceSubtext: 'Recurring plans only · no one-time lifetime option',
    freeTier: '3 free (email sign-in)',
    refundPolicy: 'Not stated on CWS',
    youtubeSupport: 'Not named on CWS',
    bullets: [
      'Highest multi-review rating among direct Skool downloaders (4.8★ across 36 CWS reviews)',
      'Multi-page "Select All" / "Download Selected" queue batches videos across lessons and community posts',
      'Economical $7.99/month for 1–6 month non-YouTube backups ($7.99 to $47.94)',
      'Omits YouTube on CWS, requires email sign-in for 3 free tries, lists no refund policy or standalone site, and last updated Oct 21, 2026',
    ],
  },
  quickTakeaways: [
    {
      label: 'Free Trial',
      value: '5/mo no sign-in vs 3 email-gated',
      note: 'skoolHarbor requires email sign-in before testing',
    },
    {
      label: 'Lifetime Break-Even',
      value: '$49 Lifetime vs $50/yr or $95.88/yr',
      note: 'skoolHarbor costs less for 1–6 mo; $49 wins from Year 1',
    },
    {
      label: 'YouTube & Batching',
      value: 'YouTube MP4 vs Multi-page queue',
      note: 'YouTube is not named on skoolHarbor’s CWS listing',
    },
    {
      label: 'Refund & Transparency',
      value: '7-day (Monthly) vs Not stated',
      note: 'Lifetime Pro is non-refundable; skoolHarbor links only a Blogger page',
    },
  ],
  featureRows: [
    {
      label: 'Publisher / Contact',
      ours: 'Pasindu Piumal / Foundry One LLC (hello@skoolvideosaver.com)',
      theirs: 'Leksautomate (leksautomate@gmail.com, non-trader)',
    },
    {
      label: 'Official Website',
      ours: 'skoolvideosaver.com (pricing, docs, support)',
      theirs: 'Not listed (Blogger privacy page only)',
      oursStatus: 'yes',
      theirsStatus: 'warn',
    },
    {
      label: 'Chrome Web Store Rating',
      ours: '5.0★ (1 rating, 1K users, v2.3.3)',
      theirs: '4.8★ (36 ratings, 347 users, v1.3.1)',
    },
    {
      label: 'Last Extension Update',
      ours: 'December 4, 2026',
      theirs: 'October 21, 2026',
    },
    {
      label: 'Supported Browsers',
      ours: 'Chrome, Edge, Brave, Opera (Windows, macOS, Linux)',
      theirs: 'Desktop Chrome (per CWS listing)',
    },
    {
      label: 'Free Tier',
      ours: '5 free downloads per month (no sign-in upfront)',
      theirs: '3 free downloads after email sign-in (no card)',
      oursStatus: 'yes',
      theirsStatus: 'neutral',
    },
    {
      label: 'Subscription Price',
      ours: '$25/month (Standard Monthly)',
      theirs: '$7.99/month or $50/year',
    },
    {
      label: 'One-Time Lifetime Plan',
      ours: '$49 one-time (Lifetime Pro early-bird)',
      theirs: 'None listed on CWS',
      oursStatus: 'yes',
      theirsStatus: 'no',
    },
    {
      label: 'Refund Policy',
      ours: '7-day no-questions-asked on Monthly; no refunds on Lifetime Pro',
      theirs: 'Not stated on CWS listing',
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
      ours: 'Yes (MP4)',
      theirs: 'Not named on CWS listing',
      oursStatus: 'yes',
      theirsStatus: 'warn',
    },
    {
      label: 'Batch / Queue Workflow',
      ours: 'Single-lesson 1-click MP4',
      theirs: 'Multi-page queue (Select All / Download Selected)',
    },
    {
      label: 'Processing & CWS Privacy',
      ours: 'Local in browser; random device ID / account login',
      theirs: 'Local HLS-to-MP4 in Chrome; PII, Financial & payment info, Website content',
    },
  ],
  costComparison: {
    title: 'Pricing & 12-Month Break-Even: $49 Lifetime vs $7.99/mo & $50/yr',
    subtitle:
      'skoolHarbor’s $7.99/month tier is economical for 1 to 6 months ($47.94). From Year 1 onward, Video Saver for Skool’s $49 one-time Lifetime Pro beats both $50/year and $95.88/year ($49 vs $100–$191.76 over 24 months).',
    ourOptionId: 'vs-lifetime',
    competitorOptionId: 'sh-monthly',
    options: [
      {
        id: 'vs-lifetime',
        name: 'Video Saver Lifetime Pro',
        sublabel: 'One-time payment · no renewal',
        badge: 'Wins Year 1+',
        rateLabel: '$49 one-time',
        isOurs: true,
        isPrimary: true,
        costs: { 1: 49, 3: 49, 6: 49, 12: 49 },
        notes: {
          12: 'Saves $46.88 vs $7.99/mo ($49 vs $100 in 2 yrs)',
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
        id: 'sh-monthly',
        name: 'skoolHarbor Monthly',
        sublabel: 'No lifetime plan',
        rateLabel: '$7.99/mo',
        costs: { 1: 7.99, 3: 23.97, 6: 47.94, 12: 95.88 },
        notes: {
          1: 'Lowest 1-month cost',
          6: 'Under $48 for 6 months',
          12: '$191.76 over 24 months',
        },
      },
      {
        id: 'sh-annual',
        name: 'skoolHarbor Annual',
        sublabel: 'Recurring yearly renewal',
        rateLabel: '$50/yr',
        costs: { 1: 50, 3: 50, 6: 50, 12: 50 },
        notes: {
          12: '$100 over 24 months',
        },
      },
    ],
    footnote:
      'Checked 13 December 2026 on skoolvideosaver.com and skoolHarbor’s Chrome Web Store listing. Over 24 months, Video Saver Lifetime Pro remains $49 total versus $100 (skoolHarbor Annual) or $191.76 (skoolHarbor Monthly).',
  },
  highlightSection: {
    kind: 'split-cards',
    title: 'Multi-Review Batch Queue vs YouTube Coverage & Refund Clarity',
    subtitle:
      'Both tools have clear strengths—weigh review count and multi-page queuing against YouTube support, update recency, and vendor disclosures.',
    items: [
      {
        eyebrow: 'skoolHarbor Strengths',
        title: '4.8★ Across 36 Reviews & Multi-Page Selection Queue',
        tone: 'neutral',
        summary:
          'We report Chrome Web Store review counts transparently: skoolHarbor has earned 36 reviews (4.8★ across 347 users) and offers convenient batch queuing.',
        points: [
          'Accumulates detected videos as you browse lessons and community posts so you can click Select All or Download Selected',
          'Low $7.99/month rate stays below $48 across six months for short-term non-YouTube archiving',
          'Key caveats: YouTube is not listed on CWS, 3 free tries require email sign-in, no refund policy or product website is listed, and v1.3.1 has not updated since October 21, 2026',
        ],
      },
      {
        eyebrow: 'Video Saver for Skool Strengths',
        title: 'YouTube MP4s, Zero Sign-In Trial & Full Vendor Transparency',
        tone: 'ours',
        summary:
          'Built by Foundry One LLC with published refund terms, December 2026 updates, and explicit coverage for all 5 Skool players.',
        points: [
          'Explicitly downloads YouTube embeds alongside Skool native (Mux), Loom, Vimeo, and Wistia as local MP4s',
          '5 free downloads per month with zero email sign-in or card upfront; works on Chrome, Edge, Brave, and Opera',
          'Published 7-day no-questions-asked refund on Monthly ($25/mo), dedicated site (skoolvideosaver.com), and $49 one-time Lifetime Pro (non-refundable) with no annual renewals',
        ],
      },
    ],
  },
  chooseOurs: [
    'You need YouTube embeds saved as MP4 files alongside Mux, Loom, Vimeo, and Wistia.',
    'You want 5 free downloads per month with zero upfront email sign-in, or a $49 one-time Lifetime Pro license with no yearly renewal.',
    'You want a published 7-day refund policy on Monthly ($25/mo), active December 2026 updates, and Edge/Brave/Opera support alongside Chrome.',
  ],
  chooseTheirs: [
    'You want a multi-page "Download Selected" queue for batching non-YouTube lessons and community posts.',
    'You only need a downloader for 1 to 6 months at $7.99/month and value an extension with 36 Chrome Web Store reviews (4.8★).',
    'Your Skool courses do not depend on YouTube embeds and you are comfortable without a published refund policy on CWS.',
  ],
  crossLinks: [
    {
      label: 'Video Saver for Skool vs Skool Backup',
      href: '/blog/video-saver-for-skool-vs-skool-backup',
      desc: 'Compare another low-cost batch option ($9.99/mo whole-course Markdown folders) against Video Saver for Skool.',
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
      desc: 'Filter every verified Chrome extension, off-store tool, and CLI option side by side.',
      tag: 'Full Market Matrix',
    },
  ],
  faqs: [
    {
      q: 'Why does skoolHarbor have 36 ratings while Video Saver for Skool has 1?',
      a: 'As of 13 December 2026, skoolHarbor has accumulated 36 Chrome Web Store reviews (4.8★ across 347 users), whereas Video Saver for Skool has 1 rating (5.0★ across 1K users). We report both counts exactly as published on the Chrome Web Store so you can weigh review volume alongside features, refund terms, and pricing.',
    },
    {
      q: 'Does skoolHarbor support YouTube videos embedded in Skool?',
      a: 'YouTube is not listed among supported hosts on skoolHarbor’s Chrome Web Store listing (which names Skool native/Mux, Loom, Vimeo, and Wistia as of 13 December 2026). Video Saver for Skool explicitly supports YouTube embeds as MP4 downloads.',
    },
    {
      q: 'Is skoolHarbor cheaper than Video Saver for Skool?',
      a: 'For 1 to 6 months, skoolHarbor’s $7.99/month plan costs less ($7.99 to $47.94) than Video Saver for Skool’s $25/month plan or $49 one-time Lifetime Pro. Over 12+ months, Video Saver for Skool’s $49 one-time Lifetime Pro is cheaper than skoolHarbor’s $50/year or $95.88/year monthly total because skoolHarbor does not offer a one-time lifetime plan.',
    },
    {
      q: 'Does skoolHarbor publish a refund policy?',
      a: 'No refund policy is stated on skoolHarbor’s Chrome Web Store listing as of 13 December 2026, and it does not link to a standalone product website. Video Saver for Skool publishes a clear policy: 7-day no-questions-asked refunds on Standard Monthly ($25/month), and no refunds on Lifetime Pro ($49 one-time; test with the 5 free downloads first).',
    },
    {
      q: 'Do I need to create an account to try either extension?',
      a: 'Video Saver for Skool includes 5 free downloads per month with no sign-in or credit card required upfront. skoolHarbor includes 3 free downloads, which require signing in with your email first.',
    },
  ],
  primarySources: [
    {
      label: 'skoolHarbor on Chrome Web Store',
      url: 'https://chromewebstore.google.com/detail/fhoogeolhbimpdajjefikfmajlcgknoc',
    },
    {
      label: 'skoolHarbor Privacy Policy',
      url: 'https://skoolharbor.blogspot.com/p/privacy.html',
    },
    {
      label: 'Video Saver for Skool on Chrome Web Store',
      url: 'https://chromewebstore.google.com/detail/elgolnjjeieninahlmogcoijmmmobdca',
    },
  ],
  demoVideo: true,
};

export const vsSkoolContentDownloader: VsPageData = {
  slug: 'video-saver-for-skool-vs-skool-content-downloader',
  title: 'Video Saver for Skool vs Skool Content Downloader (2026)',
  competitorName: 'Skool Content Downloader',
  competitorDomain: 'skoolcontentdownloader.com',
  competitorTagline:
    'Both support all 5 Skool players including YouTube locally, but Video Saver for Skool is Chrome Web Store–verified with 5 free downloads/month and a 7-day refund on Monthly (Lifetime Pro non-refundable), whereas Skool Content Downloader is an anonymous off-store ZIP sideload with crypto-only payment, zero free trial, and a permanent single-browser install lock.',
  oursColHeader: 'Video Saver for Skool',
  theirsColHeader: 'Skool Content Downloader',
  updatedLabel: '13 Dec 2026',
  updatedIso: '2026-12-13',
  publishedLabel: '13 Dec 2026',
  publishedIso: '2026-12-13',
  disclosure:
    'We build Video Saver for Skool (Pasindu Piumal / Foundry One LLC), so we have an obvious interest in this comparison. Every fact below about Skool Content Downloader comes from its public website (skoolcontentdownloader.com), Terms (/terms), and Privacy Policy (/privacy) checked on 13 December 2026. Where Skool Content Downloader has genuine strengths—PDF/Markdown export of lesson text, images, and comments at $30 one-time with all 5 players—we note them plainly alongside its documented buying risks.',
  verdictHeadline: 'Executive Verdict at a Glance',
  verdictSubtext:
    'Both tools handle all 5 Skool players locally. The real gap is distribution trust, free trial access, payment protection, and whether reinstalling Chrome wipes your license.',
  ourCard: {
    eyebrow: 'Video Saver for Skool',
    name: 'Video Saver for Skool',
    tagline: 'Chrome Web Store verified · Card checkout · Transferable license',
    badge: 'Our Extension',
    isOurs: true,
    priceHighlight: '$25/mo or $49 one-time',
    priceSubtext: 'Standard card checkout · portable account login',
    freeTier: '5 free / month (no card)',
    refundPolicy: '7-day on Monthly · no refunds on Lifetime',
    youtubeSupport: 'Yes (all 5 players)',
    bullets: [
      'Published and reviewed on the official Chrome Web Store (v2.3.3, 1K users) by named US company Foundry One LLC',
      'Test 5 free downloads per month before paying—no card, no crypto, and no sign-in upfront',
      'Standard card checkout with a 7-day no-questions-asked refund on Monthly ($25/mo; Lifetime Pro is non-refundable) and published email support',
      'Account login stays portable across browser reinstalls or new computers (never permanently locked to one browser profile)',
    ],
    ctaLabel: 'Add to Chrome — 5 free downloads per month',
    ctaHref: CHROME_STORE_URL,
    secondaryCtaLabel: 'View $49 Lifetime Pro pricing →',
    secondaryCtaHref: '/#pricing',
    externalCta: true,
  },
  theirCard: {
    eyebrow: 'Competitor · Off-Store ZIP',
    name: 'Skool Content Downloader',
    tagline: 'Not on Chrome Web Store · Anonymous publisher',
    badge: 'Crypto-Only · 1-Install Lock',
    priceHighlight: '$30 one-time (crypto only)',
    priceSubtext: 'BTC, ETH, or SOL on-chain · lost on uninstall (Terms §6)',
    freeTier: 'None ($30 upfront)',
    refundPolicy: 'All sales are final',
    youtubeSupport: 'Yes (all 5 players)',
    bullets: [
      'Uniquely exports lesson text, embedded images, and community comments to PDF & Markdown alongside all 5 video players',
      'Zero email or account required (activates via local UUID and on-chain blockchain tx ID)',
      'Not on the Chrome Web Store—requires Developer Mode "Load unpacked" ZIP install from an anonymous operator with no support email',
      'Zero free trial, crypto-only payment, all sales final, and Terms §6 requires repurchasing if you uninstall or switch browsers',
    ],
  },
  quickTakeaways: [
    {
      label: 'Distribution & Trust',
      value: 'Chrome Web Store vs Unpacked ZIP',
      note: 'Skool Content Downloader lists no company, person, or email',
    },
    {
      label: 'Free Trial',
      value: '5 free/mo vs Zero free trial',
      note: 'Requires $30 crypto upfront before testing a single lesson',
    },
    {
      label: 'Reinstall / New PC',
      value: 'Account login vs Permanent loss',
      note: 'Terms §6: uninstalling or switching browsers requires buying again',
    },
    {
      label: 'Extra Exports',
      value: 'MP4 video vs MP4 + PDF/Markdown',
      note: 'Exports text, images, and comments alongside video',
    },
  ],
  featureRows: [
    {
      label: 'Distribution Channel',
      ours: 'Official Chrome Web Store (v2.3.3)',
      theirs: 'Off-store ZIP (Chrome Developer Mode -> Load unpacked)',
      oursStatus: 'yes',
      theirsStatus: 'warn',
    },
    {
      label: 'Publisher Identity',
      ours: 'Named developer (Pasindu Piumal / Foundry One LLC)',
      theirs: 'Anonymous (no person, company, email, or address listed)',
      oursStatus: 'yes',
      theirsStatus: 'no',
    },
    {
      label: 'CWS Rating & Users',
      ours: '5.0★ (1 rating, 1K users)',
      theirs: 'N/A (not listed or reviewed on Chrome Web Store)',
    },
    {
      label: 'Supported Browsers',
      ours: 'Chrome, Edge, Brave, Opera',
      theirs: 'Chrome, Brave, Edge, Opera, Vivaldi, Arc',
    },
    {
      label: 'Free Trial',
      ours: '5 free downloads per month (no card or sign-in)',
      theirs: 'None (no free tier or free trial)',
      oursStatus: 'yes',
      theirsStatus: 'no',
    },
    {
      label: 'Pricing',
      ours: '$25/mo or $49 one-time (Lifetime Pro)',
      theirs: '$30 one-time Lifetime Access',
    },
    {
      label: 'Payment Methods',
      ours: 'Standard card checkout',
      theirs: 'Crypto only (Bitcoin, Ethereum, or Solana on-chain)',
      oursStatus: 'yes',
      theirsStatus: 'warn',
    },
    {
      label: 'Reinstall / Device Transfer',
      ours: 'Account login across installs',
      theirs: 'Lost permanently on uninstall or browser switch (Terms §6)',
      oursStatus: 'yes',
      theirsStatus: 'no',
    },
    {
      label: 'Refund Policy',
      ours: '7-day no-questions-asked on Monthly; no refunds on Lifetime Pro',
      theirs: 'All sales final (non-refundable)',
      oursStatus: 'yes',
      theirsStatus: 'warn',
    },
    {
      label: 'Video Players',
      ours: 'Mux, YouTube, Loom, Vimeo, Wistia',
      theirs: 'Mux, YouTube, Loom, Vimeo, Wistia',
      oursStatus: 'yes',
      theirsStatus: 'yes',
    },
    {
      label: 'Extra Export Formats',
      ours: 'MP4 video',
      theirs: 'MP4 video + PDF & Markdown (lesson text, images, comments)',
    },
    {
      label: 'Privacy & Telemetry',
      ours: 'Local processing; random device ID / paid login',
      theirs: 'Local processing; UUID + tx ID; queries blockchain & CoinGecko APIs',
    },
  ],
  highlightSection: {
    kind: 'risk-checklist',
    title: 'Safety, Distribution & Licensing Risk Checklist',
    subtitle:
      'Because both tools support all 5 Skool players, the decisive comparison is how the code is distributed, verified, paid for, and retained if you ever switch browsers.',
    items: [
      {
        criterion: 'Distribution & Store Review',
        riskLevel: 'high',
        oursTitle: 'Chrome Web Store Reviewed (v2.3.3)',
        oursDetail:
          'Distributed through Google’s Chrome Web Store with automated and manual review checks, visible version history, and 1K users.',
        theirsTitle: 'Off-Store Developer Mode Unpacked ZIP',
        theirsDetail:
          'Not listed on the Chrome Web Store; installed manually via Chrome Developer Mode ("Load unpacked"), bypassing store review.',
      },
      {
        criterion: 'Publisher Accountability',
        riskLevel: 'high',
        oursTitle: 'Named US Entity + Email Support',
        oursDetail:
          'Built by Pasindu Piumal (Foundry One LLC) with direct support at hello@skoolvideosaver.com and Discord.',
        theirsTitle: 'Completely Anonymous Operator',
        theirsDetail:
          'Website, Terms, and Privacy Policy list no company name, individual founder, physical address, or support email.',
      },
      {
        criterion: 'Single-Browser License Lock',
        riskLevel: 'high',
        oursTitle: 'Portable Account Login ($49 Lifetime)',
        oursDetail:
          'Paid plans stay tied to your account login so reinstalling Chrome or upgrading laptops never wipes your purchase.',
        theirsTitle: 'Permanent Loss on Uninstall (Terms §6)',
        theirsDetail:
          'Terms Section 6 states: "If you uninstall the extension or switch to a different browser, a new purchase is required. Activations cannot be transferred between browsers or devices." One reinstall makes $30 cost $60.',
      },
      {
        criterion: 'Payment & Refund Protection',
        riskLevel: 'high',
        oursTitle: 'Card Checkout + 7-Day Monthly Refund',
        oursDetail:
          'Standard card checkout with a 7-day no-questions-asked refund on Standard Monthly ($25/mo); Lifetime Pro ($49 one-time) is non-refundable (test with 5 free downloads first).',
        theirsTitle: 'Crypto-Only (BTC/ETH/SOL) + All Sales Final',
        theirsDetail:
          'Accepts on-chain cryptocurrency only; Terms state that due to crypto payments and instant activation, all sales are final.',
      },
      {
        criterion: 'Pre-Purchase Testing',
        riskLevel: 'medium',
        oursTitle: '5 Free Downloads Per Month',
        oursDetail:
          'Test your real Skool lessons right after installing with zero credit card or sign-in upfront.',
        theirsTitle: 'Zero Free Tier or Free Trial',
        theirsDetail:
          'No free allowance to verify whether the extension works on your specific Skool classroom before sending $30 in crypto.',
      },
      {
        criterion: 'Unique Feature Advantage',
        riskLevel: 'info',
        oursTitle: 'Focused 1-Click MP4 Video Saving',
        oursDetail:
          'Saves classroom lessons and community post videos cleanly as MP4 files without extra clutter.',
        theirsTitle: 'Adds PDF & Markdown Lesson Exports',
        theirsDetail:
          'Uniquely exports lesson text, embedded images, and community comments into PDF and Markdown files with zero email required.',
      },
    ],
    calloutBanner: {
      title: 'Want Chrome Web Store–verified Markdown archiving without crypto lock-in?',
      body: 'If lesson text and attachment archiving matters most and your course does not use YouTube embeds, compare Skool Backup or Keep My Course on the Chrome Web Store instead.',
      linkLabel: 'Compare vs Skool Backup →',
      linkHref: '/blog/video-saver-for-skool-vs-skool-backup',
    },
  },
  chooseOurs: [
    'You want a Chrome Web Store–listed extension from an identifiable US entity (Foundry One LLC / Pasindu Piumal) with email support.',
    'You want to verify your own lessons first with 5 free downloads per month (no card, no crypto, no sign-in).',
    'You want a portable $49 Lifetime Pro license (non-refundable) or $25/month plan (7-day refund) tied to your account so it survives browser reinstalls.',
  ],
  chooseTheirs: [
    'You specifically require YouTube MP4 downloads plus PDF/Markdown exports of lesson text, images, and comments in one tool.',
    'You are comfortable paying $30 in BTC, ETH, or SOL with zero free trial, no refunds, an anonymous publisher, Developer Mode ZIP sideloading, and losing your license if you uninstall or switch browsers.',
  ],
  crossLinks: [
    {
      label: 'Video Saver for Skool vs Skool Backup',
      href: '/blog/video-saver-for-skool-vs-skool-backup',
      desc: 'Compare Chrome Web Store–listed Markdown & attachment course backups without off-store crypto lock-in.',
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
      desc: 'Compare every verified Chrome extension, off-store tool, and CLI option side by side.',
      tag: 'Full Market Matrix',
    },
  ],
  faqs: [
    {
      q: 'Is Skool Content Downloader on the Chrome Web Store?',
      a: 'No. As of 13 December 2026, Skool Content Downloader (skoolcontentdownloader.com) is not listed on the Chrome Web Store and must be installed manually as an unpacked ZIP file in Chrome Developer Mode. Video Saver for Skool is listed and updated on the official Chrome Web Store.',
    },
    {
      q: 'Does Skool Content Downloader offer a free trial or refund?',
      a: 'No. Skool Content Downloader provides no free tier or free trial, accepts only cryptocurrency (BTC, ETH, or SOL), and states in its Terms that all sales are final. Video Saver for Skool provides 5 free downloads per month upfront and a 7-day no-questions-asked refund policy on Standard Monthly ($25/month); Lifetime Pro ($49 one-time) is non-refundable.',
    },
    {
      q: 'What happens if I uninstall Skool Content Downloader or get a new computer?',
      a: 'Per Section 6 of Skool Content Downloader’s Terms, activations cannot be transferred between browsers or devices: uninstalling the extension or switching browsers requires buying a new $30 license. Video Saver for Skool ties paid plans to your account login.',
    },
    {
      q: 'Do both tools download YouTube embeds in Skool?',
      a: 'Yes. Both Video Saver for Skool and Skool Content Downloader list support for Skool native (Mux), YouTube, Loom, Vimeo, and Wistia video players.',
    },
    {
      q: 'Can Video Saver for Skool export PDF or Markdown lesson text?',
      a: 'No. Video Saver for Skool saves video lessons and community videos as MP4 files. If you need lesson text and attachments archived alongside MP4s on non-YouTube courses, see our Video Saver for Skool vs Skool Backup comparison.',
    },
  ],
  primarySources: [
    {
      label: 'Skool Content Downloader Official Site',
      url: 'https://www.skoolcontentdownloader.com/',
    },
    {
      label: 'Skool Content Downloader Terms',
      url: 'https://www.skoolcontentdownloader.com/terms',
    },
    {
      label: 'Skool Content Downloader Privacy Policy',
      url: 'https://www.skoolcontentdownloader.com/privacy',
    },
    {
      label: 'Video Saver for Skool on Chrome Web Store',
      url: 'https://chromewebstore.google.com/detail/elgolnjjeieninahlmogcoijmmmobdca',
    },
  ],
  demoVideo: true,
};

export const vsYtDlp: VsPageData = {
  slug: 'yt-dlp-vs-extension-for-skool-videos',
  title: 'yt-dlp vs a Browser Extension for Downloading Skool Videos',
  competitorName: 'yt-dlp & balmasi CLI',
  competitorDomain: 'github.com/yt-dlp/yt-dlp',
  competitorTagline:
    'yt-dlp (+ ffmpeg) and balmasi/skool-downloader are $0 open-source CLI routes with unlimited downloads, while Video Saver for Skool replaces DevTools inspection, cookie flags, and HTTP 403 fixes with a single button inside your browser.',
  oursColHeader: 'Video Saver for Skool',
  theirsColHeader: 'yt-dlp + ffmpeg',
  thirdColHeader: 'balmasi/skool-downloader CLI',
  updatedLabel: '13 Dec 2026',
  updatedIso: '2026-12-13',
  publishedLabel: '7 Nov 2026',
  publishedIso: '2026-11-07',
  disclosure:
    'We build Video Saver for Skool (Pasindu Piumal / Foundry One LLC), a desktop Chromium browser extension, so we have a stake in this comparison. Even so, this guide documents both the complete yt-dlp terminal workflow (including the exact HTTP 403 cookie and Referer fix) and the open-source balmasi/skool-downloader Node.js CLI checked on 13 December 2026, because for technical users wanting $0 open-source software, the CLI route is genuinely strong.',
  verdictHeadline: 'Executive Verdict at a Glance',
  verdictSubtext:
    'Pay $0 in cash with open-source CLI tools (paying in setup and DevTools time), or use a 1-click browser extension directly inside your logged-in Skool tab.',
  ourCard: {
    eyebrow: 'Video Saver for Skool',
    name: 'Video Saver for Skool',
    tagline: 'Zero DevTools · Zero HTTP 403 debugging · All 5 players',
    badge: '1-Click Extension',
    isOurs: true,
    priceHighlight: '$25/mo or $49 one-time',
    priceSubtext: '5 free/mo · 7-day refund on Monthly (no refunds on Lifetime)',
    freeTier: '5 free / month (no sign-in)',
    refundPolicy: '7-day on Monthly · no refunds on Lifetime',
    youtubeSupport: 'Yes (all 5 players auto)',
    bullets: [
      'Automatically detects Skool native (Mux/HLS), YouTube, Loom, Vimeo, and Wistia inside your active tab',
      'Eliminates Chrome DevTools F12 filtering, expiring .m3u8 tokens, and HTTP 403 Referer errors',
      'Merges adaptive HLS streams into standard MP4 files locally inside Chrome, Edge, Brave, or Opera',
      'Try 5 free downloads per month before paying, then $25/mo (7-day refund) or $49 one-time Lifetime Pro (non-refundable)',
    ],
    ctaLabel: 'Add to Chrome — 5 free downloads per month',
    ctaHref: CHROME_STORE_URL,
    secondaryCtaLabel: 'View $49 Lifetime Pro pricing →',
    secondaryCtaHref: '/#pricing',
    externalCta: true,
  },
  theirCard: {
    eyebrow: 'Open-Source CLI · $0',
    name: 'yt-dlp + balmasi/skool-downloader',
    tagline: 'Free, unlimited, auditable open-source terminal tools',
    badge: '$0 Open Source',
    priceHighlight: '$0 (Free forever)',
    priceSubtext: 'Requires terminal comfort · Node.js v18+ for balmasi CLI',
    freeTier: 'Unlimited ($0)',
    refundPolicy: 'N/A (Free)',
    youtubeSupport: 'Yes (with valid URL / session)',
    bullets: [
      '100% free, unlimited, open-source tooling with zero subscriptions or closed-source binaries',
      'balmasi/skool-downloader (npx skool-downloader) mirrors whole classrooms including attachments, Google Docs, Miro, and offline index.html',
      'Standard yt-dlp fails with "Unsupported URL" on Skool lesson links—requires manual DevTools .m3u8 capture per video',
      'Requires passing --cookies-from-browser and a Referer:https://www.skool.com/ header before signed CDN tokens expire',
    ],
  },
  quickTakeaways: [
    {
      label: 'CLI Options ($0)',
      value: 'yt-dlp + ffmpeg or balmasi CLI',
      note: '100% open-source with unlimited local downloads',
    },
    {
      label: 'Per-Lesson Effort',
      value: 'DevTools + CLI vs One Click',
      note: 'Extension eliminates manual .m3u8 URL hunting',
    },
    {
      label: 'Common yt-dlp Error',
      value: 'HTTP 403 / 410 Forbidden',
      note: 'Fixed via --cookies-from-browser + Referer header',
    },
    {
      label: 'Extension Plans',
      value: '5 free/mo, then $25/mo or $49',
      note: '7-day refund on Monthly; Lifetime Pro is non-refundable',
    },
  ],
  featureRows: [
    {
      label: 'Price',
      ours: '5 free downloads per month, then $25/mo or $49 one-time',
      theirs: '$0 (open source)',
      thirdCol: '$0 (open-source Node.js CLI)',
      oursStatus: 'neutral',
      theirsStatus: 'yes',
      thirdStatus: 'yes',
    },
    {
      label: 'Refund Policy',
      ours: '7-day no-questions-asked on Monthly; no refunds on Lifetime Pro',
      theirs: 'N/A ($0)',
      thirdCol: 'N/A ($0)',
      oursStatus: 'yes',
    },
    {
      label: 'Setup Requirements',
      ours: 'Chrome, Edge, Brave, or Opera (Windows, macOS, Linux)',
      theirs: 'Terminal + yt-dlp + ffmpeg installed locally',
      thirdCol: 'Node.js v18+ + bundled yt-dlp and ffmpeg',
      oursStatus: 'yes',
      theirsStatus: 'warn',
      thirdStatus: 'warn',
    },
    {
      label: 'Finding the Video',
      ours: 'Automatic 1-click player detection on the Skool page',
      theirs: 'Manual DevTools Network inspection per lesson',
      thirdCol: 'Uses manual browser login session to crawl classroom',
      oursStatus: 'yes',
      theirsStatus: 'warn',
      thirdStatus: 'neutral',
    },
    {
      label: 'Authentication & Cookies',
      ours: 'Uses your active logged-in Skool tab automatically',
      theirs: 'Pass --cookies-from-browser + Referer header manually',
      thirdCol: 'Interactive browser login session',
      oursStatus: 'yes',
    },
    {
      label: 'Supported Players & Content',
      ours: 'Skool native (Mux/HLS), YouTube, Loom, Vimeo, Wistia',
      theirs: 'Any stream you supply a valid URL and cookies for',
      thirdCol: 'Whole classrooms, videos, attachments, Google Docs, Miro, offline index.html',
      oursStatus: 'yes',
      theirsStatus: 'yes',
      thirdStatus: 'yes',
    },
    {
      label: 'Source Code',
      ours: 'Closed source (Chrome Web Store reviewed)',
      theirs: 'Open source (GitHub)',
      thirdCol: 'Open source (GitHub)',
    },
  ],
  highlightSection: {
    kind: 'cli-workflow',
    title: 'Exact yt-dlp & balmasi/skool-downloader Terminal Workflow (Plus HTTP 403 Fix)',
    subtitle:
      'Pasting a Skool lesson URL directly into yt-dlp returns "Unsupported URL." Follow these four verified steps—with copyable commands—if you want the $0 terminal route.',
    items: [
      {
        stepTitle: '1. Install yt-dlp and ffmpeg',
        description:
          'ffmpeg merges separate adaptive video and audio tracks into a single playable MP4 container, which the yt-dlp project strongly recommends.',
        label: 'macOS (Homebrew) & Windows (winget)',
        language: 'bash',
        command: `# macOS (Homebrew)
brew install yt-dlp ffmpeg

# Windows (winget)
winget install yt-dlp.yt-dlp
winget install Gyan.FFmpeg`,
      },
      {
        stepTitle: '2. Capture a fresh .m3u8 or embed URL in Chrome DevTools',
        description:
          'Open the Skool lesson in Chrome, press F12 (Inspect) -> Network tab, and filter by m3u8 (or player / vimeo / loom for third-party embeds). Press play so the manifest fires, then copy the fresh URL immediately before its signed CDN token expires.',
        note: 'Mux and Fastly HLS .m3u8 playlists embed short-lived cryptographic tokens. Waiting several minutes between copying the URL and running yt-dlp often triggers HTTP 403 or HTTP 410 expiry errors.',
      },
      {
        stepTitle: '3. Fix "HTTP Error 403: Forbidden" with cookies and a Skool Referer header',
        description:
          'Private embeds require your active logged-in session cookies, and domain-restricted Vimeo or Wistia players reject requests missing https://www.skool.com/ as the Referer.',
        label: 'yt-dlp with Chrome cookies + Skool Referer',
        language: 'bash',
        command: `yt-dlp --cookies-from-browser chrome \\
  --add-headers "Referer:https://www.skool.com/" \\
  -o "01-Lesson-Title.%(ext)s" \\
  "PASTE_STREAM_OR_EMBED_URL_HERE"`,
        note: 'Security note: --cookies-from-browser reads active session cookies from your browser locally. Only install yt-dlp from its official GitHub repository or a trusted OS package manager.',
      },
      {
        stepTitle: '4. Whole-classroom CLI alternative: balmasi/skool-downloader',
        description:
          'If copying .m3u8 links one by one for a 40-lesson course is too slow, balmasi/skool-downloader (Node.js v18+) bundles yt-dlp and ffmpeg around a manual browser login session to mirror videos, attachments, localized images, Google Docs/Sheets/Slides, Miro boards, and an offline index.html.',
        label: 'Run balmasi/skool-downloader via npx',
        language: 'bash',
        command: 'npx skool-downloader',
      },
    ],
    calloutBanner: {
      title: 'Want to skip DevTools and terminal maintenance altogether?',
      body: 'Video Saver for Skool detects all 5 Skool players automatically in your active logged-in tab—no cookie extraction, no expiring .m3u8 tokens, and no CLI dependencies.',
      linkLabel: 'See 4-step extension guide →',
      linkHref: '/blog/how-to-download-skool-videos',
    },
  },
  chooseOurs: [
    'You only need a few videos each month (try 5 free downloads per month with no credit card or sign-in upfront).',
    'You want 1-click MP4 downloads across mixed Mux, YouTube, Loom, Vimeo, and Wistia lessons without opening DevTools or debugging HTTP 403 errors.',
    'Paying $25/month for a quick backup (7-day refund) or $49 one-time Lifetime Pro (non-refundable) beats maintaining Node.js and CLI tooling.',
  ],
  chooseTheirs: [
    'You want $0 unlimited downloads with zero software cost and prefer auditable open-source code.',
    'You are comfortable in a terminal with yt-dlp, ffmpeg, DevTools network filters, or Node.js v18+.',
    'You want balmasi/skool-downloader to mirror whole classrooms including attachments, Google Docs, Miro boards, and an offline index.html.',
  ],
  crossLinks: [
    {
      label: 'All 10+ Skool Video Downloader Alternatives',
      href: '/blog/skool-video-downloader-alternatives',
      desc: 'Compare yt-dlp and balmasi/skool-downloader alongside every verified Chrome extension in one filterable matrix.',
      tag: 'Full Market Matrix',
    },
    {
      label: 'Video Saver for Skool vs Skool Backup',
      href: '/blog/video-saver-for-skool-vs-skool-backup',
      desc: 'Want whole-course folder and Markdown exports without a terminal? Compare Chrome extension archiving.',
      tag: 'Head-to-Head',
    },
    {
      label: 'How to Download Skool Videos (Step-by-Step)',
      href: '/blog/how-to-download-skool-videos',
      desc: 'Complete walkthrough for saving native Mux, YouTube, Loom, Vimeo, and Wistia lessons locally as MP4.',
      tag: 'Step-by-Step Guide',
    },
  ],
  faqs: [
    {
      q: 'Can yt-dlp download an entire Skool classroom automatically?',
      a: 'No. Standard yt-dlp cannot crawl Skool classroom pages because they sit behind login authentication and render separate Mux playlists or third-party iframes per lesson. If you want an open-source CLI that mirrors whole classrooms, look at balmasi/skool-downloader (npx skool-downloader), which bundles yt-dlp and ffmpeg around a manual browser login session.',
    },
    {
      q: 'Why does yt-dlp say "Unsupported URL" for a Skool lesson link?',
      a: 'A Skool lesson URL points to an HTML app route, not a direct video stream. Open Chrome DevTools (F12), filter the Network tab for m3u8 or player, and pass that freshly copied stream URL with cookies and a Referer:https://www.skool.com/ header to yt-dlp.',
    },
    {
      q: 'Is yt-dlp safe?',
      a: 'Yes, provided you install it from its official GitHub repository or a trusted package manager like Homebrew or Winget, and remember that --cookies-from-browser reads your active browser session cookies locally.',
    },
    {
      q: 'Does Video Saver for Skool upload my videos to a server?',
      a: 'No. Streams are downloaded and merged into MP4 locally in your browser tab without touching external servers.',
    },
    {
      q: 'Do the same legal limits apply to both CLI tools and extensions?',
      a: 'Yes. Whether you use yt-dlp, balmasi/skool-downloader, or a browser extension, only save content your Skool account can legitimately access, respect creator rules, keep files for personal study, and never share or resell them.',
    },
  ],
  primarySources: [
    {
      label: 'yt-dlp on GitHub',
      url: 'https://github.com/yt-dlp/yt-dlp',
    },
    {
      label: 'balmasi/skool-downloader on GitHub',
      url: 'https://github.com/balmasi/skool-downloader',
    },
    {
      label: 'Video Saver for Skool on Chrome Web Store',
      url: 'https://chromewebstore.google.com/detail/elgolnjjeieninahlmogcoijmmmobdca',
    },
  ],
  demoVideo: true,
};

export const VS_PAGES_BATCH2: Record<string, VsPageData> = {
  [vsSkoolHarbor.slug]: vsSkoolHarbor,
  [vsSkoolContentDownloader.slug]: vsSkoolContentDownloader,
  [vsYtDlp.slug]: vsYtDlp,
};
