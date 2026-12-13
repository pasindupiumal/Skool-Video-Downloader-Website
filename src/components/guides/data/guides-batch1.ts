import type { GuidePageData } from '../types';

export const GUIDES_BATCH1: Record<string, GuidePageData> = {
  'how-to-download-skool-videos': {
    slug: 'how-to-download-skool-videos',
    categoryLabel: 'Guide',
    badgeLabel: '5 Players Supported',
    title: 'How to Download Skool Videos to MP4 (Step-by-Step Guide)',
    subtitle:
      'Check if your creator enabled built-in downloads, identify which video host powers each lesson, and save accessible Skool classroom and community videos locally as MP4 files in four steps.',
    readingTime: '8 min read',
    updatedLabel: '13 Dec 2026',
    updatedIso: '2026-12-13',
    publishedLabel: '6 May 2026',
    publishedIso: '2026-05-06',
    quickSummary: {
      headline: 'Quick Answer: How do I download Skool videos?',
      body: "Check first whether your course creator enabled a built-in download icon or attached files under the lesson. If not, install the Video Saver for Skool extension in Chrome, Edge, Brave, or Opera, open a Skool classroom lesson or community post while logged in, and click Download. It detects Skool's native player (Mux/HLS), YouTube, Loom, Vimeo, and Wistia, saving an MP4 locally in your browser.",
      quickSpecs: [
        {
          label: 'Supported Players',
          value: 'Skool Native (Mux/HLS), YouTube, Loom, Vimeo, Wistia',
        },
        {
          label: 'Output Format',
          value: 'Standard H.264/AAC MP4 (up to 1080p / source quality)',
        },
        {
          label: 'Processing',
          value: '100% local in browser (zero uploads)',
        },
        {
          label: 'Trial & Plans',
          value: '5 downloads in total, then $25/mo or $49 one-time',
        },
      ],
    },
    showHeroActions: true,
    ctaPrimaryLabel: 'Add to Chrome — 5 free downloads',
    ctaSecondaryLabel: '$49 Lifetime Pro (one-time)',
    steps: {
      title: 'Save Any Skool Video in 4 Steps',
      subtitle:
        'First check whether your creator already enabled a Loom/Vimeo download icon or attached course files below the video. When no official button exists and your community permits personal offline study, follow these four steps.',
      items: [
        {
          step: 1,
          title: 'Install the Chrome extension',
          detail:
            'Add Video Saver for Skool from the Chrome Web Store to Chrome, Edge, Brave, or Opera on Windows, macOS, or Linux.',
        },
        {
          step: 2,
          title: 'Start with 5 free downloads',
          detail:
            'You get 5 downloads in total on the free trial with no credit card and no sign-in required upfront. Failed downloads do not count.',
        },
        {
          step: 3,
          title: 'Open the lesson or community post',
          detail:
            'Log in to Skool, open the Classroom module or Community feed post, and press play briefly if the lesson shows a static cover thumbnail.',
        },
        {
          step: 4,
          title: 'Click Download and save the MP4',
          detail:
            'Click the Download button on the top right of the player (or the toolbar icon), pick your preferred resolution, and save the MP4 locally.',
        },
      ],
    },
    playerMatrix: {
      title: 'All 5 Skool Video Players Supported From One Button',
      subtitle:
        'Skool courses frequently mix players across modules—Mux uploads in lessons, unlisted YouTube coaching replays in the Community feed, and Loom, Vimeo, or Wistia walkthroughs. Video Saver for Skool handles all five automatically.',
      players: [
        {
          name: 'Skool Native (Mux / HLS)',
          format: '.m3u8 / .ts streams',
          notes:
            'Skool serves native uploads as segmented HLS playlists instead of one file. The extension fetches segments in your active tab and merges them locally into one MP4.',
        },
        {
          name: 'YouTube Embeds',
          format: 'Embedded iframe',
          notes:
            'Commonly used for weekly Q&A calls and coaching replays. Saves video and audio tracks together as a standard MP4 right inside the Chrome Web Store build.',
        },
        {
          name: 'Loom Embeds',
          format: 'Embedded player',
          notes:
            'Popular for screen-share walkthroughs. Check whether the creator enabled Loom’s native download icon first; otherwise save any Loom playing in your active session.',
          guideHref: '/blog/download-loom-videos-from-skool',
          guideLabel: 'Loom download guide →',
        },
        {
          name: 'Vimeo Embeds',
          format: 'Domain-locked iframe',
          notes:
            'Creators often restrict Vimeo playback to skool.com. Runs inside your logged-in Skool tab so domain-locked lessons resolve cleanly without 403 errors.',
          guideHref: '/blog/download-vimeo-videos-from-skool',
          guideLabel: 'Vimeo download guide →',
        },
        {
          name: 'Wistia Embeds',
          format: 'Custom HLS / .bin',
          notes:
            'Wistia overrides the right-click menu and streams adaptive HLS chunks. Video Saver for Skool detects the live stream and saves a clean local MP4.',
          guideHref: '/blog/download-wistia-videos-from-skool',
          guideLabel: 'Wistia download guide →',
        },
      ],
    },
    miniTable: {
      title: 'Ways to Download Skool Videos Compared',
      subtitle:
        'Browser extensions handle login cookies and player detection automatically, while terminal tools and screen recorders trade setup time or real-time recording wait for $0 cost.',
      headers: ['Method', 'Skool Players Covered', 'Effort', 'Cost'],
      rows: [
        {
          cells: [
            'Video Saver for Skool (extension)',
            'Native (Mux/HLS), YouTube, Loom, Vimeo, Wistia',
            'One click per lesson',
            '5 downloads in total free, then $25/mo (7-day refund) or $49 one-time (non-refundable)',
          ],
          highlight: true,
        },
        {
          cells: [
            'yt-dlp + ffmpeg (CLI)',
            'Any stream you supply a URL and cookies for',
            'Manual DevTools + terminal steps per lesson',
            'Free, open source',
          ],
          href: '/blog/yt-dlp-vs-extension-for-skool-videos',
        },
        {
          cells: [
            'Online "paste a URL" sites',
            'Public Loom or YouTube links only',
            'Low, but fails on private/domain-locked lessons',
            'Free or ad-supported',
          ],
        },
        {
          cells: [
            'Screen recording (OBS, QuickTime)',
            'Anything you can play on screen',
            'Real-time 1:1 playback wait per video',
            'Free',
          ],
        },
      ],
    },
    infoCards: {
      title: 'Browsers, Local Privacy, Mobile & Course Storage',
      subtitle:
        'Everything to know before saving a full module or transferring videos to your phone or tablet.',
      columns: 3,
      cards: [
        {
          badge: 'Desktop Browsers',
          title: 'Chrome, Edge, Brave & Opera',
          body: 'Runs on Windows, macOS, and Linux in desktop Chromium browsers. Skool’s iOS/Android apps and mobile Safari do not run Chrome extensions—save MP4s on your computer first, then transfer via AirDrop, iCloud Drive, Google Drive, or USB.',
        },
        {
          badge: 'Local Processing',
          title: 'Private In-Browser Conversion',
          body: 'Video segments stream directly from the host CDN into your browser and mux into an H.264/AAC MP4 on your machine. Neither video bytes nor Skool session cookies are uploaded to third-party transcoding servers.',
        },
        {
          badge: 'Storage & Workflow',
          title: 'Per-Lesson Control & Disk Planning',
          body: 'Lessons save one at a time across both Classroom modules and Community feed posts. Plan roughly 500 MB–1.2 GB per hour of 1080p MP4 (about 5–12 GB for a 10-hour course) and organize into numbered folders.',
          linkLabel: 'Course backup checklist →',
          linkHref: '/blog/save-skool-course-before-membership-expires',
        },
      ],
    },
    troubleshooting: {
      title: 'Troubleshooting Common Download Issues',
      subtitle:
        'Most missing-button or interrupted-download errors come down to lazy-loaded cover thumbnails, expired signed CDN URLs, or community access locks.',
      items: [
        {
          symptom: 'The Download button does not appear on a lesson',
          cause:
            'Skool wraps many third-party embeds and Mux streams behind a static cover thumbnail until playback initializes, or the extension is toggled off.',
          fix: 'Click play on the video for a second so the iframe or Mux player mounts. If it still does not appear, refresh the lesson page and verify Video Saver for Skool is enabled in chrome://extensions.',
        },
        {
          symptom: 'A Loom or Vimeo lesson asks for a password or login',
          cause:
            'Video Saver for Skool runs inside your active session and cannot bypass passwords, workspace locks, or restricted embeds your account cannot play.',
          fix: 'Enter the password shared by your creator inside the embedded player first so playback starts normally, then click Download. Check our Loom or Vimeo player guides for host-specific details.',
        },
        {
          symptom: 'A download stalls or stops partway through',
          cause:
            'Signed CDN stream URLs can expire when a Skool lesson tab sits idle for too long.',
          fix: 'Refresh the lesson page so the player obtains fresh stream URLs, press play briefly, and click Download again. Failed downloads do not count against your 5 downloads in total trial allowance.',
        },
        {
          symptom: 'The lesson is locked, greyed out, or creator disabled downloads',
          cause:
            'The extension only accesses videos your logged-in Skool account can currently play and cannot unlock paywalls, drip-scheduled modules, or expired memberships.',
          fix: 'Check your community About tab and creator rules before saving. Keep any downloaded MP4 strictly for personal offline study, and never share or re-upload course files.',
        },
      ],
    },
    showDemoVideo: true,
    demoHeading: 'Watch the 28-second walkthrough',
    demoSubtext:
      'Open a Skool lesson, click Download, pick your resolution, and save a standard MP4 locally.',
    faqs: [
      {
        q: 'How do I download Skool videos to my computer as MP4?',
        a: 'Install the Video Saver for Skool extension in Chrome, Edge, Brave, or Opera on Windows, macOS, or Linux. Log in to Skool, open a lesson or community post you have access to, click the Download button on the video, choose a quality, and save the MP4 file.',
      },
      {
        q: 'Which Skool video players are supported?',
        a: "Skool's native player (Mux/HLS), YouTube, Loom, Vimeo, and Wistia embeds actively playing in your logged-in Skool session.",
      },
      {
        q: 'Can I download Skool videos for free?',
        a: 'Yes. Video Saver for Skool includes 5 downloads in total with no credit card required, and failed downloads do not count against that allowance. Read the free Skool video download guide to see how the trial compares with yt-dlp.',
      },
      {
        q: 'Can I download Skool videos on my phone or iPad?',
        a: 'No. Video Saver for Skool is a desktop Chromium extension for Chrome, Edge, Brave, and Opera, so it does not run in mobile Safari or the Skool iOS/Android apps. Download lessons as MP4s on a desktop computer, then transfer them to your phone or tablet.',
      },
      {
        q: 'Does Video Saver for Skool work on Mac, Windows and Linux?',
        a: 'Yes. It works in Chrome, Edge, Brave, and Opera on Windows, macOS, and Linux.',
      },
      {
        q: 'Can I download a Skool video after my membership has ended?',
        a: 'No. The extension relies on your logged-in Skool session and only saves videos you can currently play. Back up important lessons before access ends using our course backup checklist.',
      },
      {
        q: 'Is it legal to download Skool videos for offline viewing?',
        a: "It depends on your country's copyright laws and your community's and Skool's terms. Video Saver for Skool is intended strictly for personal offline study of content you can already access, and redistribution is prohibited under our Terms. This is general information, not legal advice; read is it legal to download Skool videos?.",
      },
      {
        q: 'How does Video Saver for Skool compare with other Skool downloaders?',
        a: 'As of 7 November 2026 on the Chrome Web Store, Downloader for Skool (serp.co) lists 3 free downloads and plans from $37/month, and Skool Video Download Tools (A5) lists up to 3 free downloads with no published price. Video Saver for Skool includes 5 downloads in total free, supports YouTube embeds, and costs $25/month (with a 7-day refund policy) or $49 one-time for Lifetime Pro (non-refundable). Read the full alternatives comparison, Video Saver for Skool vs Downloader for Skool, and vs Skool Video Download Tools.',
      },
    ],
    relatedLinks: [
      {
        tag: 'Free Plan',
        label: 'How to Download Skool Videos for Free',
        href: '/blog/download-skool-videos-free',
        desc: 'See what the 5 downloads in total include, how failed downloads are handled, and how the trial compares with free CLI options.',
      },
      {
        tag: 'Comparison',
        label: 'Skool Video Downloader Alternatives (2026)',
        href: '/blog/skool-video-downloader-alternatives',
        desc: 'Compare all 10+ verified Chrome Web Store extensions, off-store tools, and open-source CLIs side by side.',
      },
      {
        tag: 'Checklist',
        label: 'Save a Skool Course Before Membership Expires',
        href: '/blog/save-skool-course-before-membership-expires',
        desc: 'Interactive archival checklist for organizing modules, checking players, and backing up lessons before renewal.',
      },
    ],
  },

  'download-loom-videos-from-skool': {
    slug: 'download-loom-videos-from-skool',
    categoryLabel: 'Player Guide',
    badgeLabel: 'Loom Embeds',
    title: 'How to Download Loom Videos from Skool Lessons to MP4',
    subtitle:
      'Learn how embedded Loom recordings work inside Skool classrooms, how to check creator permissions first, and how to save accessible Loom lessons locally as standard MP4 files.',
    readingTime: '5 min read',
    updatedLabel: '13 Dec 2026',
    updatedIso: '2026-12-13',
    publishedLabel: '7 Nov 2026',
    publishedIso: '2026-11-07',
    quickSummary: {
      headline: 'Quick Answer: How do I download a Loom video from Skool?',
      body: "First check whether the creator enabled Loom's own download icon in the player toolbar. If not, and your community allows personal offline study copies, install Video Saver for Skool in Chrome, Edge, Brave, or Opera, open the Skool lesson so the Loom player loads, and click Download to save the video locally as an MP4.",
      quickSpecs: [
        { label: 'Target Player', value: 'Loom embeds inside Skool lessons' },
        {
          label: 'Also Handles',
          value: 'Skool Native (Mux/HLS), YouTube, Vimeo, Wistia',
        },
        { label: 'Output', value: 'Standard H.264/AAC MP4, source quality' },
        {
          label: 'Trial & Plans',
          value: '5 downloads in total, then $25/mo or $49 one-time',
        },
      ],
    },
    showHeroActions: true,
    steps: {
      title: 'Step-by-Step: Save an Embedded Loom Video',
      subtitle:
        'Make sure the Loom iframe actually mounts in your logged-in Skool tab before clicking Download, since some lessons wrap the embed behind a static thumbnail cover until you click play.',
      items: [
        {
          step: 1,
          title: 'Install the extension',
          detail:
            'Add Video Saver for Skool from the Chrome Web Store to Chrome, Edge, Brave, or Opera on Windows, macOS, or Linux (5 downloads in total free).',
        },
        {
          step: 2,
          title: 'Open the lesson or post',
          detail:
            'Log in to Skool and navigate to the Classroom module or Community post containing the embedded Loom recording.',
        },
        {
          step: 3,
          title: 'Mount the Loom player',
          detail:
            'If the lesson displays a static thumbnail cover, click play for a second so the Loom iframe loads and the Download button appears.',
        },
        {
          step: 4,
          title: 'Click Download and save MP4',
          detail:
            'Click Download on the video (or click the toolbar icon), pick your quality, and save the standard H.264/AAC .mp4 file locally.',
        },
      ],
    },
    splitExplainer: {
      title: 'Built-In Loom Download vs. Local In-Browser MP4 Capture',
      subtitle:
        'Always check whether the creator turned on Loom’s built-in download icon first, and verify community guidelines before archiving lessons for personal offline study.',
      left: {
        badge: 'Check First',
        title: "Creator Enabled Loom's Built-In Download Icon",
        tone: 'good',
        points: [
          'Look in the corner of the embedded Loom toolbar for Loom’s native download arrow.',
          'When enabled in the creator’s workspace settings, use that official option first—zero extension required.',
          'When disabled, treat it as a signal to check your community About tab or ask the creator before saving.',
        ],
        footer:
          'Course creators with questions or removal requests can contact hello@skoolvideosaver.com or review /dmca.',
      },
      right: {
        badge: 'Local In-Browser',
        title: 'Embedded Loom Playing in Your Logged-In Skool Tab',
        tone: 'ours',
        points: [
          'Detects the embedded Loom player directly inside your active Skool session—no hunting for hidden URLs in DevTools.',
          'Remote "paste a Loom link" websites usually fail on private Skool embeds because their servers lack your session context.',
          'Handles mixed-player courses seamlessly alongside Skool native (Mux/HLS), YouTube, Vimeo, and Wistia.',
        ],
        footer:
          'Strict personal offline study only—never share, re-upload, or resell downloaded lessons.',
      },
    },
    miniTable: {
      title: 'Ways to Save a Loom Video From Skool',
      subtitle:
        'Compare Loom’s built-in icon, local browser extensions, external URL websites, and command-line workflows.',
      headers: [
        'Method',
        'Private Skool-Embedded Looms',
        'Mixed-Player Courses',
        'Where It Runs',
      ],
      rows: [
        {
          cells: [
            "Loom's own download button",
            "Only where the creator's workspace allows downloads",
            'Loom only',
            'Loom',
          ],
        },
        {
          cells: [
            'Video Saver for Skool',
            'Works on Loom embeds playing in your logged-in Skool tab',
            'Skool native (Mux/HLS), YouTube, Loom, Vimeo, Wistia',
            'Locally in your browser',
          ],
          highlight: true,
        },
        {
          cells: [
            'Online "paste a Loom link" sites',
            'Generally fail without public sharing enabled',
            'Usually public Loom or YouTube links only',
            'Remote servers',
          ],
        },
        {
          cells: [
            'yt-dlp + DevTools',
            'Possible manually with embed URLs, cookies, and referer headers',
            'Requires repeating manual steps per host',
            'Your terminal',
          ],
          href: '/blog/yt-dlp-vs-extension-for-skool-videos',
        },
      ],
    },
    troubleshooting: {
      title: 'Troubleshooting Embedded Loom Downloads',
      subtitle:
        'Quick fixes for password-protected Loom embeds, missing buttons, audio output, and creator settings.',
      items: [
        {
          symptom: 'The embedded Loom asks for a password or workspace login',
          cause:
            'Video Saver for Skool cannot bypass Loom passwords, private workspace locks, or restricted embeds that refuse playback in your tab.',
          fix: 'Enter the lesson password shared by your creator in the notes below the video so playback starts normally in your browser, then click Download.',
        },
        {
          symptom: 'The Download button does not appear on the Loom lesson',
          cause:
            'Skool often shows a static thumbnail cover image until you click play, so the Loom iframe has not mounted yet.',
          fix: 'Press play briefly to mount the Loom iframe, wait two seconds for the Download button to appear, or refresh the page and confirm the extension is active.',
        },
        {
          symptom: 'Checking video quality and whether audio is included',
          cause:
            'Embedded screen-share recordings sometimes serve adaptive streams with separate audio tracks.',
          fix: 'Video Saver for Skool saves embedded Loom videos as standard H.264 video with AAC audio in a single .mp4 file at the best quality offered by the embed.',
        },
        {
          symptom: 'Creator disabled Loom downloads in workspace settings',
          cause:
            'Turning off Loom’s download icon may indicate the creator prefers lessons stay inside Skool.',
          fix: 'Check your community’s About tab or onboarding rules and ask the creator if unsure. Only keep personal offline study copies you are permitted to save, and never share or re-upload.',
        },
      ],
    },
    showDemoVideo: true,
    demoHeading: 'Watch Video Saver for Skool in action',
    demoSubtext:
      'One Download button across Loom walkthroughs, Skool native lessons, YouTube replays, Vimeo, and Wistia.',
    faqs: [
      {
        q: 'How do I find the Loom link if it is hidden in a Skool lesson?',
        a: 'You do not need to hunt for the URL in DevTools. Once you click play and the embedded Loom iframe mounts, Video Saver for Skool detects the player on the page and adds a Download button to it.',
      },
      {
        q: 'Should I download a Loom video if the creator disabled downloads?',
        a: "Check your community guidelines and ask the creator first. When a creator turns off Loom's built-in download icon, it often indicates they want lessons watched inside Skool. Only save videos you are permitted to keep for personal offline study, and never share or upload the files.",
      },
      {
        q: 'Does the saved Loom video include audio?',
        a: 'Yes. Embedded Loom videos are saved as standard MP4 files containing both H.264 video and AAC audio at the best quality offered by the embed.',
      },
      {
        q: 'Can I download Loom videos from Skool for free?',
        a: 'Yes, within the free allowance of 5 downloads in total (one-time trial, no credit card required). After that, unlimited downloads cost $25/month (7-day refund policy) or $49 one-time for Lifetime Pro (non-refundable). See the free-plan guide.',
      },
      {
        q: 'Does it work on Loom videos in community posts and comments?',
        a: 'Yes. The extension detects embedded Loom players on any Skool page you have opened—whether in the Classroom or the Community feed—once the player loads.',
      },
      {
        q: 'What if other lessons in my course use a different player?',
        a: "Skool's native player (Mux/HLS), YouTube, Vimeo, and Wistia are all supported from the same Download button. See our checklist for saving a Skool course before your membership expires.",
      },
    ],
    relatedLinks: [
      {
        tag: 'Vimeo',
        label: 'Download Vimeo Videos from Skool Lessons',
        href: '/blog/download-vimeo-videos-from-skool',
        desc: 'How domain-locked Vimeo embeds work inside Skool classrooms and how to save accessible lessons locally.',
      },
      {
        tag: 'Wistia',
        label: 'Download Wistia Videos from Skool Lessons',
        href: '/blog/download-wistia-videos-from-skool',
        desc: 'Why right-click fails on Wistia HLS embeds and how local browser conversion outputs clean MP4s.',
      },
      {
        tag: 'Pillar Guide',
        label: 'How to Download Skool Videos to MP4 (4 Steps)',
        href: '/blog/how-to-download-skool-videos',
        desc: 'Complete walkthrough covering all 5 Skool players, mobile transfer tips, and common troubleshooting.',
      },
    ],
  },

  'download-vimeo-videos-from-skool': {
    slug: 'download-vimeo-videos-from-skool',
    categoryLabel: 'Player Guide',
    badgeLabel: 'Vimeo Embeds',
    title: 'How to Download Vimeo Videos from Skool Lessons to MP4',
    subtitle:
      'Understand why online Vimeo URL downloaders fail on domain-locked Skool embeds, check creator settings first, and save accessible Vimeo lessons locally as MP4 files in four steps.',
    readingTime: '5 min read',
    updatedLabel: '13 Dec 2026',
    updatedIso: '2026-12-13',
    publishedLabel: '13 Dec 2026',
    publishedIso: '2026-12-13',
    quickSummary: {
      headline: 'Quick Answer: How do I download a Vimeo video from Skool?',
      body: "Check first if the creator enabled Vimeo's native download icon inside the player. If not, and your community allows personal offline study, install Video Saver for Skool in Chrome, Edge, Brave, or Opera, open the Skool lesson so the domain-locked Vimeo iframe loads in your logged-in tab, and click Download to save an MP4 locally.",
      quickSpecs: [
        { label: 'Target Player', value: 'Vimeo & domain-locked embeds in Skool' },
        {
          label: 'Also Handles',
          value: 'Skool Native (Mux/HLS), YouTube, Loom, Wistia',
        },
        { label: 'Output', value: 'Standard H.264/AAC MP4, up to source quality' },
        {
          label: 'Trial & Plans',
          value: '5 downloads in total, then $25/mo or $49 one-time',
        },
      ],
    },
    showHeroActions: true,
    steps: {
      title: 'Step-by-Step: Save an Embedded Vimeo Lesson from Skool',
      subtitle:
        'Works on any desktop Chromium browser (Windows, macOS, or Linux) for Vimeo lessons your logged-in Skool account can actively play.',
      items: [
        {
          step: 1,
          title: 'Install the extension',
          detail:
            'Add Video Saver for Skool from the Chrome Web Store to Chrome, Edge, Brave, or Opera. Includes 5 downloads in total free with no card or upfront sign-in.',
        },
        {
          step: 2,
          title: 'Log in to Skool and open the lesson',
          detail:
            'Open the Skool classroom module or community post containing the embedded or domain-locked Vimeo video.',
        },
        {
          step: 3,
          title: 'Let the Vimeo player initialize',
          detail:
            'If the lesson displays a static cover thumbnail first, click play for a second so the Vimeo iframe mounts and the Download button appears.',
        },
        {
          step: 4,
          title: 'Click Download and pick a resolution',
          detail:
            'Click Download next to the player (or the toolbar icon), pick 1080p or source quality, and save the merged H.264/AAC .mp4 file locally.',
        },
      ],
    },
    splitExplainer: {
      title: 'Why URL-Paste Sites Fail vs. Local In-Browser Session Detection',
      subtitle:
        'Creators routinely enable "Hide from Vimeo" and "Embed only on specific domains" (skool.com), which changes how the stream authorizes playback.',
      left: {
        badge: 'Blocked (403)',
        title: 'Online "Paste a Vimeo URL" Websites Fail',
        tone: 'warn',
        points: [
          'Remote downloader sites fetch URLs from external servers without skool.com in the HTTP Referer header.',
          'They have no access to your logged-in Skool browser tab or active session context.',
          'Vimeo rejects remote server requests on hidden/domain-locked lessons with a privacy error (403 Forbidden).',
        ],
        footer:
          'Always check first whether the creator enabled Vimeo’s built-in download icon inside the player toolbar.',
      },
      right: {
        badge: 'Works Locally',
        title: 'Video Saver for Skool Uses Your Active Tab',
        tone: 'ours',
        points: [
          'Detects the Vimeo stream directly inside your desktop Chromium browser while the embed is already authorized on screen.',
          'Merges adaptive HD video and audio tracks locally on your machine into a single standard .mp4 file.',
          'Zero remote server uploads—and handles Skool native, YouTube, Loom, and Wistia in the same course.',
        ],
        footer:
          'Intended strictly for personal offline study of lessons you already have legitimate access to.',
      },
    },
    miniTable: {
      title: 'Comparing Ways to Save Embedded Vimeo Lessons in Skool',
      subtitle:
        'Compare native Vimeo download buttons, local in-browser extensions, external URL sites, and yt-dlp.',
      headers: [
        'Method',
        'Domain-Locked Skool Vimeo Embeds',
        'Mixed-Player Courses',
        'Where Conversion Runs',
      ],
      rows: [
        {
          cells: [
            "Vimeo's built-in download icon",
            'Only when enabled in creator settings',
            'Vimeo only',
            'Vimeo',
          ],
        },
        {
          cells: [
            'Video Saver for Skool',
            'Works on Vimeo embeds playing in your active Skool tab',
            'Skool native (Mux/HLS), YouTube, Loom, Vimeo, Wistia',
            '100% locally in your browser',
          ],
          highlight: true,
        },
        {
          cells: [
            'Online "paste a Vimeo URL" sites',
            'Fails on domain-locked / hidden Vimeo lessons',
            'Public URLs only',
            'Remote third-party servers',
          ],
        },
        {
          cells: [
            'yt-dlp + DevTools',
            'Possible manually via player URL + --referer https://www.skool.com/',
            'Manual per-host terminal workflow',
            'Your local terminal',
          ],
          href: '/blog/yt-dlp-vs-extension-for-skool-videos',
        },
      ],
    },
    troubleshooting: {
      title: 'Troubleshooting Domain-Locked Vimeo Downloads',
      subtitle:
        'Fixes for lazy-loaded Vimeo iframes, password-protected embeds, expired stream tokens, and resolution selection.',
      items: [
        {
          symptom: 'The Download button does not show up on a Vimeo lesson',
          cause:
            'Skool wraps many Vimeo embeds behind a static preview thumbnail until you press play, delaying the iframe and stream manifest.',
          fix: 'Click play briefly so the Vimeo iframe mounts and loads the manifest, then wait two seconds for the Download button to appear.',
        },
        {
          symptom: 'External downloader gives 403 Forbidden or "Privacy restricted"',
          cause:
            'The creator enabled domain-level embedding (skool.com only) and hid the video from vimeo.com.',
          fix: 'Keep the lesson open inside skool.com and click Download via Video Saver for Skool directly inside your active browser tab rather than pasting the URL onto a remote website.',
        },
        {
          symptom: 'The Vimeo embed asks for a password or fails on an unlisted showcase',
          cause:
            'Video Saver for Skool cannot bypass Vimeo passwords or private showcase locks your account cannot play.',
          fix: 'Enter the lesson password provided by your community owner inside the player first so the video plays normally, then trigger Download.',
        },
        {
          symptom: 'Download stalls partway through or resolution options look limited',
          cause:
            'Vimeo signed CDN URLs expire when a tab sits idle for hours, and available resolutions match what Vimeo serves to that embed.',
          fix: 'Refresh the Skool lesson tab, let the Vimeo player reload, click Download again, and select 1080p or the highest available stream. Failed attempts never consume your 5 downloads in total.',
        },
      ],
    },
    showDemoVideo: true,
    demoHeading: 'Watch Video Saver for Skool save an embedded lesson',
    demoSubtext:
      'Merges adaptive video and audio locally inside your browser into a clean H.264/AAC MP4.',
    faqs: [
      {
        q: "Why can't I download a Skool Vimeo video with an online URL downloader?",
        a: 'Most Skool creators restrict Vimeo embeds so they only play on skool.com and stay hidden from vimeo.com. External downloader websites fetch URLs from their own servers without your Skool session or referer context, so Vimeo blocks them with an access error. Video Saver for Skool detects the authorized stream locally inside your active browser tab.',
      },
      {
        q: 'Does Video Saver for Skool download Vimeo audio and video together in one MP4?',
        a: 'Yes. Vimeo streams often separate high-resolution video and audio tracks via adaptive playlists. Video Saver for Skool merges video and audio locally inside your browser into a single standard H.264/AAC .mp4 file that plays on Windows, macOS, iOS, and Android.',
      },
      {
        q: 'Can it bypass password-protected or locked Vimeo lessons?',
        a: "No. The extension only works on Vimeo lessons your logged-in Skool account can actively play in your browser. If a creator locked a Vimeo video with a password, you must enter the creator's password in the player first so the lesson plays normally.",
      },
      {
        q: 'How many Vimeo lessons can I download for free?',
        a: 'You get 5 downloads in total on the free trial with no credit card required, and failed downloads do not count against that limit. For unlimited lessons afterward, plans are $25/month (7-day no-questions-asked refund policy) or $49 one-time for Lifetime Pro (non-refundable). See the free Skool download guide or pricing.',
      },
      {
        q: 'Does downloading Vimeo videos from Skool work on iPhone, iPad, or Android?',
        a: 'No. Chrome extensions only run on desktop Chromium browsers (Chrome, Edge, Brave, and Opera on Windows, macOS, or Linux). Save the MP4 lessons on your computer first, then transfer them to your phone or tablet via AirDrop, iCloud Drive, Google Drive, or USB.',
      },
      {
        q: 'What if my Skool course mixes Vimeo with Loom, Wistia, YouTube, or Skool native videos?',
        a: 'Video Saver for Skool detects all five players—Skool native (Mux/HLS), YouTube, Loom, Vimeo, and Wistia—from one Download button. You can also check our dedicated Loom guide and Wistia guide for player-specific tips.',
      },
    ],
    relatedLinks: [
      {
        tag: 'Loom',
        label: 'Download Loom Videos from Skool Lessons',
        href: '/blog/download-loom-videos-from-skool',
        desc: 'How embedded Loom screen-shares work in Skool, checking creator download icons, and local MP4 saving.',
      },
      {
        tag: 'Wistia',
        label: 'Download Wistia Videos from Skool Lessons',
        href: '/blog/download-wistia-videos-from-skool',
        desc: 'How Wistia HLS/m3u8 players work inside Skool lessons and how to convert streams locally to MP4.',
      },
      {
        tag: 'Pillar Guide',
        label: 'How to Download Skool Videos to MP4 (4 Steps)',
        href: '/blog/how-to-download-skool-videos',
        desc: 'Full step-by-step guide covering every player inside Skool classrooms and community feeds.',
      },
    ],
  },

  'download-wistia-videos-from-skool': {
    slug: 'download-wistia-videos-from-skool',
    categoryLabel: 'Player Guide',
    badgeLabel: 'Wistia Embeds',
    title: 'How to Download Wistia Videos from Skool Lessons to MP4',
    subtitle:
      'See why right-click fails on custom Wistia HLS players inside Skool lessons and how to convert accessible Wistia course videos locally into standard MP4 files with zero server uploads.',
    readingTime: '5 min read',
    updatedLabel: '13 Dec 2026',
    updatedIso: '2026-12-13',
    publishedLabel: '13 Dec 2026',
    publishedIso: '2026-12-13',
    quickSummary: {
      headline: 'Quick Answer: How do I download a Wistia video from Skool?',
      body: 'Wistia embeds in Skool stream via custom HLS players without a right-click save option. If your community allows personal offline study copies, install Video Saver for Skool in Chrome, Edge, Brave, or Opera, open the Skool lesson so the Wistia player initializes, and click Download to convert and save the lesson locally as a standard MP4.',
      quickSpecs: [
        { label: 'Target Player', value: 'Wistia HLS & custom embeds in Skool' },
        {
          label: 'Also Handles',
          value: 'Skool Native (Mux/HLS), YouTube, Loom, Vimeo',
        },
        { label: 'Output', value: 'Standard H.264/AAC MP4, local conversion' },
        {
          label: 'Trial & Plans',
          value: '5 downloads in total, then $25/mo or $49 one-time',
        },
      ],
    },
    showHeroActions: true,
    steps: {
      title: 'Step-by-Step: Save an Embedded Wistia Video from Skool',
      subtitle:
        'Four quick steps on any desktop Chromium browser (Chrome, Edge, Brave, or Opera across Windows, macOS, and Linux).',
      items: [
        {
          step: 1,
          title: 'Install the extension',
          detail:
            'Add Video Saver for Skool from the Chrome Web Store. You start with 5 downloads in total free, with no credit card or upfront account required.',
        },
        {
          step: 2,
          title: 'Open the Skool lesson or post',
          detail:
            'Log in to Skool and navigate to the classroom module or community post containing the Wistia video embed.',
        },
        {
          step: 3,
          title: 'Initialize the Wistia player',
          detail:
            'If Skool displays a thumbnail cover image first, press play briefly so the Wistia player script or iframe mounts and the Download button appears.',
        },
        {
          step: 4,
          title: 'Click Download and save the MP4',
          detail:
            'Click Download next to the player (or via the toolbar icon), pick your quality, and save the standard H.264/AAC .mp4 file locally.',
        },
      ],
    },
    splitExplainer: {
      title: 'Why Right-Click Fails on Wistia vs. Local In-Browser Conversion',
      subtitle:
        'Wistia powers many B2B training programs and agency courses on Skool using custom player overlays and segmented HLS streams.',
      left: {
        badge: 'Why Right-Click Fails',
        title: 'Custom Wistia HLS Players & .bin Streams',
        tone: 'warn',
        points: [
          'Wistia replaces the browser right-click menu with its own overlay ("Copy link and thumbnail", "About Wistia")—never "Save video as...".',
          'Videos stream as adaptive HLS playlists or obfuscated .bin assets inside wistia_embed / fast.wistia.net iframes rather than a single .mp4 URL.',
          'Manual DevTools .bin renaming breaks on HLS-only embeds or split audio/video streams and gets tedious across a full course.',
        ],
        footer:
          'First check below the video description for creator-provided slides, transcripts, or official downloads.',
      },
      right: {
        badge: 'Private Local MP4',
        title: 'Direct In-Browser Detection & MP4 Conversion',
        tone: 'ours',
        points: [
          'Resolves the authorized Wistia stream directly inside your active Skool tab with zero third-party uploads.',
          'Converts HLS segments into a clean H.264/AAC .mp4 file locally on your own computer.',
          'Covers mixed-player Skool classrooms automatically (Skool native, YouTube, Loom, Vimeo, and Wistia).',
        ],
        footer:
          'Keep saved MP4s strictly for personal offline study of lessons your account already has access to.',
      },
    },
    miniTable: {
      title: 'Ways to Save Embedded Wistia Videos from Skool Compared',
      subtitle:
        'Compare local browser extensions, manual DevTools workarounds, external Wistia websites, and yt-dlp.',
      headers: [
        'Method',
        'Wistia HLS & Domain-Restricted Embeds',
        'Mixed-Player Skool Courses',
        'Where Processing Runs',
      ],
      rows: [
        {
          cells: [
            'Video Saver for Skool',
            'Detects and converts Wistia lessons playing in your active Skool tab',
            'Skool native (Mux/HLS), YouTube, Loom, Vimeo, Wistia',
            '100% locally in your browser',
          ],
          highlight: true,
        },
        {
          cells: [
            'Manual DevTools .bin rename',
            'Breaks on HLS-only embeds or split audio/video; tedious per lesson',
            'Wistia-specific steps only',
            'Manual in browser',
          ],
        },
        {
          cells: [
            'Online Wistia downloader sites',
            'Often fail on private Skool embeds; require pasting IDs externally',
            'Single-host public embeds only',
            'Remote third-party servers',
          ],
        },
        {
          cells: [
            'yt-dlp + ffmpeg',
            'Works manually with Wistia embed URLs and referer headers',
            'Separate CLI workflow per host',
            'Your local terminal',
          ],
          href: '/blog/yt-dlp-vs-extension-for-skool-videos',
        },
      ],
    },
    troubleshooting: {
      title: 'Troubleshooting Wistia Downloads in Skool',
      subtitle:
        'Quick fixes for lazy-loaded Wistia scripts, multi-video lesson pages, bitrate quality, and active session rules.',
      items: [
        {
          symptom: 'The Download button has not appeared yet on a Wistia lesson',
          cause:
            'Skool delays loading the live Wistia embed script until you click past the preview thumbnail, or fast module switching left stale player state.',
          fix: 'Click play for a second so the Wistia player loads its HLS stream. If switching quickly between modules, refresh the lesson page once and let the player initialize.',
        },
        {
          symptom: 'Multiple Wistia videos appear on the same Skool page',
          cause:
            'Each Wistia embed initializes its stream only when mounted or played.',
          fix: 'Scroll to the specific video you want and click play briefly so its stream initializes, then use either the on-player Download button or the toolbar popup to pick that stream.',
        },
        {
          symptom: 'Download stalls on a long coaching workshop or picking HD quality',
          cause:
            'Signed Wistia CDN URLs can expire on tabs left idle for hours, and adaptive players offer multiple bitrates.',
          fix: 'Reload the lesson page, press play briefly, click Download, and choose 1080p or the highest bitrate offered. Failed attempts do not reduce your 5 downloads in total allowance.',
        },
        {
          symptom: 'Checking captions, transcripts, or locked lessons',
          cause:
            'Video Saver for Skool focuses on saving standard H.264/AAC MP4 video/audio streams from lessons your active Skool session can currently play.',
          fix: 'Save any creator-attached transcripts or PDFs from the lesson notes separately, and note the extension cannot access drip-locked modules or expired memberships.',
        },
      ],
    },
    showDemoVideo: true,
    demoHeading: 'Watch Video Saver for Skool convert a lesson to MP4',
    demoSubtext:
      'Clean H.264/AAC MP4 files processed locally in Chrome, Edge, Brave, or Opera.',
    faqs: [
      {
        q: 'Why doesn\'t right-click show "Save video as" on Wistia videos in Skool?',
        a: "Wistia uses a custom HTML5 player that overrides the browser's right-click menu and serves video through segmented HLS playlists or .bin asset streams instead of a direct .mp4 link. Video Saver for Skool resolves the active stream inside your browser and writes a standard .mp4 file locally.",
      },
      {
        q: 'Do my Wistia course videos get uploaded to an external server?',
        a: 'No. Video Saver for Skool fetches the stream directly inside your logged-in desktop browser tab and converts it to MP4 on your own computer. Neither your video bytes nor your Skool login session are uploaded to a remote transcoding server.',
      },
      {
        q: 'Can I download Wistia videos from Skool for free?',
        a: 'Yes. Video Saver for Skool includes 5 downloads in total free with no credit card required, and failed downloads do not count against that limit. Unlimited downloads afterward cost $25/month (7-day refund policy) or $49 one-time for Lifetime Pro (non-refundable). See the free-plan guide or pricing.',
      },
      {
        q: 'What format and quality do saved Wistia lessons use?',
        a: 'Lessons are saved as standard H.264 video with AAC audio in an .mp4 container (up to 1080p or the highest resolution Wistia serves for that embed), compatible with VLC, QuickTime, Windows Media Player, iOS, and Android.',
      },
      {
        q: 'Does this work on locked lessons or after my Skool membership ends?',
        a: 'No. The extension only accesses Wistia embeds your logged-in Skool account can actively play right now. It cannot unlock drip-scheduled modules, paid tiers, or expired memberships.',
      },
      {
        q: 'Which browsers support downloading Wistia videos from Skool?',
        a: 'Video Saver for Skool runs on desktop Chrome, Edge, Brave, and Opera across Windows, macOS, and Linux. Mobile apps and iOS Safari do not support Chrome extensions—save MP4s on your computer first, then transfer them to your phone or tablet.',
      },
    ],
    relatedLinks: [
      {
        tag: 'Vimeo',
        label: 'Download Vimeo Videos from Skool Lessons',
        href: '/blog/download-vimeo-videos-from-skool',
        desc: 'How domain-locked Vimeo embeds work inside Skool classrooms and how to save accessible lessons locally.',
      },
      {
        tag: 'Loom',
        label: 'Download Loom Videos from Skool Lessons',
        href: '/blog/download-loom-videos-from-skool',
        desc: 'Check creator settings and save embedded Loom walkthroughs from Skool lessons as MP4 files.',
      },
      {
        tag: 'Pillar Guide',
        label: 'How to Download Skool Videos to MP4 (4 Steps)',
        href: '/blog/how-to-download-skool-videos',
        desc: 'Complete step-by-step walkthrough covering all 5 Skool players, privacy, and mobile transfer.',
      },
    ],
  },
};
