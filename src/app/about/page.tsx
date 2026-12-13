import React from 'react';
import type { Metadata } from 'next';
import { AUTHOR } from "@/lib/author";
import {
  CHROME_STORE_URL,
  DISCORD_INVITE_URL,
  FREE_DOWNLOADS,
  LIFETIME_PRICE,
  MONTHLY_PRICE,
  REFUND_DAYS,
  SITE_NAME,
  SITE_URL,
} from "@/lib/site";
import { aboutPageSchema, jsonLd } from "@/lib/seo";
import HeaderAuthActions from "@/components/HeaderAuthActions";
import SiteFooter from "@/components/SiteFooter";

const ABOUT_TITLE = `About ${SITE_NAME} | Skool Video Downloader`;
const ABOUT_DESCRIPTION = `Built by ${AUTHOR.name}. Save Skool videos locally as MP4 in Chrome, Edge, Brave & Opera. ${FREE_DOWNLOADS} free downloads, $${MONTHLY_PRICE}/mo (${REFUND_DAYS}-day refund) or $${LIFETIME_PRICE} lifetime.`;

export const metadata: Metadata = {
  title: ABOUT_TITLE,
  description: ABOUT_DESCRIPTION,
  alternates: { canonical: '/about' },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: SITE_NAME,
    url: `${SITE_URL}/about`,
    title: `About ${SITE_NAME} | Independent Chrome Extension`,
    description: `Built by ${AUTHOR.name}. Saves Skool lessons locally in your browser with ${FREE_DOWNLOADS} downloads in total on the free trial. Not affiliated with Skool.`,
    images: [{ url: `${SITE_URL}/opengraph-image.jpg`, width: 1200, height: 630, alt: SITE_NAME }],
  },
  twitter: {
    card: 'summary_large_image',
    title: ABOUT_TITLE,
    description: ABOUT_DESCRIPTION,
    images: [`${SITE_URL}/opengraph-image.jpg`],
  },
};

export default function AboutPage() {
  return (
    <>
      <link rel="stylesheet" href="/assets/css/dmca.css?v=3" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(aboutPageSchema()) }} />

      <div className="page-index site-layout">
        <header className="index-header">
          <div className="header-container">
            <a className="header-logo" href="/">
              <img src="/assets/images/img_a38993e738.webp" height={30} width={30} alt="Video Saver for Skool Logo" />
              <span>{SITE_NAME}</span>
            </a>
            <nav className="header-nav">
              <a href="/#features">Features</a>
              <a href="/#pricing">Pricing</a>
              <a href="/blog">Guides</a>
            </nav>
            <HeaderAuthActions />
          </div>
        </header>

        <main className="site-main">
          <section className="inner-hero">
            <div className="inner-hero-wrap">
              <nav className="inner-crumbs" aria-label="Breadcrumb">
                <a href="/">Home</a>
                <span aria-hidden="true">/</span>
                <span aria-current="page">About</span>
              </nav>
              <h1>About {SITE_NAME}</h1>
              <p className="inner-hero-sub">
                Independent browser extension built by {AUTHOR.name} and operated by Foundry One LLC for saving Skool lessons locally as MP4 files.
              </p>
              <div className="inner-meta">
                <time dateTime="2026-12-13">Last updated: December 13, 2026</time>
              </div>
            </div>
          </section>

          <div className="blog-layout">
            <article className="blog-article">
              <div className="blog-article-content">
                <p className="blog-paragraph">
                  <strong className="blog-strong">{SITE_NAME}</strong> is an independent desktop browser extension built by{' '}
                  <a className="blog-link" href={AUTHOR.url} target="_blank" rel="noopener noreferrer">{AUTHOR.name}</a>{' '}
                  for students who want to archive Skool classroom lessons and community post videos for personal offline study.
                  It runs locally in your browser and is not affiliated with Skool.
                </p>

                <h2 className="blog-h2">Quick Facts</h2>
                <dl className="inner-facts-grid">
                  <div className="inner-fact-card">
                    <dt>Product Name</dt>
                    <dd>{SITE_NAME} (also searched as Skool Video Saver or Skool Video Downloader)</dd>
                  </div>
                  <div className="inner-fact-card">
                    <dt>Developer</dt>
                    <dd>{AUTHOR.name} ({AUTHOR.jobTitle})</dd>
                  </div>
                  <div className="inner-fact-card">
                    <dt>Operator</dt>
                    <dd>Foundry One LLC (United States)</dd>
                  </div>
                  <div className="inner-fact-card">
                    <dt>Supported Browsers</dt>
                    <dd>Chrome, Edge, Brave, and Opera (Windows, macOS, Linux)</dd>
                  </div>
                  <div className="inner-fact-card">
                    <dt>Supported Players</dt>
                    <dd>Skool native player (Mux/HLS), YouTube, Loom, Vimeo, and Wistia embeds</dd>
                  </div>
                  <div className="inner-fact-card">
                    <dt>Video Processing</dt>
                    <dd>Local inside your browser — videos are never uploaded to our servers</dd>
                  </div>
                  <div className="inner-fact-card">
                    <dt>Pricing</dt>
                    <dd>{FREE_DOWNLOADS} downloads in total free trial, then ${MONTHLY_PRICE}/month ({REFUND_DAYS}-day refund) or ${LIFETIME_PRICE} one-time Lifetime Pro (no refunds on Lifetime)</dd>
                  </div>
                  <div className="inner-fact-card">
                    <dt>Support</dt>
                    <dd>
                      <a className="blog-link" href="mailto:hello@skoolvideosaver.com">hello@skoolvideosaver.com</a> and{' '}
                      <a className="blog-link" href={DISCORD_INVITE_URL} target="_blank" rel="noopener noreferrer">Discord</a>
                    </dd>
                  </div>
                </dl>

                <h2 className="blog-h2">Who Builds {SITE_NAME}</h2>
                <p className="blog-paragraph">
                  {AUTHOR.bio} You can find his work on{' '}
                  <a className="blog-link" href={AUTHOR.url} target="_blank" rel="noopener noreferrer">pasindupiumal.com</a>,{' '}
                  <a className="blog-link" href={AUTHOR.github} target="_blank" rel="noopener noreferrer">GitHub</a>, and{' '}
                  <a className="blog-link" href={AUTHOR.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>.
                  The extension is distributed via the{' '}
                  <a className="blog-link" href={CHROME_STORE_URL} target="_blank" rel="noopener noreferrer">Chrome Web Store</a>.
                </p>

                <h2 className="blog-h2">How It Works &amp; Privacy</h2>
                <p className="blog-paragraph">
                  When you open a Skool lesson or community post you already have permission to watch, the extension detects the active video player and converts the stream to an MP4 file directly on your computer. We do not track your Skool browsing history or store your downloaded videos on external servers. Read the full <a className="blog-link" href="/privacy">Privacy Policy</a> for details on license verification.
                </p>

                <h2 className="blog-h2">Independent Product &amp; Non-Affiliation</h2>
                <p className="blog-paragraph">
                  {SITE_NAME} is an independent software product. It is <strong className="blog-strong">not affiliated with, endorsed by, or sponsored by Skool.com</strong>, nor is it affiliated with third-party extensions such as Downloader for Skool (serp.co) or Skool Video Download Tools (Allen Five Holdings LLC / A5). Intended strictly for personal offline study of content you are authorized to access; see our <a className="blog-link" href="/terms">Terms of Service</a> and <a className="blog-link" href="/dmca">DMCA Policy</a>.
                </p>

                <h2 className="blog-h2">Contact &amp; Resources</h2>
                <p className="blog-paragraph">
                  Need help with a lesson, license, or refund? Email{' '}
                  <a className="blog-link" href="mailto:hello@skoolvideosaver.com">hello@skoolvideosaver.com</a>, use the{' '}
                  <a className="blog-link" href="/contact">contact form</a>, or join our{' '}
                  <a className="blog-link" href={DISCORD_INVITE_URL} target="_blank" rel="noopener noreferrer">Discord community</a>.
                  You can also browse our <a className="blog-link" href="/blog">guides &amp; tutorials</a>,{' '}
                  <a className="blog-link" href="/refund-policy">refund policy ({REFUND_DAYS}-day Monthly; no refunds on Lifetime)</a>, or{' '}
                  <a className="blog-link" href="/pricing.md">markdown pricing sheet</a>.
                </p>
              </div>
            </article>

            <aside className="inner-help-strip" aria-label="Next steps">
              <div className="inner-help-copy">
                <strong>Ready to try {SITE_NAME}?</strong>
                <span>Start with {FREE_DOWNLOADS} downloads in total on the free trial. {REFUND_DAYS}-day refund on Monthly; no refunds on Lifetime Pro.</span>
              </div>
              <div className="inner-help-actions">
                <a className="button button--primary button--small" href="/#pricing">See Pricing</a>
                <a className="button button--secondary button--small" href="/blog">Browse Guides</a>
                <a className="button button--secondary button--small" href="/contact">Contact Support</a>
              </div>
            </aside>
          </div>
        </main>

        <SiteFooter />
      </div>
    </>
  );
}
