import React from 'react';
import { SITE_NAME, SITE_URL } from "@/lib/site";
import { jsonLd, webPageSchema } from "@/lib/seo";
import HeaderAuthActions from "@/components/HeaderAuthActions";
import SiteFooter from "@/components/SiteFooter";

const TERMS_TITLE = 'Terms of Service | Video Saver for Skool';
const TERMS_DESCRIPTION = 'Terms of Service for Video Saver for Skool (Foundry One LLC, US law): personal study use, 7-day refunds on Monthly, and no refunds on Lifetime Pro.';

export const metadata = {
  title: TERMS_TITLE,
  description: TERMS_DESCRIPTION,
  alternates: { canonical: '/terms' },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: SITE_NAME,
    url: `${SITE_URL}/terms`,
    title: TERMS_TITLE,
    description: TERMS_DESCRIPTION,
    images: [{ url: `${SITE_URL}/opengraph-image.jpg`, width: 1200, height: 630, alt: SITE_NAME }],
  },
  twitter: {
    card: 'summary_large_image',
    title: TERMS_TITLE,
    description: TERMS_DESCRIPTION,
    images: [`${SITE_URL}/opengraph-image.jpg`],
  },
};

export default function Page() {
  return (
    <>
      <link rel="stylesheet" href="/assets/css/dmca.css?v=3" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(webPageSchema({ path: '/terms', name: 'Terms of Service' })) }} />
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
                <span aria-current="page">Terms of Service</span>
              </nav>
              <h1>Terms of Service</h1>
              <p className="inner-hero-sub">
                Operated by Foundry One LLC under United States law. Covers personal archival use, non-refundable Lifetime Pro access, and 7-day refunds on Standard Monthly.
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
                  By installing or using Video Saver for Skool, you agree to these terms. Please read them carefully.
                </p>

                <h2 className="blog-h2">Operator &amp; Governing Law</h2>
                <p className="blog-paragraph">
                  Video Saver for Skool is operated by Foundry One LLC. These Terms are governed by the laws of the United States. For legal notices or questions, contact{' '}
                  <a className="blog-link" href="mailto:hello@skoolvideosaver.com">hello@skoolvideosaver.com</a>.
                </p>

                <h2 className="blog-h2">Personal Archival Use</h2>
                <p className="blog-paragraph">
                  Video Saver for Skool is intended for personal archival use only. You are responsible for ensuring that you have the right to download the content you are saving. Do not use this tool to infringe on the copyrights of course creators or Skool communities.
                </p>

                <h2 className="blog-h2">No Redistribution</h2>
                <p className="blog-paragraph">
                  You agree not to redistribute, sell, or publicly share content downloaded using Video Saver for Skool without the express permission of the original content owner.
                </p>

                <h2 className="blog-h2">Lifetime Access</h2>
                <p className="blog-paragraph">
                  Our Lifetime Pro plan is a one-time payment that grants you access to all current Pro features for the duration of the product&apos;s existence. Lifetime Pro one-time purchases are final and non-refundable, so please test the extension with your 5 free downloads first before upgrading. We aim to support Skool indefinitely, but cannot guarantee support if Skool makes fundamental technical changes that prevent video detection.
                </p>

                <h2 className="blog-h2">7-Day Refund Policy</h2>
                <p className="blog-paragraph">
                  7-day no-questions-asked refunds apply to the Standard Monthly plan only; Lifetime Pro one-time purchases are non-refundable (all Lifetime Pro sales are final). If you are not happy with your Standard Monthly purchase for any reason, email us at{' '}
                  <a className="blog-link" href="mailto:hello@skoolvideosaver.com">hello@skoolvideosaver.com</a>{' '}
                  within 7 days of your purchase and we will refund you. Refunds are issued to your original payment method and may take 5-7 business days to appear. Your account returns to the free plan once the refund is processed.
                </p>

                <h2 className="blog-h2">Disclaimer of Warranty</h2>
                <p className="blog-paragraph">
                  The software is provided &quot;as is&quot;, without warranty of any kind. We are not liable for any damages resulting from the use of this tool.
                </p>
              </div>
            </article>

            <aside className="inner-help-strip" aria-label="Support and resources">
              <div className="inner-help-copy">
                <strong>Questions about licensing or responsible use?</strong>
                <span>Reach out to our team, read our legal guide, or review our pricing plans.</span>
              </div>
              <div className="inner-help-actions">
                <a className="button button--primary button--small" href="/contact">Contact Support</a>
                <a className="button button--secondary button--small" href="/blog">Browse Guides</a>
                <a className="button button--secondary button--small" href="/#pricing">See Pricing</a>
              </div>
            </aside>
          </div>
        </main>

        <SiteFooter />
      </div>
    </>
  );
}
