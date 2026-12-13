import React from 'react';
import { CHROME_STORE_URL, LIFETIME_PRICE, MONTHLY_PRICE, REFUND_DAYS, SITE_NAME, SITE_URL } from "@/lib/site";
import { jsonLd, blogCollectionSchema, breadcrumbSchema, faqSchema } from "@/lib/seo";
import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import Link from 'next/link';
import type { Metadata } from 'next';
import HeaderAuthActions from "@/components/HeaderAuthActions";
import SiteFooter from "@/components/SiteFooter";
import BlogHubFilter from "@/components/blog/BlogHubFilter";

export const metadata: Metadata = {
  title: 'Skool Video Downloader Blog: Guides & Comparisons (2026)',
  description:
    'Guides for saving Skool lessons as MP4: how-to steps, Loom and free-plan guides, tool comparisons, and the rules on personal offline use.',
  alternates: { canonical: '/blog' },
  openGraph: {
    type: 'website',
    url: `${SITE_URL}/blog`,
    title: 'Skool Video Downloader Guides & Comparisons | Video Saver for Skool',
    description:
      'Step-by-step guides and tool comparisons for saving Skool classroom lessons and community replays as MP4 files.',
    siteName: SITE_NAME,
    images: [{ url: `${SITE_URL}/opengraph-image.jpg`, width: 1200, height: 630, alt: 'Video Saver for Skool guides and comparisons' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Skool Video Downloader Guides & Comparisons (2026)',
    description: 'How to save Skool videos as MP4, which tools exist, and what the rules are. 5 free downloads included.',
    images: [`${SITE_URL}/opengraph-image.jpg`],
  },
};

type Post = {
  slug: string;
  title: string;
  description: string;
  category: string;
  users?: string;
  readingTime: string;
  lastUpdated?: string;
  date?: string;
  [key: string]: unknown;
};

// Pure Guides & Player tutorials (6 non-overlapping guides)
const GUIDE_PATHS: { slug: string; goal: string; blurb: string; tag: string }[] = [
  { slug: 'how-to-download-skool-videos', goal: 'Save a lesson as an MP4', blurb: 'The full 4-step walkthrough: install, click Download, pick a quality. Covers all 5 players and troubleshooting.', tag: 'Start here' },
  { slug: 'download-skool-videos-free', goal: 'Try it before paying', blurb: 'What the 5 downloads in total free trial includes, how free alternatives compare, and when upgrading pays off.', tag: 'Free plan' },
  { slug: 'download-loom-videos-from-skool', goal: 'Save a Loom video', blurb: 'How embedded Loom lessons work in Skool, respecting creator settings, and saving accessible videos as MP4.', tag: 'Loom' },
  { slug: 'download-vimeo-videos-from-skool', goal: 'Save a Vimeo video', blurb: 'How domain-locked Vimeo embeds work inside Skool classrooms and how to save accessible lessons locally as MP4.', tag: 'Vimeo' },
  { slug: 'download-wistia-videos-from-skool', goal: 'Save a Wistia video', blurb: 'How embedded Wistia HLS players stream inside Skool lessons and how to save videos locally as MP4 without uploads.', tag: 'Wistia' },
  { slug: 'save-skool-course-before-membership-expires', goal: 'Archive a course before expiry', blurb: 'An interactive checklist for backing up classroom lessons and call replays while your membership is still active.', tag: 'Checklist' },
];

const QUICK_ANSWERS: { q: string; a: React.ReactNode; plain: string }[] = [
  {
    q: 'Can you download videos from Skool?',
    a: <>Skool has no built-in download button for most lessons. A browser extension such as Video Saver for Skool can save lessons you already have access to as MP4 files. Start with the <Link href="/blog/how-to-download-skool-videos">step-by-step guide</Link>.</>,
    plain: 'Skool has no built-in download button for most lessons. A browser extension such as Video Saver for Skool can save lessons you already have access to as MP4 files. Start with the step-by-step guide.',
  },
  {
    q: 'Which video players are covered?',
    a: <>Video Saver for Skool supports Skool&apos;s native player (Mux/HLS) and YouTube, Loom, Vimeo and Wistia embeds playing in your logged-in session. See our player guides for <Link href="/blog/download-loom-videos-from-skool">Loom</Link>, <Link href="/blog/download-vimeo-videos-from-skool">Vimeo</Link>, and <Link href="/blog/download-wistia-videos-from-skool">Wistia</Link>.</>,
    plain: "Video Saver for Skool supports Skool's native player (Mux/HLS) and YouTube, Loom, Vimeo and Wistia embeds playing in your logged-in session. See our player guides for Loom, Vimeo, and Wistia.",
  },
  {
    q: 'Is there a free way to do it?',
    a: <>Video Saver for Skool includes 5 downloads in total, then costs ${MONTHLY_PRICE}/month or ${LIFETIME_PRICE} one-time for Lifetime Pro. The open-source yt-dlp is free if you are comfortable in a terminal. See the <Link href="/blog/download-skool-videos-free">free-plan guide</Link>.</>,
    plain: `Video Saver for Skool includes 5 downloads in total, then costs $${MONTHLY_PRICE}/month or $${LIFETIME_PRICE} one-time for Lifetime Pro. The open-source yt-dlp is free if you are comfortable in a terminal. See the free-plan guide.`,
  },
  {
    q: 'Is it legal?',
    a: <>It depends on your country&apos;s copyright rules and your community&apos;s terms. The tool is meant for personal offline study of content you can already access, not for sharing or reselling. This is general information, not legal advice. Read <Link href="/blog/is-it-legal-to-download-skool-videos">the full explanation</Link>.</>,
    plain: "It depends on your country's copyright rules and your community's terms. The tool is meant for personal offline study of content you can already access, not for sharing or reselling. This is general information, not legal advice. Read the full explanation.",
  },
  {
    q: 'Does it work on a phone or tablet?',
    a: <>No. Video Saver for Skool is a desktop extension for Chromium browsers (Chrome, Brave, Edge, Opera). Download on a computer, then copy the MP4 to your device.</>,
    plain: 'No. Video Saver for Skool is a desktop extension for Chromium browsers (Chrome, Brave, Edge, Opera). Download on a computer, then copy the MP4 to your device.',
  },
];

const VS_CARD_META: Record<string, { badge: string; tag: string }> = {
  'skoolvideosaver-vs-serp-skool-video-download': {
    badge: 'Ecosystem Audit',
    tag: '4 CWS listings · $37/mo',
  },
  'video-saver-for-skool-vs-downloader-for-skool': {
    badge: 'Head-to-Head',
    tag: '$37/mo · No refunds',
  },
  'video-saver-for-skool-vs-skool-backup': {
    badge: 'Head-to-Head',
    tag: '$9.99/mo · Chrome-only',
  },
  'video-saver-for-skool-vs-keep-my-course': {
    badge: 'Head-to-Head',
    tag: '$29.99 + $10 · Transcripts',
  },
  'video-saver-for-skool-vs-skool-video-download-tools': {
    badge: 'Head-to-Head',
    tag: '$25 one-time · No YouTube',
  },
  'video-saver-for-skool-vs-skoolharbor': {
    badge: 'Head-to-Head',
    tag: '$7.99/mo · 4.8★ CWS',
  },
  'video-saver-for-skool-vs-skool-content-downloader': {
    badge: 'Risk Audit',
    tag: '$30 crypto · Off-store ZIP',
  },
  'yt-dlp-vs-extension-for-skool-videos': {
    badge: 'CLI vs Extension',
    tag: '$0 open-source · Terminal',
  },
};

function readTimeFor(content: string) {
  const words = content.replace(/[#*`|>-]/g, ' ').split(/\s+/).filter(Boolean).length;
  return `${Math.max(3, Math.ceil(words / 200))} min read`;
}

export default function BlogList() {
  const dir = path.join(process.cwd(), 'content/blog');
  const posts: Post[] = fs
    .readdirSync(dir)
    .filter((f) => f.endsWith('.md'))
    .map((filename) => {
      const { data, content } = matter(fs.readFileSync(path.join(dir, filename), 'utf8'));
      return {
        slug: filename.replace('.md', ''),
        readingTime: readTimeFor(content),
        ...data,
      } as Post;
    });

  const bySlug = (slug: string) => posts.find((p) => p.slug === slug);
  const orderedSlugs = [
    ...GUIDE_PATHS.map((p) => p.slug),
    'skool-video-downloader-alternatives',
    'skoolvideosaver-vs-serp-skool-video-download',
    'video-saver-for-skool-vs-downloader-for-skool',
    'video-saver-for-skool-vs-skool-backup',
    'video-saver-for-skool-vs-keep-my-course',
    'video-saver-for-skool-vs-skool-video-download-tools',
    'video-saver-for-skool-vs-skoolharbor',
    'video-saver-for-skool-vs-skool-content-downloader',
    'yt-dlp-vs-extension-for-skool-videos',
    'is-it-legal-to-download-skool-videos',
  ];
  const ordered = orderedSlugs.map(bySlug).filter(Boolean) as Post[];
  const rest = posts.filter((p) => !orderedSlugs.includes(p.slug));
  const allOrdered = [...ordered, ...rest];

  const pillar = bySlug('how-to-download-skool-videos');
  const lastUpdated = posts
    .map((p) => String(p.lastUpdated || p.date || ''))
    .filter(Boolean)
    .sort()
    .pop();

  const guideCards = GUIDE_PATHS.map((p) => ({ meta: p, post: bySlug(p.slug) })).filter(
    (item): item is { meta: (typeof GUIDE_PATHS)[number]; post: Post } => Boolean(item.post)
  );
  const comparisons = allOrdered.filter((p) => p.category === 'Comparisons');
  const masterComparison = comparisons.find((p) => p.slug === 'skool-video-downloader-alternatives');
  const vsComparisons = comparisons.filter((p) => p.slug !== 'skool-video-downloader-alternatives');
  const legalFaq = allOrdered.filter((p) => p.category !== 'Comparisons' && !GUIDE_PATHS.some((x) => x.slug === p.slug));

  const schemas = [
    blogCollectionSchema(allOrdered as any, lastUpdated),
    breadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Guides', path: '/blog' },
    ]),
    faqSchema(QUICK_ANSWERS.map((item) => ({ q: item.q, a: item.plain }))),
  ];

  const guidesSection = (
    <section className="hub-section" id="paths" aria-labelledby="paths-h">
      <div className="hub-sec-head">
        <div>
          <h2 id="paths-h">Guides &amp; player tutorials</h2>
          <p className="hub-sub">Step-by-step walkthroughs for every supported Skool video player, our free trial, and pre-expiry archival.</p>
        </div>
      </div>
      <div className="hub-paths">
        {guideCards.map(({ meta, post }) => (
          <Link key={meta.slug} href={`/blog/${meta.slug}`} className="hub-path">
            <span className="hub-path-tag">{meta.tag}</span>
            <h3>{meta.goal}</h3>
            <p>{meta.blurb}</p>
            <div className="hub-path-meta">
              <span>{post.readingTime}</span>
              <strong>Read guide →</strong>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );

  const comparisonsSection = (
    <section className="hub-section" id="comparisons" aria-labelledby="cmp-h">
      <div className="hub-sec-head">
        <div>
          <h2 id="cmp-h">Tool comparisons</h2>
          <p className="hub-sub">Every competitor detail is verified from live Chrome Web Store listings, vendor pricing/refund pages, and GitHub repositories. We build Video Saver for Skool, so read each breakdown with that disclosure in mind.</p>
        </div>
      </div>

      {masterComparison && (
        <Link href={`/blog/${masterComparison.slug}`} className="hub-featured">
          <div className="hub-featured-body">
            <div className="hub-featured-top">
              <span className="hub-featured-badge">Master Comparison</span>
              <span className="hub-featured-time">10+ tools · Interactive matrix · {masterComparison.readingTime}</span>
            </div>
            <h3>{masterComparison.title}</h3>
            <p>{masterComparison.description}</p>
          </div>
          <span className="hub-featured-cta">Compare 10+ tools →</span>
        </Link>
      )}

      <div className="hub-cmp-grid">
        {vsComparisons.map((p) => {
          const meta = VS_CARD_META[p.slug];
          return (
            <Link key={p.slug} href={`/blog/${p.slug}`} className="hub-cmp-card">
              <div className="hub-cmp-top">
                <span className="hub-cmp-badge">{meta?.badge || String(p.users || 'Head-to-Head')}</span>
                {meta?.tag && <span className="hub-cmp-tag">{meta.tag}</span>}
              </div>
              <h3>{p.title}</h3>
              <p>{p.description}</p>
              <div className="hub-cmp-foot">
                <span>{p.readingTime}</span>
                <strong>Read comparison →</strong>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );

  const legalSection =
    legalFaq.length > 0 ? (
      <section className="hub-section" id="rules" aria-labelledby="rules-h">
        <div className="hub-sec-head">
          <div>
            <h2 id="rules-h">Rules &amp; responsible use</h2>
            <p className="hub-sub">Before you download, understand where personal offline study ends and prohibited redistribution begins.</p>
          </div>
        </div>
        <div className="hub-list">
          {legalFaq.map((p) => (
            <Link key={p.slug} href={`/blog/${p.slug}`} className="hub-row">
              <div className="hub-row-body">
                <span className="hub-cmp-badge">Rules &amp; FAQ</span>
                <h3>{p.title}</h3>
                <p>{p.description}</p>
              </div>
              <div className="hub-row-meta">
                <span>{p.readingTime}</span>
                <strong>Read guide →</strong>
              </div>
            </Link>
          ))}
        </div>
      </section>
    ) : null;

  return (
    <div className="page-blog-list">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(schemas) }} />
      <style
        dangerouslySetInnerHTML={{
          __html: `
        .page-blog-list { background:#ffffff; color:#0d0d0d; overflow-x:clip; }
        .hub-wrap { width:100%; max-width:1168px; margin:0 auto; padding:0 24px; }
        .hub-hero { background:#fafafa; border-bottom:1px solid #e5e7eb; padding:40px 0 44px; color:#0d0d0d; }
        .hub-hero-grid { display:grid; grid-template-columns:minmax(0,1.15fr) minmax(0,.85fr); gap:40px; align-items:center; }
        .hub-meta { display:flex; flex-wrap:wrap; align-items:center; gap:8px; font-size:13px; color:#52525b; margin-bottom:14px; }
        .hub-meta-cat { font-size:11.5px; font-weight:700; letter-spacing:.06em; text-transform:uppercase; color:#0b63ff; }
        .hub-meta-sep { color:#d4d4d8; }
        .hub-hero h1 { font-size:clamp(2rem,3.6vw,2.85rem); font-weight:800; line-height:1.1; letter-spacing:-.03em; margin:0 0 14px; color:#0d0d0d; }
        .hub-lede { font-size:1.02rem; line-height:1.65; color:#52525b; margin:0 0 22px; max-width:560px; }
        .hub-actions { display:flex; flex-wrap:wrap; gap:10px; align-items:center; }
        .hub-btn { display:inline-flex; align-items:center; justify-content:center; background:#0b63ff; color:#ffffff; font-weight:600; font-size:14.5px; padding:11px 18px; border-radius:10px; text-decoration:none; border:1px solid #0b63ff; transition:background .15s, border-color .15s; }
        .hub-btn:hover { background:#094fcc; border-color:#094fcc; }
        .hub-btn-secondary { display:inline-flex; align-items:center; justify-content:center; background:#ffffff; color:#0d0d0d; border:1px solid #e5e7eb; font-weight:600; font-size:14.5px; padding:11px 18px; border-radius:10px; text-decoration:none; transition:background .15s, border-color .15s; }
        .hub-btn-secondary:hover { background:#f5f5f4; border-color:#d4d4d8; }
        .hub-facts { display:flex; flex-wrap:wrap; gap:8px 18px; margin:20px 0 0; padding:0; list-style:none; font-size:13px; color:#52525b; }
        .hub-facts li::before { content:"\\2713"; color:#0b63ff; font-weight:700; margin-right:6px; }
        .hub-start { background:#ffffff; color:#0d0d0d; border:1px solid #e5e7eb; border-radius:14px; padding:24px 26px; min-width:0; }
        .hub-start-tag { font-size:11px; font-weight:700; letter-spacing:.06em; text-transform:uppercase; color:#0b63ff; }
        .hub-start h2 { font-size:1.2rem; line-height:1.28; letter-spacing:-.02em; margin:6px 0 8px; font-weight:700; color:#0d0d0d; }
        .hub-start p { color:#52525b; line-height:1.58; margin:0 0 16px; font-size:14px; }
        .hub-start ol { list-style:none; margin:0 0 18px; padding:0; counter-reset:s; display:grid; gap:9px; }
        .hub-start li { counter-increment:s; display:flex; gap:10px; align-items:flex-start; font-size:14px; color:#27272a; line-height:1.45; }
        .hub-start li::before { content:counter(s); flex:0 0 22px; height:22px; border-radius:999px; background:#f5f5f4; border:1px solid #e5e7eb; color:#0d0d0d; font-weight:700; font-size:11.5px; display:flex; align-items:center; justify-content:center; }
        .hub-link { font-size:14px; font-weight:600; color:#0b63ff; text-decoration:underline; text-decoration-color:rgba(11,99,255,.35); text-underline-offset:3px; text-decoration-thickness:1px; }
        .hub-link:hover { text-decoration-color:#0b63ff; }
        .hub-filter-shell { padding-top:32px; }
        .hub-filter-bar { display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:12px 16px; padding:14px 16px; background:#fafafa; border:1px solid #e5e7eb; border-radius:12px; }
        .hub-filter-pills { display:flex; flex-wrap:wrap; gap:8px; }
        .hub-filter-pill { display:inline-flex; align-items:center; gap:7px; padding:7px 13px; border-radius:999px; border:1px solid #e5e7eb; background:#ffffff; color:#3f3f46; font-family:inherit; font-size:13.5px; font-weight:600; line-height:1.2; cursor:pointer; transition:background .15s, border-color .15s, color .15s; }
        .hub-filter-pill:hover { border-color:#cbd5e1; color:#0d0d0d; background:#f5f5f4; }
        .hub-filter-pill.is-active { background:#0d0d0d; border-color:#0d0d0d; color:#ffffff; }
        .hub-filter-count { font-size:11.5px; font-weight:600; padding:1px 7px; border-radius:999px; background:#f4f4f5; color:#52525b; }
        .hub-filter-pill.is-active .hub-filter-count { background:rgba(255,255,255,.18); color:#ffffff; }
        .hub-filter-meta { font-size:13px; font-weight:500; color:#71717a; }
        .hub-section { padding:40px 0 8px; scroll-margin-top:76px; }
        .hub-section h2 { font-size:1.5rem; font-weight:700; letter-spacing:-.02em; margin:0 0 6px; color:#0d0d0d; scroll-margin-top:80px; }
        .hub-sub { color:#52525b; margin:0 0 22px; font-size:.96rem; max-width:680px; line-height:1.6; }
        .hub-paths { display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:16px; }
        .hub-path { display:flex; flex-direction:column; min-width:0; max-width:100%; overflow-wrap:break-word; background:#ffffff; border:1px solid #e5e7eb; border-radius:12px; padding:20px 22px; text-decoration:none; color:inherit; transition:border-color .15s, transform .15s, box-shadow .15s; }
        .hub-path:hover { border-color:#94a3b8; transform:translateY(-2px); box-shadow:0 6px 18px rgba(15,23,42,.05); }
        .hub-path-tag { align-self:flex-start; font-size:11px; font-weight:600; letter-spacing:.04em; text-transform:uppercase; color:#52525b; background:#f5f5f4; padding:3px 9px; border-radius:6px; margin-bottom:12px; }
        .hub-path h3 { font-size:1.02rem; font-weight:700; line-height:1.32; letter-spacing:-.01em; margin:0 0 8px; color:#0d0d0d; }
        .hub-path p { color:#52525b; font-size:13.5px; line-height:1.58; margin:0 0 14px; flex:1; }
        .hub-path-meta { display:flex; justify-content:space-between; align-items:center; font-size:12.5px; color:#71717a; border-top:1px solid #f1f1f1; padding-top:10px; }
        .hub-path-meta strong { color:#0b63ff; font-weight:600; }
        .hub-featured { display:grid; grid-template-columns:minmax(0,1fr) auto; gap:24px; align-items:center; background:#f4f8ff; border:1px solid #bfdbfe; border-radius:14px; padding:24px 28px; text-decoration:none; color:inherit; margin-bottom:16px; transition:border-color .15s, box-shadow .15s; }
        .hub-featured:hover { border-color:#0b63ff; box-shadow:0 8px 24px rgba(11,99,255,.08); }
        .hub-featured-body { min-width:0; }
        .hub-featured-top { display:flex; flex-wrap:wrap; align-items:center; gap:10px; margin-bottom:8px; }
        .hub-featured-badge { font-size:11px; font-weight:700; letter-spacing:.06em; text-transform:uppercase; color:#0b63ff; background:#e8f1ff; padding:3px 9px; border-radius:6px; }
        .hub-featured-time { font-size:12.5px; font-weight:500; color:#52525b; }
        .hub-featured h3 { font-size:1.22rem; font-weight:700; letter-spacing:-.02em; line-height:1.3; margin:0 0 6px; color:#0d0d0d; }
        .hub-featured p { margin:0; color:#3f3f46; font-size:14.5px; line-height:1.6; max-width:680px; }
        .hub-featured-cta { display:inline-flex; align-items:center; white-space:nowrap; background:#0b63ff; color:#ffffff; font-weight:600; font-size:14px; padding:10px 18px; border-radius:10px; transition:background .15s; }
        .hub-featured:hover .hub-featured-cta { background:#094fcc; }
        .hub-cmp-grid { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:16px; }
        .hub-cmp-card { display:flex; flex-direction:column; min-width:0; max-width:100%; overflow-wrap:break-word; background:#ffffff; border:1px solid #e5e7eb; border-radius:12px; padding:20px 22px; text-decoration:none; color:inherit; transition:border-color .15s, transform .15s, box-shadow .15s; }
        .hub-cmp-card:hover { border-color:#94a3b8; transform:translateY(-2px); box-shadow:0 6px 18px rgba(15,23,42,.05); }
        .hub-cmp-top { display:flex; justify-content:space-between; align-items:center; gap:10px; margin-bottom:10px; flex-wrap:wrap; }
        .hub-cmp-badge { display:inline-block; font-size:11px; font-weight:600; letter-spacing:.04em; text-transform:uppercase; color:#52525b; background:#f5f5f4; padding:3px 9px; border-radius:6px; }
        .hub-cmp-tag { font-size:12px; font-weight:500; color:#52525b; }
        .hub-cmp-card h3 { font-size:1.02rem; font-weight:700; letter-spacing:-.01em; line-height:1.35; margin:0 0 6px; color:#0d0d0d; }
        .hub-cmp-card p { margin:0 0 14px; color:#52525b; font-size:13.5px; line-height:1.58; flex:1; }
        .hub-cmp-foot { display:flex; justify-content:space-between; align-items:center; font-size:12.5px; color:#71717a; border-top:1px solid #f1f1f1; padding-top:10px; }
        .hub-cmp-foot strong { font-size:13px; font-weight:600; color:#0b63ff; }
        .hub-list { background:#ffffff; border:1px solid #e5e7eb; border-radius:12px; overflow:hidden; }
        .hub-row { display:grid; grid-template-columns:minmax(0,1fr) auto; gap:16px; align-items:center; padding:20px 22px; text-decoration:none; color:inherit; border-bottom:1px solid #f1f1f1; transition:background .15s; }
        .hub-row:last-child { border-bottom:0; }
        .hub-row:hover { background:#fafafa; }
        .hub-row-body { min-width:0; }
        .hub-row-body .hub-cmp-badge { margin-bottom:8px; }
        .hub-row h3 { font-size:1.05rem; font-weight:700; margin:0 0 4px; line-height:1.35; color:#0d0d0d; }
        .hub-row p { margin:0; color:#52525b; font-size:13.5px; line-height:1.55; }
        .hub-row-meta { text-align:right; font-size:12.5px; color:#71717a; white-space:nowrap; }
        .hub-row-meta strong { display:block; color:#0b63ff; font-weight:600; margin-top:4px; }
        .hub-faq { border-top:1px solid #e5e7eb; max-width:820px; }
        .hub-faq details { border-bottom:1px solid #e5e7eb; }
        .hub-faq summary { cursor:pointer; font-weight:600; font-size:1rem; padding:16px 0; list-style:none; display:flex; justify-content:space-between; align-items:center; gap:16px; color:#0d0d0d; }
        .hub-faq summary::-webkit-details-marker { display:none; }
        .hub-faq summary::after { content:"+"; font-size:1.25rem; font-weight:400; color:#52525b; line-height:1; flex-shrink:0; transition:transform .2s; }
        .hub-faq details[open] summary::after { transform:rotate(45deg); color:#0d0d0d; }
        .hub-faq details p { margin:0 0 18px; color:#3f3f46; font-size:15px; line-height:1.68; }
        .hub-faq a { color:#0b63ff; font-weight:500; text-decoration:underline; text-decoration-color:rgba(11,99,255,.35); text-underline-offset:3px; text-decoration-thickness:1px; }
        .hub-faq a:hover { text-decoration-color:#0b63ff; }
        .hub-standards { margin:44px 0 0; padding:16px 20px; background:#fafafa; border:1px solid #e5e7eb; border-radius:10px; color:#52525b; line-height:1.62; font-size:13.5px; }
        .hub-standards strong { color:#0d0d0d; }
        .hub-standards a { color:#0b63ff; font-weight:500; text-decoration:underline; text-decoration-color:rgba(11,99,255,.35); text-underline-offset:3px; text-decoration-thickness:1px; }
        .hub-standards a:hover { text-decoration-color:#0b63ff; }
        .hub-cta { margin:44px 0 72px; background:#0f172a; border-radius:16px; padding:44px 32px; text-align:center; color:#ffffff; }
        .hub-cta h2 { font-size:1.75rem; font-weight:700; letter-spacing:-.02em; margin:0 0 10px; color:#ffffff; }
        .hub-cta p { color:#cbd5e1; max-width:540px; margin:0 auto 24px; line-height:1.6; font-size:15px; }
        .hub-cta .hub-btn { margin:0 6px 8px; }
        .hub-cta .hub-btn-alt { display:inline-flex; align-items:center; justify-content:center; font-weight:600; font-size:14.5px; padding:11px 18px; border-radius:10px; color:#f8fafc; background:transparent; border:1px solid #334155; margin:0 6px 8px; transition:background .15s, border-color .15s; }
        .hub-cta .hub-btn-alt:hover { background:rgba(255,255,255,.08); border-color:#64748b; }
        @media (max-width:960px) { .hub-hero-grid { grid-template-columns:1fr; gap:28px; } .hub-paths { grid-template-columns:repeat(2,minmax(0,1fr)); } .hub-featured { grid-template-columns:1fr; } }
        @media (max-width:720px) { .hub-cmp-grid { grid-template-columns:1fr; } }
        @media (max-width:600px) { .hub-wrap { padding:0 16px; } .hub-hero { padding:28px 0 32px; } .hub-paths { grid-template-columns:1fr; } .hub-featured { padding:20px 18px; } .hub-featured-cta { justify-content:center; width:100%; } .hub-cmp-card { padding:18px; } .hub-row { grid-template-columns:1fr; } .hub-row-meta { text-align:left; } .hub-actions .hub-btn, .hub-actions .hub-btn-secondary { width:100%; white-space:normal; text-align:center; } .hub-cta { padding:32px 20px; border-radius:14px; } .hub-cta .hub-btn, .hub-cta .hub-btn-alt { width:100%; margin:0 0 10px; white-space:normal; text-align:center; } }
      `,
        }}
      />

      <div className="page-index site-layout">
        <header className="index-header">
          <div className="header-container">
            <a className="header-logo" href="/">
              <img src="/assets/images/img_a38993e738.webp" height="30" width="30" alt="Video Saver for Skool logo" />
              <span>Video Saver for Skool</span>
            </a>
            <nav className="header-nav">
              <a href="/#features">Features</a>
              <a href="/#pricing">Pricing</a>
              <a href="/blog" style={{ fontWeight: 600, color: '#0b63ff' }}>Guides</a>
            </nav>
            <HeaderAuthActions />
          </div>
        </header>

        <main>
          <section className="hub-hero">
            <div className="hub-wrap hub-hero-grid">
              <div>
                <div className="hub-meta">
                  <span className="hub-meta-cat">Guides &amp; Comparisons</span>
                  {lastUpdated && (
                    <>
                      <span className="hub-meta-sep">·</span>
                      <span>Updated <time dateTime={lastUpdated}>{lastUpdated}</time></span>
                    </>
                  )}
                </div>
                <h1>Skool Video Downloader Guides &amp; Comparisons</h1>
                <p className="hub-lede">
                  How to save Skool lessons and community replays as MP4 files, how the available tools differ, and what the rules are. Written by the team behind Video Saver for Skool, so product claims are labelled as ours.
                </p>
                <div className="hub-actions">
                  <a className="hub-btn" href={CHROME_STORE_URL} target="_blank" rel="noopener noreferrer">Add to Chrome - 5 free downloads</a>
                  <a className="hub-btn-secondary" href="#browse">Explore all {allOrdered.length} guides ↓</a>
                </div>
                <ul className="hub-facts">
                  <li>Skool native, YouTube, Loom, Vimeo, Wistia</li>
                  <li>Processed locally in your browser</li>
                  <li>{REFUND_DAYS}-day refund on Monthly (no refunds on Lifetime)</li>
                </ul>
              </div>
              {pillar && (
                <aside className="hub-start" aria-label="Start here">
                  <span className="hub-start-tag">Start here</span>
                  <h2>{pillar.title}</h2>
                  <p>{pillar.description}</p>
                  <ol>
                    <li>Install the extension and open Skool</li>
                    <li>Open the lesson or community post</li>
                    <li>Click Download on the video</li>
                    <li>Choose a quality and save the MP4</li>
                  </ol>
                  <Link className="hub-link" href={`/blog/${pillar.slug}`}>Read the full guide →</Link>
                </aside>
              )}
            </div>
          </section>

          <div className="hub-wrap">
            <BlogHubFilter
              totalCount={guideCards.length + comparisons.length + legalFaq.length}
              guidesCount={guideCards.length}
              comparisonsCount={comparisons.length}
              legalCount={legalFaq.length}
              guidesSection={guidesSection}
              comparisonsSection={comparisonsSection}
              legalSection={legalSection}
            />

            <section className="hub-section" aria-labelledby="faq-h">
              <h2 id="faq-h">Quick answers</h2>
              <p className="hub-sub">The short versions. Each links to the full guide.</p>
              <div className="hub-faq">
                {QUICK_ANSWERS.map((item) => (
                  <details key={item.q}>
                    <summary>{item.q}</summary>
                    <p>{item.a}</p>
                  </details>
                ))}
              </div>
            </section>

            <p className="hub-standards">
              <strong>Editorial standards.</strong> Facts about Video Saver for Skool are checked against the current extension, pricing page and refund policy. Facts about other tools come from their public listings or project pages. Each article shows when it was last reviewed. Found a mistake? Email <a href="mailto:hello@skoolvideosaver.com">hello@skoolvideosaver.com</a>.
            </p>

            <section className="hub-cta" aria-label="Install the extension">
              <h2>Save your Skool lessons as MP4</h2>
              <p>Test it on your own lessons with 5 downloads in total. No credit card required. After that, ${MONTHLY_PRICE}/month ({REFUND_DAYS}-day refund) or ${LIFETIME_PRICE} one-time Lifetime Pro (no refunds on Lifetime).</p>
              <a className="hub-btn" href={CHROME_STORE_URL} target="_blank" rel="noopener noreferrer">Add to Chrome - 5 free downloads</a>
              <a className="hub-btn-alt" href="/#pricing">See pricing</a>
            </section>
          </div>
        </main>

        <SiteFooter />
      </div>
    </div>
  );
}
