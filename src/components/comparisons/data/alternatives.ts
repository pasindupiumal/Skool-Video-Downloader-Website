import { CHROME_STORE_URL } from '@/lib/site';
import type {
  BestPickCard,
  FaqItem,
  MarketTool,
  PrimarySource,
  RelatedLink,
  SerpListingRecord,
} from '../types';

export const ALTERNATIVES_META = {
  breadcrumbLabel: 'Skool Video Downloader Alternatives',
  badgeLabel: 'Market Comparison · 10+ Tools',
  title: 'Skool Video Downloader Alternatives: All Options Compared (2026)',
  subtitle:
    'Every live Chrome Web Store extension, off-store downloader, and $0 open-source CLI compared side by side on YouTube support, real refund terms, free tiers, and total cost.',
  updatedLabel: '13 Dec 2026',
  updatedIso: '2026-12-13',
  publishedLabel: '7 Nov 2026',
  publishedIso: '2026-11-07',
  disclosure:
    'We build Video Saver for Skool (Pasindu Piumal / Foundry One LLC), so we have a commercial stake in this comparison. Every competitor detail below comes directly from live Chrome Web Store listings, official vendor pricing and refund pages, and public GitHub repositories checked on 13 December 2026 (all 21 primary sources linked below). We explicitly note where competitors win—such as whole-course Markdown/ZIP exports, free searchable transcripts, lower monthly subscriptions, or $0 open-source CLI workflows.',
};

export const BEST_PICKS: BestPickCard[] = [
  {
    scenario: 'All-Around incl. YouTube',
    toolName: 'Video Saver for Skool',
    priceTag: '$25/mo · $49 lifetime',
    summary:
      'Best fit if your Skool community mixes native Mux videos with unlisted YouTube coaching calls, Loom, Vimeo, or Wistia.',
    bullets: [
      'Downloads YouTube embeds as MP4 inside standard CWS build',
      '5 free downloads per month with zero sign-in or card upfront',
      '7-day no-questions-asked refund on Monthly (Lifetime Pro non-refundable)',
    ],
    ctaLabel: 'Add to Chrome — 5 free/mo',
    ctaHref: CHROME_STORE_URL,
    isOurs: true,
    external: true,
  },
  {
    scenario: 'Bulk Markdown Backup (No YouTube)',
    toolName: 'Skool Backup',
    priceTag: '$9.99/mo · $49.99 lifetime',
    summary:
      'Strongest automated whole-course tree exporter for Google Chrome if your classroom has zero YouTube embeds.',
    bullets: [
      'Exports numbered module folders, COURSE.md, and attachments',
      '5 full lesson backups per week free with no signup',
      'Trade-off: Chrome-only, saves YouTube as .link.md, 24h refund cap',
    ],
    ctaLabel: 'Read Video Saver vs Skool Backup →',
    ctaHref: '/blog/video-saver-for-skool-vs-skool-backup',
  },
  {
    scenario: '$0 Open-Source CLI',
    toolName: 'yt-dlp / balmasi CLI',
    priceTag: '$0 free & open-source',
    summary:
      'Best choice for developers comfortable in a terminal who want unlimited $0 local downloads and auditable code.',
    bullets: [
      'Supports all 5 players including YouTube with browser cookies',
      'balmasi/skool-downloader mirrors full classrooms offline',
      'Trade-off: Requires terminal setup, cookie/referer flags, DevTools',
    ],
    ctaLabel: 'Read CLI vs Extension guide →',
    ctaHref: '/blog/yt-dlp-vs-extension-for-skool-videos',
  },
];

export const MARKET_TOOLS: MarketTool[] = [
  {
    id: 'video-saver',
    name: 'Video Saver for Skool',
    isOurs: true,
    type: 'Desktop Chromium (Chrome, Edge, Brave, Opera)',
    rating: '5.0★',
    ratingCount: '1 rating',
    users: '1K users',
    freeTier: '5 free downloads per month (no sign-in)',
    paidPrice: '$25/mo or $49 one-time',
    refundPolicy: '7-day on Monthly (no refunds on Lifetime)',
    refundTone: 'yes',
    youtubeSupport: 'yes',
    youtubeNote: 'Native, YT, Loom, Vimeo, Wistia',
    bulkNotes: '1-click per lesson; 100% local in browser',
    hasLifetime: true,
    hasRealRefund: true,
    isCws: true,
    isFreeCli: false,
    summary:
      'Built by independent developer Pasindu Piumal (Foundry One LLC; CWS v2.3.3 updated 4 Dec 2026) for reliable 1-click MP4 saving across all 5 Skool players without $37/month recurring fees or off-store sideloading.',
    pros: [
      'All 5 players including unlisted YouTube embeds inside standard CWS build',
      '5 free downloads per month upfront (no email OTP or card; failed downloads do not count)',
      '$25/mo (7-day unconditional refund) or $49 one-time Lifetime Pro',
      '100% local in-browser conversion across Chrome, Edge, Brave, and Opera',
    ],
    tradeoffs: [
      'Lifetime Pro ($49 one-time) is non-refundable—test with the 5 free downloads per month first',
      'Saves lessons one by one rather than whole-classroom Markdown/attachment trees',
      'Desktop Chromium only (no Firefox or mobile apps)',
      'Smaller public CWS review sample (1 rating / 1K users)',
    ],
    cwsUrl:
      'https://chromewebstore.google.com/detail/elgolnjjeieninahlmogcoijmmmobdca',
  },
  {
    id: 'serp-ecosystem',
    name: 'SERP Ecosystem',
    badge: '4 CWS Listings',
    type: 'Desktop Chromium · 4 CWS listings + GitHub ZIP',
    rating: '3.7★ / 1.6★',
    ratingCount: '30 / 9 / 13 / 0 ratings',
    users: '157–3K users',
    freeTier: '3/wk (or 5/7d on 4.4★); email OTP',
    paidPrice: '$37/mo (no lifetime)',
    refundPolicy: 'All sales final',
    refundTone: 'warn',
    youtubeSupport: 'partial',
    youtubeNote: 'Omitted on CWS; bulk skips YT; GitHub ZIP claims YT',
    bulkNotes: 'Paired Bulk Downloader (1.6★); proprietary GitHub ZIPs',
    hasLifetime: false,
    hasRealRefund: false,
    isCws: true,
    isFreeCli: false,
    summary:
      'Four separate Chrome Web Store listings—Downloader for Skool (3.7★), Bulk Downloader for Skool (1.6★), Skool Video Downloader via skoolvideodownload.com (4.4★), and Lesson Saver (0★)—funnel into the same $37/month serp.store subscription with all sales final.',
    pros: [
      '3-concurrent download queue and paired Bulk Downloader included while subscribed',
      'Resetting weekly free allowance (3/week or 5 every 7 days) after email OTP',
      'Extra value if you already subscribe to the $79/mo SERP all-apps bundle',
    ],
    tradeoffs: [
      '$37/month ($444/year) with no one-time lifetime plan and all sales final',
      'YouTube omitted on all 4 CWS listings and skipped in Bulk backups (requires proprietary GitHub ZIP)',
      'Bulk Downloader holds 1.6★ across 9 ratings; 3 of 4 listings omit price on CWS',
    ],
    vsSlug: 'skoolvideosaver-vs-serp-skool-video-download',
    vsLabel: 'Full SERP Audit →',
    cwsUrl:
      'https://chromewebstore.google.com/detail/downloader-for-skool/adjbknblejbhfmcefnhgkdboanoboimj',
  },
  {
    id: 'skool-backup',
    name: 'Skool Backup',
    badge: 'Bulk Folders',
    type: 'Chrome-only extension (downloadskoolvideos.com)',
    rating: '5.0★',
    ratingCount: '7 ratings',
    users: '537 users',
    freeTier: '5 full lesson backups/wk (no sign-in)',
    paidPrice: '$9.99/mo or $49.99 lifetime',
    refundPolicy: '24-hour / 5-lesson limit',
    refundTone: 'warn',
    youtubeSupport: 'no',
    youtubeNote: 'Saves .link.md files only',
    bulkNotes: 'Whole-course folders, COURSE.md, attachments',
    hasLifetime: true,
    hasRealRefund: false,
    isCws: true,
    isFreeCli: false,
    summary:
      'Built by NextGen Apps (v0.1.18 updated 11 Dec 2026), Skool Backup enumerates entire course trees into numbered module folders with Markdown notes, manifest.json, attachments, and checkpointed resume.',
    pros: [
      'Automated whole-classroom folder + Markdown + attachment backup',
      'Lower $9.99/mo entry price or $49.99 lifetime covering up to 3 devices',
      'Generous 5 full lesson backups every rolling week with zero signup',
    ],
    tradeoffs: [
      'Does not download YouTube videos (saves .link.md shortcuts only)',
      'Google Chrome only (relies on File System Access API; no Edge/Brave/Firefox)',
      'Narrow 24-hour / 5-lesson discretionary refund window',
    ],
    vsSlug: 'video-saver-for-skool-vs-skool-backup',
    vsLabel: 'vs Skool Backup →',
    cwsUrl:
      'https://chromewebstore.google.com/detail/ecgcpbebclgdbgoloomppbeggfnnkklb',
  },
  {
    id: 'keep-my-course',
    name: 'Keep My Course',
    badge: 'Transcripts',
    type: 'Chrome, Edge, Brave, Opera, Firefox (keepmycourse.online)',
    rating: '3.4★',
    ratingCount: '5 ratings',
    users: '262 users',
    freeTier: '5 total + free transcripts & chapters',
    paidPrice: '$29.99 launch + $10 Bundle',
    refundPolicy: '7-day broken-tool only',
    refundTone: 'warn',
    youtubeSupport: 'no',
    youtubeNote: 'Course Bundle saves links only',
    bulkNotes: 'Free forever transcripts, search, .srt/.txt export',
    hasLifetime: true,
    hasRealRefund: false,
    isCws: true,
    isFreeCli: false,
    summary:
      'Published by UK-registered trader The Mak House Ltd (v1.3.1 updated 1 Dec 2026). Stands out for free searchable transcripts, keyword search, automatic chapters, and Firefox support.',
    pros: [
      'Free forever searchable transcripts, chapters, and .srt/.txt export',
      'Works on Firefox as well as Chromium browsers',
      '$29.99 launch lifetime ($59.99 reg.) + $10 Course Bundle add-on via Gumroad',
    ],
    tradeoffs: [
      'Does not download YouTube videos (Course Bundle saves links only)',
      'No change-of-mind refunds (7-day broken-tool technical failure only)',
      'Locks 1 license per browser; no monthly plan',
    ],
    vsSlug: 'video-saver-for-skool-vs-keep-my-course',
    vsLabel: 'vs Keep My Course →',
    cwsUrl:
      'https://chromewebstore.google.com/detail/nnlmfkoececbehonipncpnemnmajinph',
  },
  {
    id: 'a5-tools',
    name: 'Skool Video Download Tools (A5)',
    type: 'Chrome extension (allenfive.com)',
    rating: '4.0★',
    ratingCount: '10 ratings',
    users: '1K users',
    freeTier: 'Up to 3 downloads',
    paidPrice: '$25 one-time (unlisted on CWS)',
    refundPolicy: 'All sales final',
    refundTone: 'warn',
    youtubeSupport: 'no',
    youtubeNote: 'Explicitly excludes YouTube',
    bulkNotes: 'Email license key; phone & email support',
    hasLifetime: true,
    hasRealRefund: false,
    isCws: true,
    isFreeCli: false,
    summary:
      'Published by US-registered trader Allen Five Holdings LLC (updated 30 Nov 2026). Offers a straightforward $25 one-time email license key on allenfive.com with phone/email support.',
    pros: [
      'Low $25 one-time lifetime purchase (no recurring subscription)',
      'US-registered LLC trader with published phone and email support',
      'Simple 3-download free trial before buying',
    ],
    tradeoffs: [
      'allenfive.com states explicitly: "will not work with YouTube videos"',
      'All sales are final (no refunds on allenfive.com/docs/refund/)',
      'Upgrade price is omitted on the Chrome Web Store listing',
    ],
    vsSlug: 'video-saver-for-skool-vs-skool-video-download-tools',
    vsLabel: 'vs A5 Tools →',
    cwsUrl:
      'https://chromewebstore.google.com/detail/mhebdlhipncfhofbgfllklhfgkaojklb',
  },
  {
    id: 'skoolharbor',
    name: 'skoolHarbor',
    badge: '4.8★ CWS',
    type: 'Chrome extension (Leksautomate)',
    rating: '4.8★',
    ratingCount: '36 ratings',
    users: '347 users',
    freeTier: '3 free (email sign-in)',
    paidPrice: '$7.99/mo or $50/yr',
    refundPolicy: 'Not stated on CWS',
    refundTone: 'neutral',
    youtubeSupport: 'no',
    youtubeNote: 'Not named on CWS listing',
    bulkNotes: 'Multi-page "Download Selected" queue',
    hasLifetime: false,
    hasRealRefund: false,
    isCws: true,
    isFreeCli: false,
    summary:
      'Published by Leksautomate (v1.3.1 updated 21 Oct 2026), skoolHarbor currently holds the highest multi-review rating on the Chrome Web Store among Skool downloaders.',
    pros: [
      '4.8★ rating across 36 Chrome Web Store reviews',
      'Low $7.99/month or $50/year entry pricing for short-term archiving',
      'Multi-page "Select All" / "Download Selected" local queue in Chrome',
    ],
    tradeoffs: [
      'No one-time lifetime plan (recurring billing passes $49 in year one)',
      'YouTube support is not listed on the Chrome Web Store page',
      'No published refund policy or standalone website beyond a Blogger privacy page',
    ],
    vsSlug: 'video-saver-for-skool-vs-skoolharbor',
    vsLabel: 'vs skoolHarbor →',
    cwsUrl:
      'https://chromewebstore.google.com/detail/fhoogeolhbimpdajjefikfmajlcgknoc',
  },
  {
    id: 'skool-content-downloader',
    name: 'Skool Content Downloader',
    badge: 'Off-Store ZIP',
    type: 'Sideloaded ZIP (skoolcontentdownloader.com)',
    rating: 'No CWS',
    ratingCount: 'Not on Chrome Store',
    users: 'Unlisted',
    freeTier: 'None (no free trial)',
    paidPrice: '$30 one-time crypto-only',
    refundPolicy: 'All sales final',
    refundTone: 'warn',
    youtubeSupport: 'yes',
    youtubeNote: 'Supports all 5 players',
    bulkNotes: 'PDF/Markdown export; single-browser lock',
    hasLifetime: true,
    hasRealRefund: false,
    isCws: false,
    isFreeCli: false,
    summary:
      'Off-store unpacked ZIP installed via Chrome Developer Mode and operated anonymously with no published company name or support email. Supports all 5 players and PDF/Markdown export.',
    pros: [
      'Supports all 5 video players including YouTube embeds',
      'Exports lesson text, images, and comments to PDF and Markdown',
      '$30 one-time price without recurring monthly charges',
    ],
    tradeoffs: [
      'No free trial, crypto-only checkout (BTC/ETH/SOL), and all sales final',
      'Terms Section 6 enforces a single-browser lock—uninstalling or clearing data forfeits license',
      'Bypasses Chrome Web Store review and automatic security updates',
    ],
    vsSlug: 'video-saver-for-skool-vs-skool-content-downloader',
    vsLabel: 'vs Skool Content DL →',
    cwsUrl: 'https://www.skoolcontentdownloader.com/terms',
  },
  {
    id: 'quick-downloader',
    name: 'Quick Downloader (Belfar Omar)',
    badge: 'Free',
    type: 'Chrome extension (CWS)',
    rating: '5.0★',
    ratingCount: '1 rating',
    users: '51 users',
    freeTier: 'Free, no limits, no sign-in',
    paidPrice: '$0 (no paid tier)',
    refundPolicy: 'N/A ($0)',
    refundTone: 'neutral',
    youtubeSupport: 'no',
    youtubeNote: 'Saves links only',
    bulkNotes: 'Whole-course ZIP + offline HTML player',
    hasLifetime: false,
    hasRealRefund: false,
    isCws: true,
    isFreeCli: true,
    summary:
      'Small independent Chrome extension (updated 30 Nov 2026) that currently packages whole non-YouTube courses into a ZIP with subtitles, attachments, and an offline HTML player for $0.',
    pros: [
      'Completely free with no download limits and no sign-in required',
      'Packages whole courses into a ZIP with subtitles and offline HTML player',
      'Listed on the Chrome Web Store',
    ],
    tradeoffs: [
      'Does not download YouTube videos (saves links only)',
      'Very small user base (51 users, 1 rating) with no dedicated support SLA',
    ],
    cwsUrl:
      'https://chromewebstore.google.com/detail/ccdpimpeghcplhikpbkimcgpkbalpola',
  },
  {
    id: 'extfox-cluster',
    name: 'ExtFox / Course-Downloader Cluster',
    badge: '6 CWS Apps',
    type: '6 nearly identical Chrome side-panel extensions',
    rating: '4.0★–5.0★',
    ratingCount: '1–12 ratings each',
    users: '2–781 users each',
    freeTier: '3–5/wk (720p cap; Google sign-in)',
    paidPrice: 'Hidden inside extension',
    refundPolicy: 'Not stated on CWS',
    refundTone: 'neutral',
    youtubeSupport: 'no',
    youtubeNote: 'YouTube omitted',
    bulkNotes: 'Classroom tree side panel + community posts',
    hasLifetime: false,
    hasRealRefund: false,
    isCws: true,
    isFreeCli: false,
    summary:
      'Six near-clone CWS side-panel extensions (extshub.site, spark.tools / extfox.pro, superwebscraper.com, pluginshub.site, microplugin.co) offering classroom tree views behind Google sign-in.',
    pros: [
      'Side-panel classroom tree and community post detection',
      '3–5 weekly free downloads to test native playback',
    ],
    tradeoffs: [
      'Free tier capped at 720p and requires Google sign-in upfront',
      'Omits YouTube downloads across all 6 store listings',
      'Hides exact paid pricing and refund terms until after installation',
    ],
  },
  {
    id: 'cli-tools',
    name: 'yt-dlp + ffmpeg / balmasi CLI',
    badge: 'Open Source',
    type: 'Open-source CLI (GitHub · Terminal / Node 18+)',
    rating: 'Open Source',
    ratingCount: 'Public GitHub repos',
    users: 'Developer CLI',
    freeTier: 'Free & unlimited',
    paidPrice: '$0',
    refundPolicy: 'N/A ($0)',
    refundTone: 'neutral',
    youtubeSupport: 'yes',
    youtubeNote: 'Manual URL or browser session',
    bulkNotes: 'Full terminal control / classroom mirror (balmasi)',
    hasLifetime: false,
    hasRealRefund: false,
    isCws: false,
    isFreeCli: true,
    summary:
      'Zero-cost, fully auditable open-source tooling. Use yt-dlp + ffmpeg for single streams via DevTools URLs, or balmasi/skool-downloader (npx skool-downloader) to mirror entire classrooms offline.',
    pros: [
      '$0 completely free with unlimited local downloads and readable open-source code',
      'Supports every player including YouTube, Mux HLS, Loom, Vimeo, and Wistia',
      'balmasi/skool-downloader mirrors attachments, Docs/Slides, Miro boards, and offline index.html',
    ],
    tradeoffs: [
      'Requires terminal comfort, yt-dlp/ffmpeg setup, and DevTools URL inspection',
      'Manual --cookies-from-browser and Referer:https://www.skool.com/ flags needed to avoid HTTP 403',
    ],
    vsSlug: 'yt-dlp-vs-extension-for-skool-videos',
    vsLabel: 'CLI vs Extension →',
    cwsUrl: 'https://github.com/yt-dlp/yt-dlp',
  },
];

export const SERP_SUMMARY_LISTINGS: SerpListingRecord[] = [
  {
    name: 'Downloader for Skool',
    cwsId: 'adjbknblejbhfmcefnhgkdboanoboimj',
    cwsUrl:
      'https://chromewebstore.google.com/detail/downloader-for-skool/adjbknblejbhfmcefnhgkdboanoboimj',
    rating: '3.7★',
    ratingCount: 30,
    users: '2K users',
    version: 'v4.0.32',
    updated: '12 Dec 2026',
    distribution: { five: 20, one: 10 },
    freeTier: '3/week (email OTP)',
    priceDisclosure: 'Price omitted on CWS',
    routingNote: 'serp.co (help@serp.co) → serp.ly/skool-video-downloader',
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
    updated: '12 Dec 2026',
    distribution: { five: 1, two: 1, one: 7 },
    freeTier: '3 single lessons/wk (email OTP)',
    priceDisclosure: 'Bulk paid only (included w/ $37/mo)',
    routingNote: 'serp.co (help@serp.co) → Bulk backups skip YouTube videos',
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
    updated: '11 Nov 2026',
    distribution: { five: 11, one: 2 },
    freeTier: '5 successful / 7 days (email OTP)',
    priceDisclosure: '"Prices are shown at checkout"',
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
    updated: '9 Dec 2026',
    distribution: { five: 0, one: 0 },
    freeTier: '3/week (email OTP)',
    priceDisclosure: 'Only CWS listing printing $37/month',
    routingNote:
      'Routes to serp.store/buy/1-app-premium-plan (serp_partners_id / affiliateId=github)',
    developerContact: 'aifarleythecoder@gmail.com',
  },
];

export const NICHE_MENTIONS = [
  {
    name: 'Video Downloader for Skool (prosami450@gmail.com)',
    detail:
      'CWS 3.7★ / 3 ratings / 38 users (updated 30 Nov 2026). Free with no stated caps or sign-in; supports Skool native plus many Vimeo/Loom embeds (excludes YouTube) and outputs copyable yt-dlp/ffmpeg commands.',
    url: 'https://chromewebstore.google.com/detail/pmjdmelhhkaieeaniopecpojgefmeonp',
  },
  {
    name: 'Skool Video Downloader (skoolvideodownloader.com, Jad Taha)',
    detail:
      'Independent off-store ZIP extension (not on CWS, not affiliated with SERP). No free tier, $9/month Stripe subscription, refunds limited to 7 days for duplicate charges or unresolved technical errors only.',
  },
];

export const CHOOSE_VIDEO_SAVER: string[] = [
  'You want 1-click MP4 saving across all 5 players (Skool native Mux, YouTube, Loom, Vimeo, and Wistia) inside one reviewed Chrome Web Store extension.',
  'You want to test immediately with 5 free downloads per month and zero email OTP or credit card friction.',
  'You want transparent pricing ($25/month with a 7-day no-questions-asked refund policy, or $49 one-time Lifetime Pro—non-refundable, test free first).',
  'You use Chrome, Edge, Brave, or Opera on Windows, macOS, or Linux and want 100% local in-browser processing.',
];

export const CHOOSE_ALTERNATIVE: string[] = [
  'You need whole-course folder + Markdown backups and have zero YouTube embeds: compare Skool Backup ($9.99/mo or $49.99 lifetime, Chrome-only, 24h refund limit) or free Quick Downloader (51 users).',
  'You want free searchable transcripts, chapters, or Firefox support: use Keep My Course (free transcripts forever, $29.99 launch + $10 Course Bundle, no YouTube downloads).',
  'You already pay for the $79/mo SERP all-apps bundle and only need non-YouTube bulk exports: check our SERP ecosystem audit first.',
  'You are comfortable in a terminal and want $0 unlimited backups: run yt-dlp for single videos or balmasi/skool-downloader (npx skool-downloader) for full classrooms.',
];

export const ALTERNATIVES_FAQS: FaqItem[] = [
  {
    q: 'What is the best Skool video downloader in 2026?',
    a: 'We build Video Saver for Skool, so read our pick with that context: for most learners, Video Saver for Skool offers the strongest combination of full player support (Skool native Mux/HLS, YouTube, Loom, Vimeo, and Wistia), 5 free downloads per month with no sign-in upfront, transparent pricing ($25/month with a 7-day no-questions-asked refund, or $49 one-time non-refundable Lifetime Pro). If you need whole-course Markdown exports without YouTube, Skool Backup or Quick Downloader fit well; if you want a $0 terminal tool, use yt-dlp or balmasi/skool-downloader.',
  },
  {
    q: 'Do most Skool video downloader extensions support YouTube embeds?',
    a: "No. In our 13 December 2026 audit, Skool Backup, Keep My Course, Skool Video Download Tools (A5), Quick Downloader, the 6-listing ExtFox cluster, and all four SERP-linked Chrome Web Store listings either explicitly exclude YouTube or omit YouTube support (and SERP's bulk downloader explicitly skips YouTube videos). Video Saver for Skool and the off-store Skool Content Downloader explicitly support YouTube embeds alongside Skool native, Loom, Vimeo, and Wistia.",
  },
  {
    q: 'Which Skool downloaders offer a real refund policy?',
    a: 'Refund policies vary widely: Video Saver for Skool offers a 7-day no-questions-asked refund policy on Standard Monthly ($25/month), while Lifetime Pro ($49 one-time) is non-refundable (test with the 5 free downloads first); Skool Backup limits refunds to 24 hours and 5 lessons; Keep My Course covers broken-tool technical failures only (no change of mind); and the SERP / Downloader for Skool ecosystem (apps.serp.co and serp.store), Skool Video Download Tools (A5), and Skool Content Downloader all state that sales are final.',
  },
  {
    q: 'Are off-store sideloaded ZIP extensions safe to install?',
    a: 'Sideloading an unpacked ZIP in Chrome Developer Mode bypasses Chrome Web Store review and automatic updates. If you evaluate an off-store tool such as Skool Content Downloader (skoolcontentdownloader.com) or skoolvideodownloader.com, inspect the source code yourself first and pay attention to licensing traps—for instance, Skool Content Downloader locks crypto purchases to a single browser install with no transfers or refunds.',
  },
  {
    q: 'Can I test multiple Chrome Web Store extensions before paying?',
    a: "Yes. Disable one extension in chrome://extensions while testing another so Download buttons do not overlap on the Skool player, then compare player detection and MP4 playback using each tool's free allowance.",
  },
  {
    q: 'Why do multiple Chrome Web Store Skool downloaders redirect to serp.co or serp.store?',
    a: "Four separate Chrome Web Store listings—Downloader for Skool, Bulk Downloader for Skool, Skool Video Downloader (skoolvideodownload.com HTTP 307 → apps.serp.co/skool-video-downloader?via=rako), and Lesson Saver—all funnel into SERP's $37/month serp.store/buy/1-app-premium-plan checkout (all sales final) and proprietary GitHub ZIP releases. Read our SERP Skool Video Downloader ecosystem audit for the full evidence trail.",
  },
];

export const ALTERNATIVES_SOURCES: PrimarySource[] = [
  {
    label: 'Video Saver for Skool CWS',
    url: 'https://chromewebstore.google.com/detail/elgolnjjeieninahlmogcoijmmmobdca',
  },
  {
    label: 'Downloader for Skool CWS',
    url: 'https://chromewebstore.google.com/detail/downloader-for-skool/adjbknblejbhfmcefnhgkdboanoboimj',
  },
  {
    label: 'Bulk Downloader for Skool CWS',
    url: 'https://chromewebstore.google.com/detail/bulk-downloader-for-skool/nllaldlnaeddjgoaboodnelelhilpbli',
  },
  {
    label: 'Skool Video Downloader (skoolvideodownload.com) CWS',
    url: 'https://chromewebstore.google.com/detail/skool-video-downloader/fpbpaieogebhjhcinckjdbdomofalppj',
  },
  {
    label: 'skoolvideodownload.com',
    url: 'https://skoolvideodownload.com/',
  },
  {
    label: 'Skool Video Downloader – Lesson Saver CWS',
    url: 'https://chromewebstore.google.com/detail/skool-video-downloader-%E2%80%93/eobnmjacjfalknobknombdeninegjfbd',
  },
  {
    label: 'apps.serp.co Refund Policy',
    url: 'https://apps.serp.co/refund-policy',
  },
  {
    label: 'serp.store Refund Policy',
    url: 'https://serp.store/legal/refund-policy',
  },
  {
    label: 'serpapps/skool-downloader GitHub',
    url: 'https://github.com/serpapps/skool-downloader',
  },
  {
    label: 'serpapps/skool-bulk-downloader GitHub',
    url: 'https://github.com/serpapps/skool-bulk-downloader',
  },
  {
    label: 'Skool Backup CWS',
    url: 'https://chromewebstore.google.com/detail/ecgcpbebclgdbgoloomppbeggfnnkklb',
  },
  {
    label: 'Skool Backup Refunds',
    url: 'https://downloadskoolvideos.com/refunds',
  },
  {
    label: 'Keep My Course CWS',
    url: 'https://chromewebstore.google.com/detail/nnlmfkoececbehonipncpnemnmajinph',
  },
  {
    label: 'Keep My Course Refunds',
    url: 'https://keepmycourse.online/refund/',
  },
  {
    label: 'Skool Video Download Tools (A5) CWS',
    url: 'https://chromewebstore.google.com/detail/mhebdlhipncfhofbgfllklhfgkaojklb',
  },
  {
    label: 'allenfive.com Product & Refund',
    url: 'https://allenfive.com/products/a5-skool-video-download-tool/',
  },
  {
    label: 'skoolHarbor CWS',
    url: 'https://chromewebstore.google.com/detail/fhoogeolhbimpdajjefikfmajlcgknoc',
  },
  {
    label: 'Skool Content Downloader Terms',
    url: 'https://www.skoolcontentdownloader.com/terms',
  },
  {
    label: 'Quick Downloader CWS',
    url: 'https://chromewebstore.google.com/detail/ccdpimpeghcplhikpbkimcgpkbalpola',
  },
  {
    label: 'yt-dlp GitHub',
    url: 'https://github.com/yt-dlp/yt-dlp',
  },
  {
    label: 'balmasi/skool-downloader GitHub',
    url: 'https://github.com/balmasi/skool-downloader',
  },
];

export const ALTERNATIVES_RELATED: RelatedLink[] = [
  {
    tag: 'Ecosystem Audit',
    label: 'Video Saver for Skool vs SERP Skool Video Downloader (2026)',
    href: '/blog/skoolvideosaver-vs-serp-skool-video-download',
    desc: 'Full 4-listing SERP CWS network map, skoolvideodownload.com redirect, $37/mo cost math, public CWS reviews, and GitHub license audit.',
  },
  {
    tag: 'Head-to-Head',
    label: 'Video Saver for Skool vs Skool Backup',
    href: '/blog/video-saver-for-skool-vs-skool-backup',
    desc: 'Compare YouTube MP4 support, 7-day refunds, and multi-browser coverage against whole-course Markdown folder archiving.',
  },
  {
    tag: 'Step-by-Step Guide',
    label: 'How to Download Skool Videos to MP4',
    href: '/blog/how-to-download-skool-videos',
    desc: '4-step walkthrough covering Skool native (Mux/HLS), YouTube, Loom, Vimeo, and Wistia embeds plus troubleshooting.',
  },
];
