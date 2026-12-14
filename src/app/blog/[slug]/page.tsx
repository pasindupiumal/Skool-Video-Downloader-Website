import { AUTHOR } from '@/lib/author';
import React from 'react';
import { CHROME_STORE_URL, FREE_DOWNLOADS, LIFETIME_PRICE, MONTHLY_PRICE, REFUND_DAYS, SITE_NAME, SITE_URL } from "@/lib/site";
import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { remark } from 'remark';
import html from 'remark-html';
import DemoVideo from "@/components/DemoVideo";
import HeaderAuthActions from "@/components/HeaderAuthActions";
import SiteFooter from "@/components/SiteFooter";
import AlternativesPageView from "@/components/comparisons/AlternativesPageView";
import SerpAuditPageView from "@/components/comparisons/SerpAuditPageView";
import VsPageView, { VS_PAGES_BY_SLUG } from "@/components/comparisons/VsPageView";
import GuidePageView from "@/components/guides/GuidePageView";
import { GUIDES_BY_SLUG } from "@/components/guides/data";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  jsonLd,
  articleSchema,
  breadcrumbSchema,
  faqSchema,
  howToSchema,
  extractFaq,
} from "@/lib/seo";

const HOWTO_GUIDE_SLUGS = new Set([
  'how-to-download-skool-videos',
  'download-loom-videos-from-skool',
  'download-vimeo-videos-from-skool',
  'download-wistia-videos-from-skool',
]);

function readPost(slug: string) {
  if (!/^[a-z0-9-]+$/.test(slug)) return null;
  const filePath = path.join(process.cwd(), 'content/blog', `${slug}.md`);
  if (!fs.existsSync(filePath)) return null;
  return matter(fs.readFileSync(filePath, 'utf8'));
}

function computeReadingTime(markdownContent: string, override?: string): {
  wordCount: number;
  readingTime: string;
} {
  const wordCount = markdownContent
    .replace(/[#*`|>|-]/g, ' ')
    .split(/\s+/)
    .filter(Boolean).length;
  const minutes = Math.max(3, Math.ceil(wordCount / 200));
  return {
    wordCount,
    readingTime: override || `${minutes} min read`,
  };
}

function getAllPosts() {
  const dir = path.join(process.cwd(), 'content/blog');
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith('.md'))
    .map((f) => {
      const slug = f.replace('.md', '');
      const { data, content } = matter(fs.readFileSync(path.join(dir, f), 'utf8'));
      const { readingTime } = computeReadingTime(content, data.readingTime as string | undefined);
      return {
        slug,
        title: (data.title as string) || slug,
        description: (data.description as string) || '',
        category: (data.category as string) || 'Guides',
        readingTime,
        visualType: (data.visualType as string) || slug,
        date: (data.date as string) || '2026-04-06',
      };
    });
}

function renderInlineMarkdown(text: string): string {
  return text
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/\*([^*]+)\*/g, '<em>$1</em>')
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>');
}

function decorateTableCell(cellHtml: string): string {
  return cellHtml
    .replace(/^<strong>Yes<\/strong>(?=[\s,(.:;—–-]|$)/i, '<span class="pg-status pg-status-yes">✓ Yes</span>')
    .replace(
      /^<strong>(No|None)<\/strong>(?=[\s,(.:;—–-]|$)/i,
      (_m, word) => `<span class="pg-status pg-status-no">✕ ${word}</span>`
    )
    .replace(
      /<strong>(All sales(?: are)? final)<\/strong>/gi,
      '<span class="pg-status pg-status-warn">$1</span>'
    )
    .replace(/(\d(?:\.\d)?)★/g, '$1<span class="pg-star" aria-hidden="true">★</span>');
}

function convertMarkdownTables(markdown: string): string {
  const lines = markdown.replace(/\r\n/g, '\n').split('\n');
  const out: string[] = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];
    const nextLine = lines[i + 1];
    const isHeaderRow = /^\s*\|.+\|\s*$/.test(line);
    const isSeparatorRow = nextLine !== undefined && /^\s*\|[\s\-:|]+\|\s*$/.test(nextLine);

    if (isHeaderRow && isSeparatorRow) {
      const parseRow = (rowStr: string) =>
        rowStr
          .trim()
          .replace(/^\|/, '')
          .replace(/\|$/, '')
          .split(/(?<!\\)\|/)
          .map((cell) => renderInlineMarkdown(cell.replace(/\\\|/g, '|').trim()));

      const headers = parseRow(line);
      const colCount = headers.length;
      const isWide = colCount >= 5;
      const oursColIndices = new Set<number>();
      headers.forEach((h, idx) => {
        if (idx > 0 && /Video Saver/i.test(h.replace(/<[^>]*>/g, ''))) {
          oursColIndices.add(idx);
        }
      });

      i += 2;
      const bodyRows: string[][] = [];

      while (i < lines.length && /^\s*\|.+\|\s*$/.test(lines[i])) {
        bodyRows.push(parseRow(lines[i]));
        i++;
      }

      const thead = `<thead><tr>${headers
        .map((h, idx) =>
          oursColIndices.has(idx)
            ? `<th class="pg-col-ours"><span class="pg-col-label">Ours</span><span class="pg-col-title">${h}</span></th>`
            : `<th>${h}</th>`
        )
        .join('')}</tr></thead>`;

      const tbody = `<tbody>${bodyRows
        .map((row) => {
          const isOursRow = /^<strong>Video Saver for Skool\b/i.test(row[0] || '');
          const trOpen = isOursRow ? '<tr class="pg-row-ours">' : '<tr>';
          const cells = row
            .map((cell, idx) => {
              let rendered = decorateTableCell(cell);
              if (isOursRow && idx === 0) {
                rendered = rendered
                  .replace(/\s*<em>\(ours\)<\/em>/i, '')
                  .replace(
                    /(<strong>Video Saver for Skool[^<]*<\/strong>)/i,
                    '$1 <span class="pg-ours-tag">Ours</span>'
                  );
              }
              const tdClass = oursColIndices.has(idx) ? ' class="pg-col-ours"' : '';
              return `<td${tdClass}>${rendered}</td>`;
            })
            .join('');
          return `${trOpen}${cells}</tr>`;
        })
        .join('')}</tbody>`;

      if (isWide) {
        out.push(
          `<div class="pg-table-block pg-table-wide" data-cols="${colCount}"><div class="pg-table-bar"><span>Comparison · ${colCount} columns</span><span class="pg-table-swipe">Scroll →</span></div><div class="blog-table-wrap"><table class="blog-table" data-cols="${colCount}">${thead}${tbody}</table></div></div>`
        );
      } else {
        out.push(
          `<div class="pg-table-block" data-cols="${colCount}"><div class="pg-table-hint" aria-hidden="true">Scroll horizontally →</div><div class="blog-table-wrap"><table class="blog-table" data-cols="${colCount}">${thead}${tbody}</table></div></div>`
        );
      }
    } else {
      out.push(line);
      i++;
    }
  }

  return out.join('\n');
}

function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .replace(/<[^>]*>/g, '')
    .replace(/&[a-z0-9#]+;/gi, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function addHeadingIdsAndExtractToc(htmlString: string): {
  htmlWithIds: string;
  toc: { id: string; text: string }[];
} {
  const toc: { id: string; text: string }[] = [];
  const usedIds = new Set<string>();

  const htmlWithIds = htmlString.replace(/<h2>([\s\S]*?)<\/h2>/gi, (_match, inner) => {
    const plainText = inner
      .replace(/<[^>]*>/g, '')
      .replace(/&#x26;|&amp;/g, '&')
      .replace(/&#x27;/g, "'")
      .replace(/&quot;/g, '"')
      .trim();
    let id = slugifyHeading(plainText) || 'section';
    if (usedIds.has(id)) {
      let counter = 2;
      while (usedIds.has(`${id}-${counter}`)) counter++;
      id = `${id}-${counter}`;
    }
    usedIds.add(id);
    toc.push({ id, text: plainText });
    return `<h2 id="${id}">${inner}</h2>`;
  });

  return { htmlWithIds, toc };
}

function enhanceArticleHtml(htmlString: string): string {
  let out = htmlString.replace(
    /^(\s*)<p>(<strong>Editorial Disclosure:<\/strong>)/i,
    '$1<p class="pg-disclosure">$2'
  );

  out = out.replace(
    /<p>(<em>Primary Sources?\b)/gi,
    '<p class="pg-sources">$1'
  );

  const faqHeadingMatch = /<h2\s+id="frequently-asked-questions"[^>]*>[\s\S]*?<\/h2>/i.exec(out);
  if (faqHeadingMatch && faqHeadingMatch.index !== undefined) {
    const faqStart = faqHeadingMatch.index + faqHeadingMatch[0].length;
    const remainder = out.slice(faqStart);

    const nextH2Match = /<h2\b/i.exec(remainder);
    const sourcesMatch = /<p\s+class="pg-sources">/i.exec(remainder);
    const endCandidates = [
      nextH2Match?.index,
      sourcesMatch?.index,
    ].filter((n): n is number => typeof n === 'number');
    const faqEndOffset = endCandidates.length ? Math.min(...endCandidates) : remainder.length;

    const faqBody = remainder.slice(0, faqEndOffset);
    const h3Matches = Array.from(faqBody.matchAll(/<h3>([\s\S]*?)<\/h3>/gi));

    if (h3Matches.length > 0) {
      const prefix = faqBody.slice(0, h3Matches[0].index ?? 0);
      const cards = h3Matches.map((m, idx) => {
        const qInner = m[1];
        const answerStart = (m.index ?? 0) + m[0].length;
        const answerEnd =
          idx + 1 < h3Matches.length ? (h3Matches[idx + 1].index ?? faqBody.length) : faqBody.length;
        const answerHtml = faqBody.slice(answerStart, answerEnd).trim();
        const openAttr = idx === 0 ? ' open' : '';
        return `<details class="pg-faq-item"${openAttr}><summary class="pg-faq-q"><h3>${qInner}</h3><span class="pg-faq-icon" aria-hidden="true">+</span></summary><div class="pg-faq-a">${answerHtml}</div></details>`;
      });

      const rebuiltFaq = `${prefix}\n<div class="pg-faq-list">\n${cards.join('\n')}\n</div>\n`;
      out = out.slice(0, faqStart) + rebuiltFaq + remainder.slice(faqEndOffset);
    }
  }

  return out;
}

export function generateStaticParams() {
  return fs
    .readdirSync(path.join(process.cwd(), 'content/blog'))
    .filter((f) => f.endsWith('.md'))
    .map((f) => ({ slug: f.replace('.md', '') }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const post = readPost(params.slug);
  if (!post) return {};
  const d = post.data;
  const url = `/blog/${params.slug}`;
  const seoTitle = d.seoTitle || `${d.title} | ${SITE_NAME}`;

  return {
    title: seoTitle,
    description: d.description,
    keywords: Array.isArray(d.keywords) ? d.keywords : undefined,
    authors: [{ name: d.author || SITE_NAME, url: SITE_URL }],
    alternates: { canonical: url },
    openGraph: {
      type: 'article',
      url: `${SITE_URL}${url}`,
      title: seoTitle,
      description: d.description,
      siteName: SITE_NAME,
      publishedTime: d.date,
      modifiedTime: d.lastUpdated || d.date,
      authors: [d.author || SITE_NAME],
      section: d.category || 'Guides',
      tags: Array.isArray(d.keywords) ? d.keywords : undefined,
      images: [
        {
          url: `${SITE_URL}/opengraph-image.jpg`,
          width: 1200,
          height: 630,
          alt: d.title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: seoTitle,
      description: d.description,
      images: [`${SITE_URL}/opengraph-image.jpg`],
    },
  };
}

export default async function BlogPost({ params }: { params: { slug: string } }) {
  const post = readPost(params.slug);
  if (!post) notFound();
  const { data, content } = post;

  const { wordCount, readingTime } = computeReadingTime(
    content,
    data.readingTime as string | undefined
  );

  const crumbLabel = String(data.title || data.category || 'Article');
  const schemas: unknown[] = [
    articleSchema({
      title: data.title,
      description: data.description,
      slug: params.slug,
      date: data.date,
      modified: data.lastUpdated,
      keywords: Array.isArray(data.keywords) ? data.keywords : undefined,
      wordCount,
      category: data.category,
    }),
    breadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Guides', path: '/blog' },
      { name: crumbLabel, path: `/blog/${params.slug}` },
    ]),
  ];

  const faq = extractFaq(content);
  if (faq.length) {
    schemas.push(faqSchema(faq));
  }

  if (HOWTO_GUIDE_SLUGS.has(params.slug)) {
    schemas.push(
      howToSchema({
        name: String(data.title),
        description: String(data.description || ''),
        url: `${SITE_URL}/blog/${params.slug}`,
        steps: [
          {
            name: 'Install the extension',
            text: 'Install the Video Saver for Skool extension from the Chrome Web Store.',
          },
          {
            name: 'Open your Skool video',
            text: 'Log in to Skool and open the lesson or community post you want to save.',
          },
          {
            name: 'Click Download',
            text: 'Click the Download button the extension adds next to the video.',
          },
          {
            name: 'Save the MP4',
            text: 'Choose a quality and save the MP4 to your computer.',
          },
        ],
      })
    );
  }

  if (params.slug === 'skool-video-downloader-alternatives') {
    return (
      <>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(schemas) }} />
        <AlternativesPageView />
      </>
    );
  }

  if (params.slug === 'skoolvideosaver-vs-serp-skool-video-download') {
    return (
      <>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(schemas) }} />
        <SerpAuditPageView />
      </>
    );
  }

  const vsData = VS_PAGES_BY_SLUG[params.slug];
  if (vsData) {
    return (
      <>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(schemas) }} />
        <VsPageView data={vsData} />
      </>
    );
  }

  const guideData = GUIDES_BY_SLUG[params.slug];
  if (guideData) {
    return (
      <>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(schemas) }} />
        <GuidePageView data={guideData} />
      </>
    );
  }

  const markdownWithTables = convertMarkdownTables(content);
  const processedContent = await remark()
    .use(html, { sanitize: false })
    .process(markdownWithTables);

  const { htmlWithIds, toc } = addHeadingIdsAndExtractToc(
    processedContent.toString()
  );
  const contentHtml = enhanceArticleHtml(htmlWithIds);

  const isComparison = data.category === 'Comparisons';
  const allPosts = getAllPosts();
  const others = allPosts.filter((p) => p.slug !== params.slug);
  let relatedPosts: typeof others;

  if (isComparison) {
    const picked: typeof others = [];
    const pickBySlug = (slug: string) => {
      const found = others.find((p) => p.slug === slug && !picked.some((x) => x.slug === slug));
      if (found) picked.push(found);
    };
    pickBySlug('skool-video-downloader-alternatives');
    if (params.slug === 'video-saver-for-skool-vs-downloader-for-skool') {
      pickBySlug('skoolvideosaver-vs-serp-skool-video-download');
    } else if (params.slug === 'skoolvideosaver-vs-serp-skool-video-download') {
      pickBySlug('video-saver-for-skool-vs-downloader-for-skool');
    } else {
      pickBySlug('skoolvideosaver-vs-serp-skool-video-download');
    }
    for (const p of others) {
      if (picked.length >= 2) break;
      if (p.category === 'Comparisons' && !picked.some((x) => x.slug === p.slug)) {
        picked.push(p);
      }
    }
    pickBySlug('how-to-download-skool-videos');
    for (const p of others) {
      if (picked.length >= 3) break;
      if (!picked.some((x) => x.slug === p.slug)) picked.push(p);
    }
    relatedPosts = picked.slice(0, 3);
  } else {
    relatedPosts = others
      .sort((a, b) => {
        if (a.slug === 'how-to-download-skool-videos') return -1;
        if (b.slug === 'how-to-download-skool-videos') return 1;
        if (a.category === data.category && b.category !== data.category) return -1;
        if (b.category === data.category && a.category !== data.category) return 1;
        return 0;
      })
      .slice(0, 3);
  }

  const quickFacts: { label: string; value: string }[] = Array.isArray(data.quickFacts)
    ? data.quickFacts
    : [];

  const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const fmtDate = (iso?: unknown) => {
    const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(iso || ''));
    return m ? `${parseInt(m[3], 10)} ${MONTHS[parseInt(m[2], 10) - 1]} ${m[1]}` : '';
  };
  const updatedIso = String(data.lastUpdated || data.date || '');
  const publishedIso = String(data.date || '');
  const updated = fmtDate(updatedIso);
  const published = fmtDate(publishedIso);
  const installHref = CHROME_STORE_URL;
  const freeDownloadsLabel = isComparison
    ? `${FREE_DOWNLOADS} free downloads per month`
    : `${FREE_DOWNLOADS} free downloads`;

  let introHtml = contentHtml;
  let restHtml = '';
  if (data.video_url) {
    const h2Matches = Array.from(contentHtml.matchAll(/<h2\b/gi));
    if (h2Matches.length >= 2 && h2Matches[1].index !== undefined) {
      introHtml = contentHtml.slice(0, h2Matches[1].index);
      restHtml = contentHtml.slice(h2Matches[1].index);
    }
  }

  return (
    <div className="page-blog-post">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(schemas) }} />
      <style
        dangerouslySetInnerHTML={{
          __html: `
        .page-blog-post { background:#ffffff; color:#0d0d0d; }
        .pg-wrap { max-width:1160px; margin:0 auto; padding:0 24px; }
        .pg-progress { position:fixed; top:0; left:0; width:100%; height:2px; background:#0b63ff; transform-origin:0 50%; transform:scaleX(0); z-index:110; animation:pgprog linear both; animation-timeline:scroll(root); }
        @keyframes pgprog { to { transform:scaleX(1); } }
        @supports not (animation-timeline:scroll()) { .pg-progress { display:none; } }
        .pg-hero { background:#fafafa; border-bottom:1px solid #e5e7eb; padding:28px 0 36px; }
        .pg-crumbs { font-size:13px; color:#71717a; display:flex; flex-wrap:wrap; align-items:center; gap:6px; margin-bottom:20px; }
        .pg-crumbs a { color:#71717a; text-decoration:none; transition:color .15s; }
        .pg-crumbs a:hover { color:#0d0d0d; text-decoration:underline; }
        .pg-hero-grid { display:grid; grid-template-columns:minmax(0,1fr) 360px; gap:40px; align-items:start; }
        .pg-meta-line { display:flex; flex-wrap:wrap; align-items:center; gap:8px; font-size:13px; color:#52525b; margin-bottom:12px; }
        .pg-meta-cat { font-size:11.5px; font-weight:700; letter-spacing:.06em; text-transform:uppercase; color:#0b63ff; }
        .pg-meta-sep { color:#d4d4d8; }
        .pg-head h1 { font-size:clamp(1.95rem,3.6vw,2.75rem); line-height:1.12; letter-spacing:-.03em; font-weight:800; margin:0 0 14px; color:#0d0d0d; }
        .pg-desc { font-size:1.0625rem; line-height:1.62; color:#52525b; margin:0 0 18px; max-width:660px; }
        .pg-by { display:flex; align-items:center; gap:10px; font-size:13.5px; color:#52525b; flex-wrap:wrap; }
        .pg-by img { width:28px; height:28px; border-radius:8px; background:#ffffff; border:1px solid #e5e7eb; padding:3px; }
        .pg-author { color:#0d0d0d; font-weight:600; text-decoration:underline; text-decoration-color:rgba(13,13,13,.25); text-underline-offset:3px; }
        .pg-author:hover { text-decoration-color:#0d0d0d; }
        .pg-by span.sep { color:#d4d4d8; }
        .pg-answer { background:#ffffff; border:1px solid #e5e7eb; border-left:3px solid #0b63ff; border-radius:12px; padding:20px 22px; }
        .pg-answer-label { font-size:11px; font-weight:700; letter-spacing:.07em; text-transform:uppercase; color:#0b63ff; margin:0 0 8px; }
        .pg-answer p { margin:0; font-size:14.5px; line-height:1.62; color:#27272a; }
        .pg-answer-cta { margin-top:16px; }
        .pg-btn { display:block; text-align:center; background:#0b63ff; color:#ffffff; font-weight:600; font-size:14px; padding:11px 16px; border-radius:10px; text-decoration:none; transition:background .15s; }
        .pg-btn:hover { background:#094fcc; }
        .pg-answer-sub { display:block; text-align:center; margin-top:10px; font-size:13px; font-weight:500; color:#52525b; text-decoration:underline; text-decoration-color:#d4d4d8; text-underline-offset:3px; transition:color .15s, text-decoration-color .15s; }
        .pg-answer-sub:hover { color:#0b63ff; text-decoration-color:#0b63ff; }
        .pg-facts { display:grid; grid-template-columns:repeat(4,minmax(0,1fr)); background:#ffffff; border:1px solid #e5e7eb; border-radius:12px; margin:28px 0 0; overflow:hidden; }
        .pg-fact { padding:14px 18px; border-right:1px solid #ececec; }
        .pg-fact:last-child { border-right:0; }
        .pg-fact dt { font-size:11px; font-weight:600; letter-spacing:.05em; text-transform:uppercase; color:#71717a; margin-bottom:4px; }
        .pg-fact dd { margin:0; font-size:13.5px; font-weight:600; line-height:1.4; color:#0d0d0d; }
        .pg-grid { display:grid; grid-template-columns:minmax(0,1fr) 260px; gap:48px; padding:40px 0 28px; align-items:start; }
        .pg-article { min-width:0; max-width:820px; }
        .pg-prose { font-size:15.5px; line-height:1.72; color:#27272a; }
        .pg-prose > p, .pg-prose > ul, .pg-prose > ol, .pg-prose > blockquote, .pg-prose > h2, .pg-prose > h3, .pg-prose > .pg-faq-list { max-width:72ch; }
        .pg-prose > *:first-child { margin-top:0; }
        .pg-prose-cont > h2:first-child { border-top:1px solid #ececec; padding-top:1.4em; }
        .pg-prose h2 { font-size:1.5rem; line-height:1.25; font-weight:700; letter-spacing:-.02em; color:#0d0d0d; margin:2.5em 0 .75em; padding-top:1.4em; border-top:1px solid #ececec; scroll-margin-top:84px; }
        .pg-prose > h2:first-child { border-top:0; padding-top:0; margin-top:0; }
        .pg-prose h3 { font-size:1.125rem; line-height:1.35; font-weight:600; color:#0d0d0d; margin:1.75em 0 .5em; }
        .page-blog-post .pg-prose p, .page-blog-post .pg-prose li, .page-blog-post .pg-prose td { color:#27272a; opacity:1; }
        .page-blog-post .pg-prose strong { color:#0d0d0d; font-weight:600; }
        .pg-prose p { margin:0 0 1.15em; }
        .pg-prose a { color:#0b63ff; font-weight:500; text-decoration:underline; text-decoration-color:rgba(11,99,255,.35); text-decoration-thickness:1px; text-underline-offset:3px; transition:text-decoration-color .15s; }
        .pg-prose a:hover { text-decoration-color:#0b63ff; }
        .pg-prose ul { margin:0 0 1.25em; padding-left:1.35em; }
        .pg-prose ul li { margin:.45em 0; padding-left:.15em; }
        .pg-prose ul li::marker { color:#a1a1aa; }
        .pg-prose ol { list-style:none; counter-reset:st; padding:0; margin:0 0 1.35em; display:grid; gap:12px; }
        .pg-prose ol > li { counter-increment:st; position:relative; padding:1px 0 1px 36px; margin:0; }
        .pg-prose ol > li::before { content:counter(st); position:absolute; left:0; top:2px; width:24px; height:24px; border-radius:999px; background:#f4f4f5; border:1px solid #e5e7eb; color:#0d0d0d; font-size:12px; font-weight:700; display:grid; place-items:center; }
        .pg-prose ol > li > ul, .pg-prose ol > li > ol { margin:.6em 0 0; }
        .pg-prose code { font-size:.86em; background:#f4f4f5; color:#18181b; padding:.14em .4em; border-radius:4px; }
        .pg-prose pre { background:#18181b; color:#f4f4f5; border-radius:10px; padding:16px 18px; overflow-x:auto; margin:0 0 1.35em; font-size:13.5px; line-height:1.6; max-width:72ch; }
        .pg-prose pre code { background:transparent; color:inherit; padding:0; }
        .pg-prose blockquote { margin:0 0 1.35em; padding:14px 18px; background:#fafafa; border:1px solid #e5e7eb; border-left:3px solid #0b63ff; border-radius:0 10px 10px 0; color:#3f3f46; font-size:14.5px; }
        .pg-prose blockquote p:last-child { margin:0; }
        .pg-prose hr { border:0; border-top:1px solid #ececec; margin:2em 0; max-width:72ch; }
        .pg-prose p.pg-disclosure { background:#fafafa; border:1px solid #e5e7eb; border-radius:10px; padding:14px 18px; font-size:13.5px; line-height:1.62; color:#52525b; margin:0 0 1.6em; }
        .pg-prose p.pg-sources { margin:2em 0 0; padding:14px 18px; background:#fafafa; border:1px solid #e5e7eb; border-radius:10px; font-size:13px; line-height:1.65; color:#52525b; }
        .pg-prose p.pg-sources em { font-style:normal; }
        .pg-table-block { margin:1.6em 0 2em; }
        .pg-table-hint { display:none; font-size:12px; font-weight:500; color:#71717a; margin:0 0 6px 2px; }
        .pg-table-bar { display:flex; justify-content:space-between; align-items:center; gap:12px; padding:8px 14px; background:#fafafa; border:1px solid #e5e7eb; border-bottom:0; border-radius:12px 12px 0 0; font-size:12px; font-weight:500; color:#71717a; }
        .pg-table-swipe { color:#52525b; font-weight:600; white-space:nowrap; }
        .blog-table-wrap { width:100%; overflow-x:auto; -webkit-overflow-scrolling:touch; border:1px solid #e5e7eb; border-radius:12px; background:#ffffff; box-shadow:0 1px 3px rgba(0,0,0,.04); }
        .pg-table-wide .blog-table-wrap { border-radius:0 0 12px 12px; }
        .blog-table { width:100%; border-collapse:collapse; font-size:13.5px; line-height:1.55; text-align:left; font-variant-numeric:tabular-nums; }
        .pg-table-wide .blog-table { min-width:960px; }
        .pg-table-wide .blog-table[data-cols="5"], .pg-table-wide .blog-table[data-cols="6"] { min-width:840px; }
        .blog-table th { background:#f8f9fa; color:#3f3f46; font-size:12px; letter-spacing:.02em; text-transform:uppercase; padding:12px 16px; font-weight:600; vertical-align:bottom; border-bottom:1px solid #e5e7eb; }
        .blog-table th.pg-col-ours { background:#f5f9ff; border-top:2px solid #0b63ff; color:#0d0d0d; }
        .pg-col-label { display:block; font-size:10px; font-weight:700; letter-spacing:.06em; text-transform:uppercase; color:#0b63ff; margin-bottom:3px; }
        .pg-col-title { display:block; }
        .blog-table td { padding:13px 16px; border-top:1px solid #f1f1f1; vertical-align:top; color:#27272a; background:#ffffff; transition:background .12s; overflow-wrap:break-word; word-break:normal; }
        .blog-table td code { overflow-wrap:anywhere; word-break:normal; white-space:normal; display:inline; font-size:12px; background:#f4f4f5; color:#27272a; padding:1px 5px; border-radius:4px; border:none; }
        .blog-table th:first-child { position:sticky; left:0; z-index:2; background:#f8f9fa; box-shadow:1px 0 0 #ececec; }
        .blog-table td:first-child { position:sticky; left:0; z-index:1; font-weight:600; color:#0d0d0d; background:#ffffff; box-shadow:1px 0 0 #ececec; overflow-wrap:break-word; word-break:normal; }
        .pg-table-wide .blog-table th:first-child, .pg-table-wide .blog-table td:first-child { min-width:165px; max-width:220px; }
        .pg-table-wide .blog-table td:first-child { overflow:hidden; box-shadow:1px 0 0 #ececec, 4px 0 10px -4px rgba(15,23,42,.07); }
        .blog-table tbody tr:hover td { background:#fafafa; }
        .blog-table td.pg-col-ours, .blog-table tbody tr:hover td.pg-col-ours { background:#f5f9ff; border-left:1px solid #e5efff; border-right:1px solid #e5efff; color:#0d0d0d; }
        .blog-table tbody tr.pg-row-ours td, .blog-table tbody tr.pg-row-ours:hover td { background:#f5f9ff; }
        .blog-table tbody tr.pg-row-ours td:first-child { box-shadow:inset 3px 0 0 #0b63ff, 1px 0 0 #dbeafe; color:#0d0d0d; background:#f5f9ff; }
        .pg-table-wide .blog-table tbody tr.pg-row-ours td:first-child { box-shadow:inset 3px 0 0 #0b63ff, 1px 0 0 #dbeafe, 4px 0 10px -4px rgba(15,23,42,.07); }
        .pg-ours-tag { display:inline-block; vertical-align:middle; margin-left:6px; font-size:10px; font-weight:700; letter-spacing:.05em; text-transform:uppercase; color:#0b63ff; background:#e8f1ff; padding:1px 6px; border-radius:4px; white-space:nowrap; }
        .pg-status { display:inline; font-weight:600; white-space:nowrap; }
        .pg-status-yes { color:#047857; }
        .pg-status-no { color:#be123c; }
        .pg-status-warn { color:#b45309; background:#fef3c7; padding:1px 6px; border-radius:4px; font-size:12.5px; }
        .pg-star { color:#d97706; font-weight:600; margin-left:1px; }
        .pg-faq-list { border-top:1px solid #e5e7eb; margin:1.25em 0 1.6em; }
        .pg-faq-item { border-bottom:1px solid #e5e7eb; background:transparent; }
        .pg-faq-q { cursor:pointer; list-style:none; display:flex; align-items:center; justify-content:space-between; gap:16px; padding:16px 0; }
        .pg-faq-q::-webkit-details-marker { display:none; }
        .pg-prose .pg-faq-q h3 { margin:0; padding:0; font-size:1rem; line-height:1.4; font-weight:600; color:#0d0d0d; max-width:none; }
        .pg-faq-icon { flex:0 0 auto; font-size:1.25rem; font-weight:400; color:#52525b; line-height:1; transition:transform .2s, color .15s; }
        .pg-faq-item[open] .pg-faq-icon { transform:rotate(45deg); color:#0d0d0d; }
        .pg-faq-a { padding:0 0 18px; color:#3f3f46; font-size:15px; line-height:1.68; }
        .pg-faq-a > *:last-child { margin-bottom:0; }
        .pg-side { position:sticky; top:84px; display:grid; gap:20px; }
        .pg-toc-wrap h2 { font-size:11.5px; font-weight:700; letter-spacing:.06em; text-transform:uppercase; color:#71717a; margin:0 0 10px; }
        .pg-toc { list-style:none; margin:0; padding:0; border-left:1px solid #e5e7eb; display:grid; gap:2px; }
        .pg-toc a { display:block; padding:5px 0 5px 14px; margin-left:-1px; border-left:2px solid transparent; font-size:13.5px; line-height:1.4; color:#52525b; text-decoration:none; transition:color .15s, border-color .15s; }
        .pg-toc a:hover, .pg-toc a:focus-visible { color:#0d0d0d; border-left-color:#0b63ff; }
        .pg-install { background:#fafafa; border:1px solid #e5e7eb; border-radius:12px; padding:18px; color:#52525b; }
        .pg-install h2 { font-size:11px; font-weight:700; letter-spacing:.06em; text-transform:uppercase; color:#0b63ff; margin:0 0 6px; }
        .pg-install strong { display:block; color:#0d0d0d; font-size:15px; font-weight:700; margin-bottom:6px; }
        .pg-install p { margin:0 0 14px; font-size:13.5px; line-height:1.55; color:#52525b; }
        .pg-install small { display:block; margin-top:10px; font-size:12px; color:#71717a; text-align:center; }
        .pg-install small a { color:#0b63ff; text-decoration:underline; text-underline-offset:2px; }
        .pg-mtoc { display:none; margin:20px 0 0; background:#fafafa; border:1px solid #e5e7eb; border-radius:10px; padding:0 16px; }
        .pg-mtoc summary { cursor:pointer; font-size:14px; font-weight:600; color:#0d0d0d; padding:12px 0; }
        .pg-mtoc .pg-toc { margin-bottom:14px; }
        .pg-video { margin:28px 0 32px; max-width:72ch; }
        .pg-video-frame { border-radius:12px; overflow:hidden; border:1px solid #e5e7eb; box-shadow:0 4px 16px rgba(0,0,0,.06); }
        .pg-video-label { font-size:14px; font-weight:600; color:#52525b; margin:0 0 10px; }
        .pg-bio { display:flex; gap:16px; align-items:flex-start; margin:40px 0 0; padding:18px 20px; background:#fafafa; border:1px solid #e5e7eb; border-radius:12px; max-width:72ch; }
        .pg-bio img { width:46px; height:46px; border-radius:10px; background:#ffffff; border:1px solid #e5e7eb; padding:6px; flex:0 0 auto; }
        .pg-bio-label { font-size:11px; font-weight:700; letter-spacing:.06em; text-transform:uppercase; color:#71717a; margin-bottom:2px; }
        .pg-bio strong a { color:#0d0d0d; text-decoration:none; font-size:15px; font-weight:700; }
        .pg-bio strong a:hover { text-decoration:underline; }
        .pg-bio p { margin:4px 0 0; font-size:13.5px; line-height:1.58; color:#52525b; }
        .pg-bio-links a { color:#0b63ff; font-weight:500; text-decoration:underline; text-decoration-color:rgba(11,99,255,.35); text-underline-offset:3px; text-decoration-thickness:1px; }
        .pg-bio-links a:hover { text-decoration-color:#0b63ff; }
        .pg-standards { margin:16px 0 0; padding:16px 20px; background:#fafafa; border:1px solid #e5e7eb; border-radius:10px; color:#52525b; line-height:1.62; font-size:13.5px; max-width:72ch; }
        .pg-standards strong { color:#0d0d0d; }
        .pg-standards a { color:#0b63ff; font-weight:500; text-decoration:underline; text-decoration-color:rgba(11,99,255,.35); text-underline-offset:3px; text-decoration-thickness:1px; }
        .pg-standards a:hover { text-decoration-color:#0b63ff; }
        .pg-cta { margin:36px 0 0; background:#0d0d0d; border-radius:16px; padding:32px; color:#a1a1aa; display:flex; gap:24px; align-items:center; justify-content:space-between; flex-wrap:wrap; max-width:72ch; }
        .pg-cta-title { color:#ffffff; font-size:1.35rem; font-weight:700; letter-spacing:-.02em; margin:0 0 6px; }
        .pg-cta p { margin:0; max-width:440px; font-size:14.5px; line-height:1.6; color:#a1a1aa; }
        .pg-cta small { display:block; margin-top:8px; color:#71717a; font-size:12.5px; }
        .pg-cta .pg-btn { padding:12px 20px; white-space:nowrap; }
        .pg-related { padding:44px 0 72px; border-top:1px solid #ececec; margin-top:44px; }
        .pg-related h2 { font-size:1.35rem; font-weight:700; letter-spacing:-.02em; margin:0 0 18px; color:#0d0d0d; }
        .pg-related-grid { display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:16px; }
        .pg-rel { display:flex; flex-direction:column; background:#ffffff; border:1px solid #e5e7eb; border-radius:12px; padding:20px; text-decoration:none; color:inherit; transition:border-color .15s, transform .15s, box-shadow .15s; }
        .pg-rel:hover { border-color:#cbd5e1; transform:translateY(-2px); box-shadow:0 6px 18px rgba(15,23,42,.05); }
        .pg-rel-cat { font-size:11px; font-weight:600; letter-spacing:.05em; text-transform:uppercase; color:#52525b; margin-bottom:8px; }
        .pg-rel h3 { font-size:1rem; line-height:1.38; font-weight:700; letter-spacing:-.01em; margin:0 0 8px; color:#0d0d0d; }
        .pg-rel p { margin:0 0 14px; font-size:13.5px; color:#52525b; line-height:1.55; flex:1; }
        .pg-rel-foot { display:flex; justify-content:space-between; align-items:center; font-size:12.5px; color:#71717a; border-top:1px solid #f1f1f1; padding-top:10px; }
        .pg-rel-foot strong { color:#0b63ff; font-weight:600; }
        @media (max-width:1000px) {
          .pg-grid { grid-template-columns:minmax(0,1fr); gap:0; }
          .pg-side { display:none; }
          .pg-mtoc { display:block; }
          .pg-hero-grid { grid-template-columns:minmax(0,1fr); gap:24px; }
          .pg-related-grid { grid-template-columns:1fr; }
        }
        @media (max-width:900px) {
          .pg-facts { grid-template-columns:repeat(2,minmax(0,1fr)); }
          .pg-fact { border-bottom:1px solid #ececec; }
          .pg-fact:nth-child(2n) { border-right:0; }
          .pg-fact:nth-last-child(-n+2) { border-bottom:0; }
        }
        @media (max-width:768px) {
          .pg-table-hint { display:block; }
          .pg-table-block[data-cols="3"] .blog-table, .pg-table-block[data-cols="4"] .blog-table { min-width:520px; }
        }
        @media (max-width:600px) {
          .pg-wrap { padding:0 16px; }
          .pg-hero { padding:22px 0 28px; }
          .pg-head h1 { font-size:1.75rem; }
          .pg-prose { font-size:15px; }
          .pg-prose h2 { font-size:1.35rem; }
          .pg-facts { grid-template-columns:1fr; }
          .pg-fact, .pg-fact:nth-last-child(-n+2) { border-right:0; border-bottom:1px solid #ececec; }
          .pg-fact:last-child { border-bottom:0; }
          .pg-cta { padding:24px 20px; }
          .pg-cta .pg-btn { width:100%; }
        }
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
          <div className="pg-progress" aria-hidden="true" />
          <section className="pg-hero">
          <div className="pg-wrap">
            <nav className="pg-crumbs" aria-label="Breadcrumb">
              <a href="/">Home</a><span>/</span>
              <a href="/blog">Guides</a><span>/</span>
              <span aria-current="page">{crumbLabel}</span>
            </nav>

            <div className="pg-hero-grid">
            <header className="pg-head">
              <div className="pg-meta-line">
                <span className="pg-meta-cat">{String(data.category || 'Guides')}</span>
                <span className="pg-meta-sep">·</span>
                <span>{readingTime}</span>
                {updated && (
                  <>
                    <span className="pg-meta-sep">·</span>
                    <span>{isComparison ? 'Verified' : 'Updated'} <time dateTime={updatedIso}>{updated}</time></span>
                  </>
                )}
              </div>
              <h1>{String(data.title)}</h1>
              <p className="pg-desc">{String(data.description || '')}</p>
              <div className="pg-by">
                <img src="/assets/images/img_a38993e738.webp" alt="" width="28" height="28" />
                <a className="pg-author" href={AUTHOR.url} target="_blank" rel="noopener noreferrer author">{AUTHOR.name}</a>
                {published && published !== updated && (
                  <>
                    <span className="sep">·</span>
                    <span>Published <time dateTime={publishedIso}>{published}</time></span>
                  </>
                )}
              </div>
            </header>

            {data.tldr && (
              <section className="pg-answer" aria-label="Quick answer">
                <div className="pg-answer-label">Quick Answer</div>
                <p>{String(data.tldr)}</p>
                <div className="pg-answer-cta">
                  <a className="pg-btn" href={installHref} target="_blank" rel="noopener noreferrer">
                    Add to Chrome - {freeDownloadsLabel}
                  </a>
                  <a className="pg-answer-sub" href="/#pricing">
                    See ${LIFETIME_PRICE} Lifetime Pro (one-time) →
                  </a>
                </div>
              </section>
            )}
            </div>

            {quickFacts.length > 0 && (
              <dl className="pg-facts" aria-label="At a glance">
                {quickFacts.slice(0, 4).map((f) => (
                  <div className="pg-fact" key={f.label}>
                    <dt>{f.label}</dt>
                    <dd>{f.value}</dd>
                  </div>
                ))}
              </dl>
            )}
          </div>
          </section>

          <div className="pg-wrap">
            {toc.length > 0 && (
              <details className="pg-mtoc">
                <summary>On this page</summary>
                <ul className="pg-toc">
                  {toc.map((t) => (
                    <li key={t.id}><a href={`#${t.id}`}>{t.text}</a></li>
                  ))}
                </ul>
              </details>
            )}

            <div className="pg-grid">
              <article className="pg-article">
                <div className="pg-prose" dangerouslySetInnerHTML={{ __html: introHtml }} />

                {data.video_url && (
                  <section className="pg-video" aria-label="Demo video">
                    <div className="pg-video-label">Watch the demo</div>
                    <div className="pg-video-frame"><DemoVideo /></div>
                  </section>
                )}

                {restHtml && (
                  <div className="pg-prose pg-prose-cont" dangerouslySetInnerHTML={{ __html: restHtml }} />
                )}

                <aside className="pg-bio" aria-label="About the author">
                  <img src="/assets/images/img_a38993e738.webp" alt="" width="46" height="46" />
                  <div>
                    <div className="pg-bio-label">About the author</div>
                    <strong><a href={AUTHOR.url} target="_blank" rel="noopener noreferrer author">{AUTHOR.name}</a></strong>
                    <p>{AUTHOR.bio}</p>
                    <p className="pg-bio-links"><a href={AUTHOR.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a> · <a href={AUTHOR.github} target="_blank" rel="noopener noreferrer">GitHub</a></p>
                  </div>
                </aside>

                <p className="pg-standards">
                  <strong>Editorial standards.</strong> Written by someone who works on {SITE_NAME}, so read product claims with that in mind. Facts about our own product are checked against the current extension, pricing page and refund policy. Facts about other tools come from their public Chrome Web Store listings or project pages and are labelled as such. Last reviewed {updated ? <time dateTime={updatedIso}>{updated}</time> : ''}. Spotted an error? Email <a href="mailto:hello@skoolvideosaver.com">hello@skoolvideosaver.com</a>.
                </p>

                <section className="pg-cta" aria-label="Install the extension">
                  <div>
                    <div className="pg-cta-title">Ready to save your Skool videos as MP4?</div>
                    <p>Install {SITE_NAME} and try it on your own lessons with {freeDownloadsLabel}. No credit card required.</p>
                    <small>Then ${MONTHLY_PRICE}/month ({REFUND_DAYS}-day refund) or ${LIFETIME_PRICE} one-time Lifetime Pro (non-refundable)</small>
                  </div>
                  <a className="pg-btn" href={installHref} target="_blank" rel="noopener noreferrer">Add to Chrome - {freeDownloadsLabel}</a>
                </section>
              </article>

              <aside className="pg-side" aria-label="Article tools">
                {toc.length > 0 && (
                  <nav className="pg-toc-wrap" aria-label="On this page">
                    <h2>On this page</h2>
                    <ul className="pg-toc">
                      {toc.map((t) => (
                        <li key={t.id}><a href={`#${t.id}`}>{t.text}</a></li>
                      ))}
                    </ul>
                  </nav>
                )}
                <div className="pg-install">
                  <h2>Chrome extension</h2>
                  <strong>{SITE_NAME}</strong>
                  <p>Saves Skool lessons and community videos as MP4 files, processed locally in your browser.</p>
                  <a className="pg-btn" href={installHref} target="_blank" rel="noopener noreferrer">Install free extension</a>
                  <small>{freeDownloadsLabel} · <a href="/#pricing">See pricing</a></small>
                </div>
              </aside>
            </div>

            <section className="pg-related" aria-label="Related guides">
              <h2>Related guides</h2>
              <div className="pg-related-grid">
                {relatedPosts.map((rp) => (
                  <a key={rp.slug} className="pg-rel" href={`/blog/${rp.slug}`}>
                    <span className="pg-rel-cat">{rp.category}</span>
                    <h3>{rp.title}</h3>
                    <p>{rp.description}</p>
                    <div className="pg-rel-foot">
                      <span>{rp.readingTime}</span>
                      <strong>Read →</strong>
                    </div>
                  </a>
                ))}
              </div>
            </section>
          </div>
        </main>

        <SiteFooter />
      </div>
    </div>
  );
}
