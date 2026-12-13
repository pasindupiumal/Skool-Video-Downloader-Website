import React from 'react';
import '@/styles/shell.css';
import './guide.css';
import HeaderAuthActions from '@/components/HeaderAuthActions';
import SiteFooter from '@/components/SiteFooter';
import DemoVideo from '@/components/DemoVideo';
import { AUTHOR } from '@/lib/author';
import {
  CHROME_STORE_URL,
  FREE_DOWNLOADS,
  LIFETIME_PRICE,
  MONTHLY_PRICE,
  REFUND_DAYS,
  SITE_NAME,
} from '@/lib/site';
import type {
  GuideCategoryLabel,
  GuideFaqItem,
  GuideQuickSummary,
  GuideRelatedLink,
} from './types';

export interface GuideLayoutProps {
  breadcrumbLabel: string;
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
  children: React.ReactNode;
  showDemoVideo?: boolean;
  demoHeading?: string;
  demoSubtext?: string;
  faqs: GuideFaqItem[];
  faqTitle?: string;
  relatedLinks: GuideRelatedLink[];
  relatedTitle?: string;
  ctaHeadline?: string;
  ctaSubtext?: string;
}

export default function GuideLayout({
  breadcrumbLabel,
  categoryLabel,
  badgeLabel,
  title,
  subtitle,
  readingTime,
  updatedLabel,
  updatedIso,
  publishedLabel,
  publishedIso,
  noticeBanner,
  quickSummary,
  showHeroActions = true,
  ctaPrimaryLabel,
  ctaSecondaryLabel,
  children,
  showDemoVideo = false,
  demoHeading = 'Watch how Video Saver for Skool works',
  demoSubtext = 'Save lessons from Skool native, YouTube, Loom, Vimeo, and Wistia as standard MP4 files processed locally in your browser.',
  faqs,
  faqTitle = 'Frequently Asked Questions',
  relatedLinks,
  relatedTitle = 'Related Guides & Comparisons',
  ctaHeadline = 'Ready to save your Skool lessons as MP4?',
  ctaSubtext,
}: GuideLayoutProps) {
  const defaultPrimaryCta = `Add to Chrome — ${FREE_DOWNLOADS} free downloads`;
  const defaultSecondaryCta = `$${LIFETIME_PRICE} Lifetime Pro (one-time)`;

  return (
    <div className="page-index site-layout gd-page">
      <header className="index-header">
        <div className="header-container">
          <a className="header-logo" href="/">
            <img
              src="/assets/images/img_a38993e738.webp"
              height={30}
              width={30}
              alt="Video Saver for Skool logo"
            />
            <span>{SITE_NAME}</span>
          </a>
          <nav className="header-nav" aria-label="Primary">
            <a href="/#features">Features</a>
            <a href="/#pricing">Pricing</a>
            <a href="/blog" style={{ fontWeight: 600, color: '#0b63ff' }}>
              Guides
            </a>
          </nav>
          <HeaderAuthActions />
        </div>
      </header>

      <main className="gd-main">
        {/* Clean Editorial Hero Band */}
        <section className="gd-hero">
          <div className="gd-wrap">
            <nav className="gd-crumbs" aria-label="Breadcrumb">
              <a href="/">Home</a>
              <span aria-hidden="true">/</span>
              <a href="/blog">Guides</a>
              <span aria-hidden="true">/</span>
              <span aria-current="page">{breadcrumbLabel}</span>
            </nav>

            <div className="gd-hero-top">
              <div className="gd-hero-kicker">
                <span className="gd-kicker-cat">{categoryLabel}</span>
                {badgeLabel && (
                  <>
                    <span className="gd-kicker-dot" aria-hidden="true">
                      ·
                    </span>
                    <span className="gd-kicker-badge">{badgeLabel}</span>
                  </>
                )}
                {readingTime && (
                  <>
                    <span className="gd-kicker-dot" aria-hidden="true">
                      ·
                    </span>
                    <span className="gd-kicker-meta">{readingTime}</span>
                  </>
                )}
                <span className="gd-verified-chip">
                  <svg
                    width="13"
                    height="13"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  <span>
                    Updated <time dateTime={updatedIso}>{updatedLabel}</time>
                  </span>
                </span>
              </div>

              <h1 className="gd-h1">{title}</h1>
              <p className="gd-lede">{subtitle}</p>

              <div className="gd-hero-foot">
                {showHeroActions && (
                  <div className="gd-hero-actions">
                    <a
                      href={CHROME_STORE_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="gd-btn gd-btn--primary"
                    >
                      {ctaPrimaryLabel || defaultPrimaryCta}
                    </a>
                    <a href="/#pricing" className="gd-btn gd-btn--secondary">
                      {ctaSecondaryLabel || defaultSecondaryCta}
                    </a>
                  </div>
                )}

                <div className="gd-byline">
                  <img
                    src="/assets/images/img_a38993e738.webp"
                    alt=""
                    width={24}
                    height={24}
                  />
                  <span>
                    By{' '}
                    <a
                      href={AUTHOR.url}
                      target="_blank"
                      rel="noopener noreferrer author"
                    >
                      {AUTHOR.name}
                    </a>
                  </span>
                  {publishedLabel &&
                    publishedIso &&
                    publishedLabel !== updatedLabel && (
                      <>
                        <span className="gd-kicker-dot" aria-hidden="true">
                          ·
                        </span>
                        <span>
                          Published{' '}
                          <time dateTime={publishedIso}>{publishedLabel}</time>
                        </span>
                      </>
                    )}
                </div>
              </div>
            </div>

            {noticeBanner && (
              <aside className="gd-notice" aria-label="Notice">
                <span className="gd-notice-tag">Notice</span>
                <p>{noticeBanner}</p>
              </aside>
            )}

            {/* Quick Answer + 4-Column Quick Specs Strip */}
            <div className="gd-summary-card">
              <div className="gd-summary-copy">
                <span className="gd-summary-kicker">Quick summary</span>
                <h2>{quickSummary.headline}</h2>
                <p>{quickSummary.body}</p>
              </div>
              {quickSummary.quickSpecs.length > 0 && (
                <dl className="gd-specs-grid" aria-label="Key facts">
                  {quickSummary.quickSpecs.slice(0, 4).map((spec) => (
                    <div key={spec.label} className="gd-spec-item">
                      <dt>{spec.label}</dt>
                      <dd>{spec.value}</dd>
                    </div>
                  ))}
                </dl>
              )}
            </div>
          </div>
        </section>

        {/* Bespoke Guide Sections */}
        <div className="gd-wrap gd-body">{children}</div>

        {/* Optional Demo Video Showcase */}
        {showDemoVideo && (
          <div className="gd-wrap">
            <section
              className="gd-section gd-demo-section"
              aria-labelledby="gd-demo-heading"
            >
              <div className="gd-section-head">
                <div>
                  <h2 id="gd-demo-heading">{demoHeading}</h2>
                  <p className="gd-section-sub">{demoSubtext}</p>
                </div>
              </div>
              <div className="gd-demo-frame">
                <DemoVideo />
              </div>
            </section>
          </div>
        )}

        {/* Hairline FAQ Accordion */}
        {faqs.length > 0 && (
          <div className="gd-wrap">
            <section
              className="gd-section"
              id="frequently-asked-questions"
              aria-labelledby="gd-faq-heading"
            >
              <div className="gd-section-head">
                <div>
                  <h2 id="gd-faq-heading">{faqTitle}</h2>
                </div>
              </div>
              <div className="gd-faq">
                {faqs.map((item, idx) => (
                  <details
                    key={item.q}
                    className="gd-faq-item"
                    open={idx === 0}
                  >
                    <summary className="gd-faq-q">
                      <h3>{item.q}</h3>
                      <span className="gd-faq-icon" aria-hidden="true">
                        +
                      </span>
                    </summary>
                    <div className="gd-faq-a">
                      <p>{item.a}</p>
                    </div>
                  </details>
                ))}
              </div>
            </section>
          </div>
        )}

        {/* Author & Editorial Standards Bar */}
        <div className="gd-wrap">
          <aside className="gd-author-bar" aria-label="About the author">
            <img
              src="/assets/images/img_a38993e738.webp"
              alt=""
              width={40}
              height={40}
            />
            <div className="gd-author-copy">
              <div className="gd-author-head">
                <strong>
                  <a
                    href={AUTHOR.url}
                    target="_blank"
                    rel="noopener noreferrer author"
                  >
                    {AUTHOR.name}
                  </a>
                </strong>
                <span>{AUTHOR.jobTitle} · Foundry One LLC</span>
              </div>
              <p>
                {AUTHOR.bio} Written by the team behind {SITE_NAME} and reviewed{' '}
                <time dateTime={updatedIso}>{updatedLabel}</time>. Spotted an
                outdated detail? Email{' '}
                <a href="mailto:hello@skoolvideosaver.com">
                  hello@skoolvideosaver.com
                </a>
                .
              </p>
            </div>
          </aside>
        </div>

        {/* Dark #0f172a Bottom Conversion Strip */}
        <div className="gd-wrap">
          <section className="gd-bottom-cta" aria-label="Install Video Saver for Skool">
            <div className="gd-bottom-cta-copy">
              <span className="gd-bottom-cta-kicker">
                Chrome, Edge, Brave &amp; Opera
              </span>
              <h2>{ctaHeadline}</h2>
              <p>
                {ctaSubtext ||
                  `Try ${SITE_NAME} on your own Skool lessons with ${FREE_DOWNLOADS} downloads in total — no credit card required upfront. Upgrade anytime to $${MONTHLY_PRICE}/month (${REFUND_DAYS}-day refund policy) or $${LIFETIME_PRICE} one-time Lifetime Pro (non-refundable; test free first).`}
              </p>
            </div>
            <div className="gd-bottom-cta-actions">
              <a
                href={CHROME_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="gd-btn gd-btn--primary gd-btn--lg"
              >
                {ctaPrimaryLabel || defaultPrimaryCta}
              </a>
              <a href="/#pricing" className="gd-btn gd-btn--dark-outline">
                See ${LIFETIME_PRICE} Lifetime Pro →
              </a>
            </div>
          </section>
        </div>

        {/* 3-Column Related Guides Strip */}
        {relatedLinks.length > 0 && (
          <div className="gd-wrap">
            <section
              className="gd-section gd-related"
              aria-labelledby="gd-related-heading"
            >
              <div className="gd-section-head">
                <div>
                  <h2 id="gd-related-heading">{relatedTitle}</h2>
                </div>
                <a href="/blog" className="gd-text-link">
                  Browse all guides →
                </a>
              </div>
              <div className="gd-related-grid">
                {relatedLinks.slice(0, 3).map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    className="gd-related-card"
                  >
                    {link.tag && (
                      <span className="gd-related-tag">{link.tag}</span>
                    )}
                    <h3>{link.label}</h3>
                    <p>{link.desc}</p>
                    <span className="gd-related-arrow">Read guide →</span>
                  </a>
                ))}
              </div>
            </section>
          </div>
        )}
      </main>

      <SiteFooter />
    </div>
  );
}
