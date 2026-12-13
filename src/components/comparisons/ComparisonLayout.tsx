import React from 'react';
import './comparison.css';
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
import type { FaqItem, PrimarySource, RelatedLink } from './types';

export interface ComparisonLayoutProps {
  breadcrumbLabel: string;
  categoryLabel?: string;
  badgeLabel?: string;
  title: string;
  subtitle: string;
  updatedLabel: string;
  updatedIso: string;
  publishedLabel?: string;
  publishedIso?: string;
  disclosure: string;
  /** Optional above-the-fold module rendered inside the hero band (e.g. Split Verdict Cards or Best Picks) */
  heroBelow?: React.ReactNode;
  /** Set true if heroBelow already includes primary CTAs and you want an even cleaner top header */
  hideHeroActions?: boolean;
  children: React.ReactNode;
  showDemoVideo?: boolean;
  demoHeading?: string;
  demoSubtext?: string;
  faqs: FaqItem[];
  faqTitle?: string;
  primarySources: PrimarySource[];
  sourcesCheckedLabel?: string;
  relatedLinks: RelatedLink[];
  relatedTitle?: string;
  ctaHeadline?: string;
  ctaSubtext?: string;
}

export default function ComparisonLayout({
  breadcrumbLabel,
  categoryLabel = 'Comparisons',
  badgeLabel,
  title,
  subtitle,
  updatedLabel,
  updatedIso,
  publishedLabel,
  publishedIso,
  disclosure,
  heroBelow,
  hideHeroActions = false,
  children,
  showDemoVideo = true,
  demoHeading = 'See Video Saver for Skool in action',
  demoSubtext = 'One-click MP4 saving directly inside Skool lessons — native Mux, YouTube, Loom, Vimeo, and Wistia processed locally in your browser.',
  faqs,
  faqTitle = 'Frequently Asked Questions',
  primarySources,
  sourcesCheckedLabel,
  relatedLinks,
  relatedTitle = 'Related Comparisons & Guides',
  ctaHeadline = 'Save your Skool lessons as private MP4s',
  ctaSubtext,
}: ComparisonLayoutProps) {
  const freeDownloadsLabel = `${FREE_DOWNLOADS} free downloads per month`;
  const checkedDateLabel = sourcesCheckedLabel || updatedLabel;

  return (
    <div className="page-index site-layout cmp-page">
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

      <main className="cmp-main">
        {/* Crisp Editorial Hero Band */}
        <section className="cmp-hero">
          <div className="cmp-wrap">
            <nav className="cmp-crumbs" aria-label="Breadcrumb">
              <a href="/">Home</a>
              <span aria-hidden="true">/</span>
              <a href="/blog">Guides</a>
              <span aria-hidden="true">/</span>
              <span aria-current="page">{breadcrumbLabel}</span>
            </nav>

            <div className="cmp-hero-top">
              <div className="cmp-hero-kicker">
                <span className="cmp-kicker-cat">{categoryLabel}</span>
                {badgeLabel && (
                  <>
                    <span className="cmp-kicker-dot" aria-hidden="true">
                      ·
                    </span>
                    <span className="cmp-kicker-badge">{badgeLabel}</span>
                  </>
                )}
                <span className="cmp-verified-chip">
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
                    Verified{' '}
                    <time dateTime={updatedIso}>{updatedLabel}</time>
                  </span>
                </span>
              </div>

              <h1 className="cmp-h1">{title}</h1>
              <p className="cmp-lede">{subtitle}</p>

              <div className="cmp-hero-foot">
                {!hideHeroActions && (
                  <div className="cmp-hero-actions">
                    <a
                      href={CHROME_STORE_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="cmp-btn cmp-btn--primary"
                    >
                      Add to Chrome — {freeDownloadsLabel}
                    </a>
                    <a href="/#pricing" className="cmp-btn cmp-btn--secondary">
                      ${LIFETIME_PRICE} Lifetime Pro (one-time)
                    </a>
                  </div>
                )}

                <div className="cmp-byline">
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
                        <span className="cmp-kicker-dot" aria-hidden="true">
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

            {heroBelow && <div className="cmp-hero-below">{heroBelow}</div>}
          </div>
        </section>

        {/* Compact Editorial Transparency Bar */}
        <div className="cmp-wrap">
          <aside className="cmp-disclosure" aria-label="Editorial disclosure">
            <span className="cmp-disclosure-tag">Disclosure</span>
            <p>{disclosure}</p>
          </aside>
        </div>

        {/* Page-Specific Bespoke Comparison Content */}
        <div className="cmp-wrap cmp-body">{children}</div>

        {/* Optional Demo Video Showcase */}
        {showDemoVideo && (
          <div className="cmp-wrap">
            <section className="cmp-section cmp-demo-section" aria-labelledby="cmp-demo-heading">
              <div className="cmp-section-head">
                <div>
                  <h2 id="cmp-demo-heading">{demoHeading}</h2>
                  <p className="cmp-section-sub">{demoSubtext}</p>
                </div>
              </div>
              <div className="cmp-demo-frame">
                <DemoVideo />
              </div>
            </section>
          </div>
        )}

        {/* Hairline FAQ Accordion */}
        {faqs.length > 0 && (
          <div className="cmp-wrap">
            <section
              className="cmp-section"
              id="frequently-asked-questions"
              aria-labelledby="cmp-faq-heading"
            >
              <div className="cmp-section-head">
                <div>
                  <h2 id="cmp-faq-heading">{faqTitle}</h2>
                </div>
              </div>
              <div className="cmp-faq">
                {faqs.map((item, idx) => (
                  <details
                    key={item.q}
                    className="cmp-faq-item"
                    open={idx === 0}
                  >
                    <summary className="cmp-faq-q">
                      <h3>{item.q}</h3>
                      <span className="cmp-faq-icon" aria-hidden="true">
                        +
                      </span>
                    </summary>
                    <div className="cmp-faq-a">
                      <p>{item.a}</p>
                    </div>
                  </details>
                ))}
              </div>
            </section>
          </div>
        )}

        {/* Collapsible Primary Sources (100% in SSR DOM for SEO/AEO/GEO) */}
        {primarySources.length > 0 && (
          <div className="cmp-wrap">
            <section className="cmp-sources-wrap" aria-label="Primary sources">
              <details className="cmp-sources">
                <summary className="cmp-sources-summary">
                  <span className="cmp-sources-label">
                    View {primarySources.length} verified primary sources
                    (checked {checkedDateLabel})
                  </span>
                  <span className="cmp-sources-chevron" aria-hidden="true">
                    +
                  </span>
                </summary>
                <ol className="cmp-sources-list">
                  {primarySources.map((src) => (
                    <li key={`${src.label}-${src.url}`}>
                      <a
                        href={src.url}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {src.label}
                      </a>
                      <span className="cmp-source-url">{src.url}</span>
                    </li>
                  ))}
                </ol>
              </details>
            </section>
          </div>
        )}

        {/* Compact Author & Correction Bar */}
        <div className="cmp-wrap">
          <aside className="cmp-author-bar" aria-label="About the author">
            <img
              src="/assets/images/img_a38993e738.webp"
              alt=""
              width={40}
              height={40}
            />
            <div className="cmp-author-copy">
              <div className="cmp-author-head">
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
                {AUTHOR.bio} Last verified{' '}
                <time dateTime={updatedIso}>{updatedLabel}</time>. Spotted a
                price or policy change? Email{' '}
                <a href="mailto:hello@skoolvideosaver.com">
                  hello@skoolvideosaver.com
                </a>
                .
              </p>
            </div>
          </aside>
        </div>

        {/* Dark #0f172a Bottom Conversion Strip (Matches Homepage Lifetime Pro Card) */}
        <div className="cmp-wrap">
          <section className="cmp-bottom-cta" aria-label="Get Video Saver for Skool">
            <div className="cmp-bottom-cta-copy">
              <span className="cmp-bottom-cta-kicker">
                Chrome, Edge, Brave &amp; Opera
              </span>
              <h2>{ctaHeadline}</h2>
              <p>
                {ctaSubtext ||
                  `Try ${SITE_NAME} on your own classroom lessons with ${freeDownloadsLabel} — no card or sign-in upfront. Upgrade anytime to $${MONTHLY_PRICE}/month (${REFUND_DAYS}-day no-questions-asked refund) or $${LIFETIME_PRICE} one-time Lifetime Pro (non-refundable; test free first).`}
              </p>
            </div>
            <div className="cmp-bottom-cta-actions">
              <a
                href={CHROME_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="cmp-btn cmp-btn--primary cmp-btn--lg"
              >
                Add to Chrome — {freeDownloadsLabel}
              </a>
              <a href="/#pricing" className="cmp-btn cmp-btn--dark-outline">
                See ${LIFETIME_PRICE} Lifetime Pro →
              </a>
            </div>
          </section>
        </div>

        {/* Crisp 3-Column Related Comparisons Strip */}
        {relatedLinks.length > 0 && (
          <div className="cmp-wrap">
            <section
              className="cmp-section cmp-related"
              aria-labelledby="cmp-related-heading"
            >
              <div className="cmp-section-head">
                <div>
                  <h2 id="cmp-related-heading">{relatedTitle}</h2>
                </div>
                <a href="/blog" className="cmp-text-link">
                  Browse all guides →
                </a>
              </div>
              <div className="cmp-related-grid">
                {relatedLinks.slice(0, 3).map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    className="cmp-related-card"
                  >
                    {link.tag && (
                      <span className="cmp-related-tag">{link.tag}</span>
                    )}
                    <h3>{link.label}</h3>
                    <p>{link.desc}</p>
                    <span className="cmp-related-arrow">Read comparison →</span>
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
