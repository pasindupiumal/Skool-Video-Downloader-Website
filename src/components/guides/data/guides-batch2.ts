import { CHROME_STORE_URL } from '@/lib/site';
import type { GuidePageData } from '../types';

export const downloadSkoolVideosFreeGuide: GuidePageData = {
  slug: 'download-skool-videos-free',
  categoryLabel: 'Free Plan',
  badgeLabel: 'Free Trial Guide',
  title: 'How to Download Skool Videos for Free (5 Free Downloads)',
  subtitle:
    'See exactly what the 5 free downloads in total include, what counts toward the trial limit, how free options compare, and when upgrading makes sense.',
  readingTime: '6 min read',
  updatedLabel: '13 Dec 2026',
  updatedIso: '2026-12-13',
  publishedLabel: '7 Nov 2026',
  publishedIso: '2026-11-07',
  quickSummary: {
    headline: 'Can you download Skool videos for free?',
    body: 'Yes, within a clear allowance. Video Saver for Skool includes 5 downloads in total with no credit card and no sign-in required upfront. It is a one-time trial allowance that does not reset; after 5 completed saves, plans are $25/month (7-day refund policy) or $49 one-time Lifetime Pro (non-refundable—test with the 5 free downloads first). If you want unlimited free downloads and are comfortable in a terminal, yt-dlp is an open-source CLI alternative.',
    quickSpecs: [
      { label: 'Free Allowance', value: '5 downloads in total (one-time)' },
      { label: 'Credit Card', value: 'Not required upfront' },
      { label: 'Watermarks', value: 'None — standard HD MP4s' },
      { label: 'After Free Trial', value: '$25/mo or $49 Lifetime Pro' },
    ],
  },
  steps: {
    title: 'How to Use Your 5 Free Downloads in 4 Steps',
    subtitle:
      'Test player detection, quality selection, and local MP4 playback on your own Skool lessons in under a minute.',
    items: [
      {
        step: 1,
        title: 'Install the extension',
        detail:
          'Add Video Saver for Skool from the Chrome Web Store to Chrome, Edge, Brave, or Opera on Windows, macOS, or Linux.',
      },
      {
        step: 2,
        title: 'Skip sign-in upfront',
        detail:
          'Use all 5 free downloads without creating an account or entering a card. Sign-in is requested only after your 5 saves finish.',
      },
      {
        step: 3,
        title: 'Open a Skool lesson or post',
        detail:
          'Log in to Skool, open any classroom lesson or community replay you already have access to, and let the player load.',
      },
      {
        step: 4,
        title: 'Click Download & save MP4',
        detail:
          'Click the Download button on the video, choose your preferred resolution (up to 1080p or source), and save locally.',
      },
    ],
  },
  pricingTiers: {
    title: 'Free Plan vs Paid Upgrades',
    subtitle:
      'Every feature works identically during your first 5 free downloads. Upgrade only if you decide to archive a full course or multiple communities.',
    tiers: [
      {
        name: 'Free Trial',
        badge: 'No card required',
        price: '$0',
        period: '5 downloads in total (one-time)',
        points: [
          'All 5 supported players: Skool native (Mux/HLS), YouTube, Loom, Vimeo, and Wistia',
          'Full quality selection up to 1080p or source resolution, zero watermarks',
          '100% local in-browser conversion—no uploads to external servers',
          'Failed or cancelled downloads never deduct from your 5 free slots',
        ],
        ctaLabel: 'Add to Chrome — 5 free downloads',
        ctaHref: CHROME_STORE_URL,
        externalCta: true,
      },
      {
        name: 'Standard Monthly',
        price: '$25',
        period: '/month · cancel anytime',
        points: [
          'Unlimited MP4 downloads across all 5 supported Skool players',
          'Best fit for archiving a single full course within one month',
          'Includes email support (hello@skoolvideosaver.com)',
          'Backed by a 7-day no-questions-asked refund policy',
        ],
        ctaLabel: 'See Monthly Plan',
        ctaHref: '/#pricing',
      },
      {
        name: 'Lifetime Pro',
        badge: 'Best Value',
        price: '$49',
        period: 'one-time · early-bird pricing',
        highlighted: true,
        points: [
          'Pay once for unlimited downloads—pays for itself in 2 months',
          'Includes all current Pro features and future updates (1 device per key)',
          'Best fit for members archiving multiple Skool communities over time',
          'Non-refundable one-time license (test with the 5 free downloads first)',
        ],
        ctaLabel: 'Get $49 Lifetime Pro',
        ctaHref: '/#pricing',
      },
    ],
  },
  splitExplainer: {
    title: 'What Counts Toward Your 5 Free Downloads (And When to Upgrade)',
    subtitle:
      'Knowing exactly how the 5-download counter behaves helps you test every video host in your course without wasting a slot.',
    left: {
      badge: 'Included on Free',
      title: 'Full Extension Access—Zero Restrictions',
      tone: 'ours',
      points: [
        '5 downloads in total across Skool native (Mux/HLS), YouTube, Loom, Vimeo, and Wistia embeds',
        'Only completed MP4 saves count—dropped connections or cancelled transfers do not deduct a slot',
        'Zero watermarks, zero artificial video length caps, and zero credit card or sign-in upfront',
        'Tip: test one lesson per video host in your classroom first and verify playback in VLC or QuickTime',
      ],
      footer: '100% local browser processing—videos never leave your device.',
    },
    right: {
      badge: 'Trial Boundaries',
      title: 'What Free Does Not Cover',
      tone: 'neutral',
      points: [
        'One-time allowance of 5 downloads in total—it does not reset every month',
        'Re-downloading the same video at a different quality counts as a second completed save, so pick your preferred resolution first',
        'Cannot unlock expired memberships, locked classroom tiers, or private videos your Skool account cannot play',
        'Backing up a 30-lesson curriculum or weekly coaching library requires Standard Monthly ($25/mo) or Lifetime Pro ($49)',
      ],
      footer: 'Standard Monthly ($25/mo) includes a 7-day refund; Lifetime Pro ($49 one-time) is non-refundable.',
    },
  },
  miniTable: {
    title: 'Free Skool Downloader Options Compared',
    subtitle:
      'Verified 13 December 2026 across public Chrome Web Store listings and open-source project pages. Compare free limits, player coverage, and trade-offs.',
    headers: ['Option', 'Free Allowance', 'Supported Skool Players', 'Key Trade-Off'],
    rows: [
      {
        highlight: true,
        href: '/blog/how-to-download-skool-videos',
        cells: [
          'Video Saver for Skool',
          '5 downloads in total (no card or sign-in)',
          'Native (Mux/HLS), YouTube, Loom, Vimeo, Wistia',
          'Paid after 5: $25/mo (7-day refund) or $49 one-time Lifetime Pro (non-refundable)',
        ],
      },
      {
        href: '/blog/yt-dlp-vs-extension-for-skool-videos',
        cells: [
          'yt-dlp + ffmpeg',
          'Unlimited ($0 open-source CLI)',
          'Any stream you supply a valid URL and cookies for',
          'Requires Chrome DevTools .m3u8 inspection and terminal commands per lesson',
        ],
      },
      {
        href: '/blog/skool-video-downloader-alternatives',
        cells: [
          'Quick Downloader (Belfar Omar)',
          'Free, no limits, no sign-in',
          'Native (Mux), Loom, Vimeo, Wistia',
          'Does not download YouTube videos (saved as links only); 51 users, 1 CWS rating',
        ],
      },
      {
        href: '/blog/video-saver-for-skool-vs-skool-backup',
        cells: [
          'Skool Backup',
          '5 full lesson backups per rolling week',
          'Native (Mux), Loom, Vimeo, Wistia',
          'Chrome-only; does not download YouTube videos (.link.md only); 24h / 5-lesson refund cap',
        ],
      },
      {
        cells: [
          'Screen Recording (OBS / QuickTime)',
          'Unlimited ($0)',
          'Anything playable on screen',
          'Requires real-time playback wait and re-encodes video quality',
        ],
      },
    ],
  },
  showDemoVideo: true,
  demoHeading: 'Watch a free Skool MP4 download in 28 seconds',
  demoSubtext:
    'Install from the Chrome Web Store, open a Skool lesson, pick your resolution, and save a clean MP4 directly to your computer.',
  faqs: [
    {
      q: 'Is there a completely free Skool video downloader with no limits?',
      a: 'yt-dlp paired with ffmpeg is free, open source, and has no download cap, though it requires finding stream URLs in DevTools and running terminal commands for each lesson. Video Saver for Skool is a one-click browser extension with 5 downloads in total free before a paid plan is required.',
    },
    {
      q: 'Do I need a credit card for the free downloads?',
      a: 'No. The 5 free downloads require neither a credit card nor an account sign-in.',
    },
    {
      q: 'Do the free downloads have watermarks or time limits?',
      a: 'No. Saved files are standard MP4s with no watermarks, no added branding, and no artificial length caps, at the quality the lesson provides.',
    },
    {
      q: 'Do the 5 free downloads reset every month?',
      a: 'No. They are a one-time allowance of 5 downloads in total and do not reset.',
    },
    {
      q: 'Which Skool video players work on the free plan?',
      a: "All five supported players work during the free allowance: Skool's native player (Mux/HLS), YouTube, Loom, Vimeo, and Wistia embeds playing in your logged-in session.",
    },
    {
      q: 'Can I get a refund if I upgrade and change my mind?',
      a: 'Standard Monthly ($25/month) includes a 7-day no-questions-asked refund policy—email hello@skoolvideosaver.com within 7 days of purchase. Lifetime Pro ($49 one-time) is non-refundable (all Lifetime Pro sales are final), so test your lessons with the 5 free downloads first before choosing Lifetime Pro.',
    },
    {
      q: 'Can I use the free downloads on any Skool course?',
      a: 'Only on lessons and community posts your logged-in Skool account already has access to, and only for personal offline study while respecting community rules. Read is it legal to download Skool videos?.',
    },
  ],
  relatedLinks: [
    {
      label: 'How to Download Skool Videos to MP4',
      href: '/blog/how-to-download-skool-videos',
      desc: 'Full 4-step walkthrough covering all 5 Skool players, browser compatibility, and fixes when the button is missing.',
      tag: 'Step-by-Step Guide',
    },
    {
      label: 'All 10+ Skool Video Downloader Alternatives',
      href: '/blog/skool-video-downloader-alternatives',
      desc: 'Filterable comparison matrix of Chrome Web Store extensions, off-store tools, and open-source CLI downloaders.',
      tag: 'Full Market Matrix',
    },
    {
      label: 'yt-dlp vs a Browser Extension for Skool',
      href: '/blog/yt-dlp-vs-extension-for-skool-videos',
      desc: 'Copyable yt-dlp + ffmpeg commands, HTTP 403 cookie/Referer fixes, and when 1-click saving beats the terminal.',
      tag: 'Technical Comparison',
    },
  ],
  ctaHeadline: 'Test Video Saver for Skool on 5 lessons for free',
  ctaSubtext:
    'Install from the Chrome Web Store and save up to 5 downloads in total with no card or sign-in upfront. Upgrade anytime to $25/month (7-day no-questions-asked refund) or $49 one-time Lifetime Pro (non-refundable; test free first).',
};

export const saveSkoolCourseBeforeExpiryGuide: GuidePageData = {
  slug: 'save-skool-course-before-membership-expires',
  categoryLabel: 'Checklist',
  badgeLabel: 'Archival Checklist',
  title: 'How to Save a Skool Course Before Your Membership Expires',
  subtitle:
    'A practical pre-expiry checklist to archive Skool classroom lessons, coaching call replays, and PDFs as organized local MP4 files while your login still works.',
  readingTime: '6 min read',
  updatedLabel: '13 Dec 2026',
  updatedIso: '2026-12-13',
  publishedLabel: '7 Nov 2026',
  publishedIso: '2026-11-07',
  quickSummary: {
    headline: 'How do I archive a Skool course before my access ends?',
    body: 'Start 3 to 5 days before your billing date ends while your Skool login can still play every video. Install Video Saver for Skool in Chrome, Edge, Brave, or Opera, save each Classroom lesson and Community replay into numbered module folders, download PDF attachments manually, and back up your finished folder—locked content cannot be downloaded once access expires.',
    quickSpecs: [
      { label: 'When to Start', value: '3–5 days before expiry' },
      { label: 'What to Save', value: 'Lessons, replays, PDFs & notes' },
      { label: 'Supported Players', value: 'Mux, YouTube, Loom, Vimeo, Wistia' },
      { label: 'After Access Ends', value: 'Locked lessons cannot be saved' },
    ],
  },
  interactiveChecklist: {
    title: 'Interactive Pre-Expiry Archival Checklist',
    subtitle:
      'Check off each step as you prepare your personal offline backup. Because Video Saver for Skool saves lessons one by one inside your active session, working in order prevents missed replays.',
    items: [
      {
        id: 'audit-expiry',
        tag: 'Prep',
        title: 'Audit all enrolled classrooms & expiry dates',
        detail:
          'Check your renewal or cohort end date in Skool membership settings and confirm your community allows personal offline study copies.',
      },
      {
        id: 'priority-replays',
        tag: 'Scope',
        title: 'Identify priority modules & live Q&A replays',
        detail:
          'Count lessons in the Classroom tab and list high-value coaching calls, hot-seat reviews, and workshops posted in the Community feed.',
      },
      {
        id: 'verify-players',
        tag: 'Access',
        title: 'Verify which video players each lesson uses',
        detail:
          'Open sample lessons while unlocked to check for native Mux, YouTube, Loom, Vimeo, or Wistia embeds—and unlock any creator-shared Loom passwords first.',
      },
      {
        id: 'test-free-5',
        tag: 'Free Test',
        title: 'Install extension & test 5 free downloads first',
        detail:
          'Add Video Saver for Skool to Chrome, Edge, Brave, or Opera and run up to 5 free downloads in total (no card required) to verify quality and audio sync before upgrading.',
      },
      {
        id: 'download-module-folders',
        tag: 'Archive',
        title: 'Download MP4s into clean numbered module folders',
        detail:
          'Save lessons module by module with leading two-digit prefixes (01-, 02-) so files stay in course order, then save PDFs, templates, and notes alongside each lesson.',
      },
      {
        id: 'verify-backup',
        tag: 'Verify',
        title: 'Verify local playback & back up to an external drive',
        detail:
          'Spot-check saved MP4 files in VLC or QuickTime for audio/video sync, then copy the finished archive folder to an external drive or private cloud backup.',
      },
    ],
  },
  miniTable: {
    title: 'Realistic Pacing & Plan Picker',
    subtitle:
      'Estimate how many videos you need to save before your billing cycle closes and match the lowest-cost plan (Standard Monthly includes a 7-day refund; Lifetime Pro is non-refundable).',
    headers: ['Archive Scope', 'Recommended Plan', 'Price', 'Why It Fits'],
    rows: [
      {
        href: '/blog/download-skool-videos-free',
        cells: [
          '1–5 key clips or reference lessons',
          'Free Trial',
          '$0 (5 downloads in total)',
          'Test all 5 Skool players and save your top lessons with no credit card upfront',
        ],
      },
      {
        href: '/#pricing',
        cells: [
          '1–2 full courses in a weekend sprint',
          'Standard Monthly',
          '$25/month (cancel anytime)',
          'Unlimited downloads for a one-off backup before canceling a membership',
        ],
      },
      {
        highlight: true,
        href: '/#pricing',
        cells: [
          'Multiple communities / ongoing cohorts',
          'Lifetime Pro',
          '$49 one-time (early-bird)',
          'Pays for itself in 2 months with unlimited future archives (non-refundable; test with 5 free downloads first)',
        ],
      },
    ],
  },
  infoCards: {
    title: 'Practical Archival Organization',
    subtitle:
      'Small organizational habits prevent scrambled lesson lists, forgotten Community replays, and last-minute storage headaches.',
    columns: 3,
    cards: [
      {
        badge: 'Folder Template',
        title: 'Numbered Module Folder Structure',
        body: 'Without leading two-digit numbers, operating systems sort MP4 files alphabetically and break lesson order. Set up clean module folders before saving your first video:',
        codeSnippet:
          'Skool-Archive/\n  Course-Name/\n    01-Module-Name/\n      01-Lesson-Title.mp4\n      01-Worksheet.pdf\n    02-Coaching-Replays/\n      2026-10-15-Weekly-QA.mp4',
      },
      {
        badge: 'Community Feed',
        title: 'Checking Community Posts & Attachments',
        body: 'In many paid Skool groups, half the coaching value lives in the Community feed (weekly Q&As, hot-seat reviews, guest workshops) rather than the Classroom. Filter the feed for video posts, save each MP4 into a dated replays folder, and manually download attached PDFs or copy Google Docs and Notion links.',
        linkLabel: 'Read the Loom embed guide →',
        linkHref: '/blog/download-loom-videos-from-skool',
      },
      {
        badge: 'Storage & Devices',
        title: 'Disk Budget & Mobile Offline Transfer',
        body: 'Standard 1080p H.264 MP4 video typically uses 500 MB to 1.2 GB per hour, so a 10-hour (30-lesson) course needs roughly 5 GB to 12 GB of free drive space. Download on desktop Chrome, Edge, Brave, or Opera first, then transfer the MP4 folder to your phone or tablet via USB, AirDrop, or private cloud sync.',
        linkLabel: 'See 4-step download guide →',
        linkHref: '/blog/how-to-download-skool-videos',
      },
    ],
  },
  troubleshooting: {
    title: 'Pre-Expiry Backup Troubleshooting',
    subtitle:
      'Quick fixes for the three issues that most often interrupt a course archive close to a billing deadline.',
    items: [
      {
        symptom: 'Session expired or lessons locked mid-batch',
        cause:
          'Your Skool login cookie timed out mid-session, or your paid membership/cohort billing period closed while archiving.',
        fix: 'Refresh and sign back into Skool immediately if your membership is still active. If access has already closed, neither Skool nor the extension can bypass locked modules—always start 3 to 5 days early.',
      },
      {
        symptom: 'Missing embedded replays or Download button not appearing',
        cause:
          'Embedded YouTube, Loom, Vimeo, or Wistia lessons sometimes show a cover thumbnail before mounting the player, or require a creator-shared password in the lesson notes.',
        fix: 'Click play briefly so the video stream initializes, unlock any creator-shared embed password first, and refresh the tab if the extension was installed while Skool was already open.',
      },
      {
        symptom: 'Running low on storage during a large multi-module archive',
        cause:
          '1080p course recordings average 500 MB to 1.2 GB per hour (5 GB to 12 GB for a 10-hour course), filling small laptop SSDs quickly.',
        fix: 'Check available storage before starting, select 720p for talking-head coaching calls where 1080p is unnecessary, and move completed module folders onto an external drive as you go.',
      },
    ],
  },
  showDemoVideo: true,
  demoHeading: 'See how fast per-lesson MP4 saving works',
  demoSubtext:
    'Open each module lesson, click Download, choose your quality, and save standard MP4 files straight into your local course folders.',
  faqs: [
    {
      q: 'Can I download Skool videos after my membership has expired?',
      a: 'No. Video Saver for Skool works inside your active logged-in session and only saves videos you can currently play. Once your access expires and lessons lock, nothing can be downloaded.',
    },
    {
      q: 'Can I download a whole course with one click?',
      a: 'No. Videos are saved one lesson at a time as you open each page and click Download, so start a few days before your billing date to finish without rushing.',
    },
    {
      q: 'What if a course mixes Skool videos with YouTube, Loom and Vimeo?',
      a: "Video Saver for Skool automatically detects Skool's native player (Mux/HLS), YouTube, Loom, Vimeo, and Wistia and saves each as an MP4. It only works on videos actively playing in your logged-in Skool tab and cannot bypass password locks.",
    },
    {
      q: 'How much disk space will a course need?',
      a: 'Using standard 1080p H.264 MP4 bitrates (~500 MB to 1.2 GB per hour depending on screen motion), a 10-hour or 30-lesson course typically requires around 5 GB to 12 GB of free space. Check available storage before starting.',
    },
    {
      q: 'Which plan should I choose to archive one course?',
      a: 'Test your setup with the 5 free downloads in total first. If you are backing up one community before canceling, Standard Monthly ($25/month, cancel anytime) is usually the cheapest fit; if you archive multiple communities over several months, Lifetime Pro ($49 one-time) pays for itself in two months. See the step-by-step Skool download guide to begin.',
    },
  ],
  relatedLinks: [
    {
      label: 'How to Download Skool Videos to MP4',
      href: '/blog/how-to-download-skool-videos',
      desc: 'Full step-by-step setup guide across all 5 video players supported inside Skool classrooms.',
      tag: 'Step-by-Step Guide',
    },
    {
      label: 'How to Download Skool Videos for Free',
      href: '/blog/download-skool-videos-free',
      desc: 'See how the 5 free downloads in total work and how to test every player before upgrading.',
      tag: 'Free Plan',
    },
    {
      label: 'Is It Legal to Download Skool Videos?',
      href: '/blog/is-it-legal-to-download-skool-videos',
      desc: 'Understand personal offline study boundaries, Skool Terms of Service, creator rules, and DMCA compliance.',
      tag: 'Rules & FAQ',
    },
  ],
  ctaHeadline: 'Start backing up your course while access is active',
  ctaSubtext:
    'Test your classroom lessons with 5 downloads in total free (no credit card required), then archive unlimited lessons with Standard Monthly ($25/month, 7-day refund) or Lifetime Pro ($49 one-time, non-refundable).',
};

export const isItLegalToDownloadSkoolVideosGuide: GuidePageData = {
  slug: 'is-it-legal-to-download-skool-videos',
  categoryLabel: 'Rules & FAQ',
  badgeLabel: 'Responsible Use',
  title: 'Is It Legal to Download Skool Videos? Personal Use and Terms',
  subtitle:
    'A plain-English look at U.S. fair use (17 U.S.C. §107), DMCA §512, Skool’s Terms of Service, creator rules, and the clear line between personal offline study and redistribution.',
  readingTime: '6 min read',
  updatedLabel: '23 Nov 2026',
  updatedIso: '2026-11-23',
  publishedLabel: '7 Nov 2026',
  publishedIso: '2026-11-07',
  noticeBanner:
    "General information only — this guide is not legal advice. Always check your local copyright laws and your community's terms.",
  quickSummary: {
    headline: 'Is downloading Skool videos legal?',
    body: "It depends on your country's copyright laws, Skool's Terms of Service, and your course creator's rules. Keeping a private offline copy of a lesson you already have legitimate access to for personal study is treated differently from sharing, uploading, or reselling it. Distributing someone else's course without permission is copyright infringement in most jurisdictions and violates our Terms of Service.",
    quickSpecs: [
      { label: 'Intended Use', value: 'Personal offline study only' },
      { label: 'Access Needed', value: 'Legitimate active course access' },
      { label: 'Sharing or Reselling', value: 'Prohibited under our Terms' },
      { label: 'Processing', value: '100% local in your browser' },
    ],
  },
  splitExplainer: {
    title: 'Personal Offline Study vs. Prohibited Redistribution',
    subtitle:
      'Copyright law and platform contracts draw a firm boundary between private review of lessons you already paid to access and distributing copies to anyone else.',
    left: {
      badge: 'Personal & Owner Use',
      title: 'Personal Offline Study & Creator Backups',
      tone: 'good',
      points: [
        'Watching a lesson you already have legitimate access to offline (for example, on a flight) on your private device',
        'Keeping a strictly personal study archive before a cohort ends, where permitted by community rules',
        'Course creators backing up their own classroom recordings or migrating legacy Loom or Vimeo lessons',
        'Using built-in creator download buttons or attached PDFs/MP4s first whenever provided',
      ],
      footer:
        'Even for personal study, always check your community’s About tab and ask the creator if rules are unclear.',
    },
    right: {
      badge: 'Not Allowed',
      title: 'Prohibited Redistribution & Copyright Infringement',
      tone: 'warn',
      points: [
        'Sharing a Google Drive, Mega, or ZIP folder of saved lessons with non-members or coworkers who did not pay',
        'Uploading lessons to YouTube, Telegram, Discord, or torrent sites (direct infringement subject to DMCA §512 takedowns)',
        "Reselling, repackaging, or republishing another creator's course content without express written permission",
        'Sharing paid Skool logins or attempting to bypass paywalls, drip schedules, or password-protected embeds',
      ],
      footer:
        'Violating creator copyrights breaks both applicable law and Video Saver for Skool’s Terms of Service.',
    },
  },
  infoCards: {
    title: '4 Practical Checks Before Downloading',
    subtitle:
      'Two frameworks apply whenever you save a course video: statutory copyright law and private contract terms. Review all four checks first.',
    columns: 2,
    cards: [
      {
        badge: 'Check 1',
        title: '1. Active Authorized Access',
        body: 'Confirm you are logged into your own paid or authorized Skool account. Video Saver for Skool runs 100% locally inside your active Chrome, Edge, Brave, or Opera session—it never uploads videos to our servers and cannot unlock paywalls, drip schedules, or password-protected embeds.',
      },
      {
        badge: 'Check 2',
        title: '2. Community & Creator Terms',
        body: "Accounts are governed by Skool's Terms of Service and each community's own rules in the About tab or welcome module. Some creators welcome offline personal copies; others explicitly restrict downloads. If a creator turned off built-in Loom/embed downloads or rules are silent, ask first.",
        linkLabel: 'Read our Terms of Service →',
        linkHref: '/terms',
      },
      {
        badge: 'Check 3',
        title: '3. Local Copyright & Private-Copying Laws',
        body: 'Under U.S. Fair Use (17 U.S.C. §107), courts weigh four factors: purpose and character of the use, nature of the work, amount used, and effect on the market. Personal offline study is fact-dependent and not automatically fair use; EU, UK, and other countries apply their own private-copying or fair-dealing statutes.',
      },
      {
        badge: 'Check 4',
        title: '4. Respecting Creator Controls & DMCA',
        body: 'Under DMCA 17 U.S.C. §512(c), rights holders can issue takedown notices against publicly re-uploaded course material. Course creators or rights holders with a concern about how this tool interacts with their content can email hello@skoolvideosaver.com (Foundry One LLC) with subject line "Creator concern".',
        linkLabel: 'View our DMCA Policy →',
        linkHref: '/dmca',
      },
    ],
  },
  showDemoVideo: false,
  faqs: [
    {
      q: 'Does Skool have a built-in offline download feature?',
      a: "Most Skool classroom lessons do not offer a built-in offline download button because videos stream through Skool's native Mux player or embeds from YouTube, Loom, Vimeo, or Wistia. A creator may still enable downloads inside an embed or attach downloadable files beneath a lesson.",
    },
    {
      q: 'Can I share downloaded Skool videos with a coworker or study partner?',
      a: "No, not without the creator's explicit permission. Keep any personal downloads strictly on your own devices, and ask the creator about team or multi-seat licenses if a colleague needs access.",
    },
    {
      q: 'Can I download a course someone shared with me?',
      a: 'Only if you hold legitimate access of your own. Video Saver for Skool only saves streams your logged-in account can already play, and sharing paid course logins violates both community rules and our Terms.',
    },
    {
      q: 'Does Video Saver for Skool bypass paywalls or locked modules?',
      a: 'No. It cannot open locked modules, drip-scheduled lessons, or password-protected embeds you cannot already unlock and play in your browser.',
    },
    {
      q: 'Does Video Saver for Skool keep a copy of my videos?',
      a: 'No. Streams are converted into MP4 files locally inside your browser and are never uploaded to or stored on our servers.',
    },
    {
      q: 'Is it legal where I live?',
      a: 'That depends on copyright law in your country and the contract terms of Skool and the community you joined. This article is general information, not legal advice; consult a lawyer if you need a legal opinion on your circumstances.',
    },
    {
      q: 'What tools and guides should I read next?',
      a: 'To learn the step-by-step workflow, read how to download Skool videos, review the course backup checklist, or compare options in Skool video downloader alternatives.',
    },
  ],
  relatedLinks: [
    {
      label: 'Save a Skool Course Before Membership Expires',
      href: '/blog/save-skool-course-before-membership-expires',
      desc: 'Follow our interactive 6-step checklist to archive your authorized classroom lessons neatly for personal review.',
      tag: 'Archival Checklist',
    },
    {
      label: 'How to Download Skool Videos to MP4',
      href: '/blog/how-to-download-skool-videos',
      desc: 'Step-by-step workflow for saving Skool native Mux, YouTube, Loom, Vimeo, and Wistia lessons locally.',
      tag: 'Step-by-Step Guide',
    },
    {
      label: 'Terms of Service (Foundry One LLC)',
      href: '/terms',
      desc: 'Review personal archival use terms, license rules, and our refund policy (7-day refund on Monthly; Lifetime Pro non-refundable).',
      tag: 'Legal Policy',
    },
  ],
  ctaHeadline: 'Keep a private offline copy of your authorized lessons',
  ctaSubtext:
    'Built by Foundry One LLC strictly for personal offline study of Skool videos you already have access to. Test with 5 downloads in total free—100% local in your browser, $25/month (7-day refund) or $49 Lifetime Pro (non-refundable).',
};

export const GUIDES_BATCH2: Record<string, GuidePageData> = {
  [downloadSkoolVideosFreeGuide.slug]: downloadSkoolVideosFreeGuide,
  [saveSkoolCourseBeforeExpiryGuide.slug]: saveSkoolCourseBeforeExpiryGuide,
  [isItLegalToDownloadSkoolVideosGuide.slug]: isItLegalToDownloadSkoolVideosGuide,
};
