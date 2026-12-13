import React from 'react';
import { REFUND_DAYS, SITE_NAME, SITE_URL } from "@/lib/site";
import { jsonLd, webPageSchema } from "@/lib/seo";
import HeaderAuthActions from "@/components/HeaderAuthActions";
import SiteFooter from "@/components/SiteFooter";

const REFUND_TITLE = `Refund Policy - ${REFUND_DAYS}-Day Monthly Refunds | ${SITE_NAME}`;
const REFUND_DESCRIPTION = `Video Saver for Skool offers ${REFUND_DAYS}-day no-questions-asked refunds on Standard Monthly; Lifetime Pro one-time purchases are final and non-refundable.`;

export const metadata = {
  title: REFUND_TITLE,
  description: REFUND_DESCRIPTION,
  alternates: { canonical: '/refund-policy' },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: SITE_NAME,
    url: `${SITE_URL}/refund-policy`,
    title: REFUND_TITLE,
    description: REFUND_DESCRIPTION,
    images: [{ url: `${SITE_URL}/opengraph-image.jpg`, width: 1200, height: 630, alt: SITE_NAME }],
  },
  twitter: {
    card: 'summary_large_image',
    title: REFUND_TITLE,
    description: REFUND_DESCRIPTION,
    images: [`${SITE_URL}/opengraph-image.jpg`],
  },
};

export default function Page() {
  return (
    <>
      <link rel="stylesheet" href="/assets/css/refund-policy.css?v=3" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(webPageSchema({ path: '/refund-policy', name: 'Refund Policy' })) }} />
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
                <span aria-current="page">Refund Policy</span>
              </nav>
              <h1>Refund Policy</h1>
              <p className="inner-hero-sub">
                {REFUND_DAYS}-day no-questions-asked refunds on Standard Monthly; Lifetime Pro one-time purchases are non-refundable.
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
                  We want you to know exactly how refunds work before upgrading to Video Saver for Skool. Our <strong className="blog-strong">Standard Monthly</strong> plan includes a {REFUND_DAYS}-day no-questions-asked refund policy, while our one-time <strong className="blog-strong">Lifetime Pro</strong> plan is non-refundable.
                </p>

                <h2 className="blog-h2">{REFUND_DAYS}-Day Refund Policy (Standard Monthly)</h2>
                <p className="blog-paragraph">
                  <strong className="blog-strong">Standard Monthly Plan.</strong> If you subscribe to Standard Monthly and are not happy with your purchase for any reason, you can request a full refund within {REFUND_DAYS} days of your purchase—no questions asked.
                </p>

                <h2 className="blog-h2">No Refunds on the Lifetime Pro Plan</h2>
                <p className="blog-paragraph">
                  <strong className="blog-strong">Lifetime Pro (One-Time Payment).</strong> All Lifetime Pro one-time purchases are final and non-refundable. Because the extension includes 5 free downloads with no credit card required upfront, please test Video Saver for Skool on your own Skool lessons first to confirm everything works as expected before upgrading to Lifetime Pro.
                </p>

                <h2 className="blog-h2">How to Request a Refund</h2>
                <p className="blog-paragraph">
                  <strong className="blog-strong">Eligible Standard Monthly Purchases.</strong> Email us at{' '}
                  <a href="mailto:hello@skoolvideosaver.com" className="blog-link">hello@skoolvideosaver.com</a>{' '}
                  within {REFUND_DAYS} days of your Standard Monthly purchase with &quot;Refund Request&quot; in the subject line and include your account email address. You don&apos;t need to give a reason.
                </p>

                <h2 className="blog-h2">After Your Refund</h2>
                <p className="blog-paragraph">
                  <strong className="blog-strong">Settlement Timing.</strong> Approved refunds are issued to your original payment method and may take 5-7 business days to appear in your account. Your account access will be downgraded to the free plan once the refund is processed.
                </p>

                <h2 className="blog-h2">Questions?</h2>
                <p className="blog-paragraph">
                  <strong className="blog-strong">Need Help?</strong> If you have questions about our refund policy or want to verify compatibility before buying Lifetime Pro, please contact us at{' '}
                  <a href="mailto:hello@skoolvideosaver.com" className="blog-link">hello@skoolvideosaver.com</a>. We&apos;re here to help!
                </p>
              </div>
            </article>

            <aside className="inner-help-strip" aria-label="Support and resources">
              <div className="inner-help-copy">
                <strong>Need to submit a Standard Monthly refund request?</strong>
                <span>Send your account email to hello@skoolvideosaver.com within {REFUND_DAYS} days of your Monthly purchase.</span>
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
