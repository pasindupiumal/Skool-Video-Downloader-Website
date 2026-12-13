import React from 'react';
import { SITE_NAME, SITE_URL } from "@/lib/site";
import { jsonLd, webPageSchema } from "@/lib/seo";
import HeaderAuthActions from "@/components/HeaderAuthActions";
import SiteFooter from "@/components/SiteFooter";

const PRIVACY_TITLE = 'Privacy Policy | Video Saver for Skool';
const PRIVACY_DESCRIPTION = 'Read the Video Saver for Skool Privacy Policy: local in-browser video processing with zero uploads and only minimal device, quota, and license data.';

export const metadata = {
  title: PRIVACY_TITLE,
  description: PRIVACY_DESCRIPTION,
  alternates: { canonical: '/privacy' },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: SITE_NAME,
    url: `${SITE_URL}/privacy`,
    title: PRIVACY_TITLE,
    description: PRIVACY_DESCRIPTION,
    images: [{ url: `${SITE_URL}/opengraph-image.jpg`, width: 1200, height: 630, alt: SITE_NAME }],
  },
  twitter: {
    card: 'summary_large_image',
    title: PRIVACY_TITLE,
    description: PRIVACY_DESCRIPTION,
    images: [`${SITE_URL}/opengraph-image.jpg`],
  },
};

export default function Page() {
  return (
    <>
      <link rel="stylesheet" href="/assets/css/dmca.css?v=3" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(webPageSchema({ path: '/privacy', name: 'Privacy Policy' })) }} />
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
                <span aria-current="page">Privacy Policy</span>
              </nav>
              <h1>Privacy Policy</h1>
              <p className="inner-hero-sub">
                All video detection and MP4 conversion happens locally in your browser. Here is exactly what minimal account and license data we store.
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
                  At Video Saver for Skool, we take your privacy seriously. This policy explains how we handle your data when you use our Chrome extension.
                </p>

                <h2 className="blog-h2">No Data Tracking</h2>
                <p className="blog-paragraph">
                  We do not track your browsing history, your Skool login credentials, or the content of the videos you download. All video detection and processing happens locally on your own computer.
                </p>

                <h2 className="blog-h2">What the Extension Sends to Our Server</h2>
                <p className="blog-paragraph">
                  To enforce the free-download limit and verify paid licenses, the extension sends a small amount of data to skoolvideosaver.com before and after each download: a random device ID generated when you install the extension (also stored as a cookie on skoolvideosaver.com so it survives reinstalling), your license key if you entered one, and your skoolvideosaver.com login session if you are logged in. We store a download counter for that device ID and, for licenses, which device the key is activated on. The extension never sends us the videos you download, their URLs, or any data about the Skool pages you visit.
                </p>

                <h2 className="blog-h2">Personal Information</h2>
                <p className="blog-paragraph">
                  When you create an account we store your name, email address, optional mobile number, and a securely hashed password. When you buy a plan we store your plan, subscription status, and license key. When you contact support we store your message. We use this information only to provide the service and support you; we do not sell it or share it for advertising. You can ask us to delete your account and data at any time by emailing hello@skoolvideosaver.com.
                </p>

                <h2 className="blog-h2">Third-Party Services</h2>
                <p className="blog-paragraph">
                  We use Dodo Payments and Stripe for payment processing. Your credit card information is sent directly to the payment processor and never touches our servers. Our database is hosted on MongoDB Atlas. Messages sent through our contact form are delivered to us by email using Web3Forms.
                </p>

                <h2 className="blog-h2">7-Day Refund Policy</h2>
                <p className="blog-paragraph">
                  We offer a 7-day no-questions-asked refund policy on Standard Monthly purchases; Lifetime Pro one-time purchases are non-refundable. If you are not happy with your Standard Monthly purchase for any reason, email us at{' '}
                  <a className="blog-link" href="mailto:hello@skoolvideosaver.com">hello@skoolvideosaver.com</a>{' '}
                  within 7 days of your purchase and we will refund you. We use your account email only to find your purchase and process the refund.
                </p>

                <h2 className="blog-h2">Contact Us</h2>
                <p className="blog-paragraph">
                  If you have any questions about this Privacy Policy, please contact us at{' '}
                  <a className="blog-link" href="mailto:hello@skoolvideosaver.com">hello@skoolvideosaver.com</a>.
                </p>
              </div>
            </article>

            <aside className="inner-help-strip" aria-label="Support and resources">
              <div className="inner-help-copy">
                <strong>Questions about privacy or data deletion?</strong>
                <span>Email hello@skoolvideosaver.com anytime or explore our guides and transparent pricing.</span>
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
