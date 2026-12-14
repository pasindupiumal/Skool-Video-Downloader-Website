import React from 'react';
import { SITE_NAME, SITE_URL } from "@/lib/site";
import { jsonLd, webPageSchema } from "@/lib/seo";
import HeaderAuthActions from "@/components/HeaderAuthActions";
import SiteFooter from "@/components/SiteFooter";

const DMCA_TITLE = 'DMCA Policy | Video Saver for Skool';
const DMCA_DESCRIPTION = 'DMCA & copyright policy for Video Saver for Skool: local browser extension for personal offline use, copyright compliance, and DMCA notice contact.';

export const metadata = {
  title: DMCA_TITLE,
  description: DMCA_DESCRIPTION,
  alternates: { canonical: '/dmca' },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: SITE_NAME,
    url: `${SITE_URL}/dmca`,
    title: DMCA_TITLE,
    description: DMCA_DESCRIPTION,
    images: [{ url: `${SITE_URL}/opengraph-image.jpg`, width: 1200, height: 630, alt: SITE_NAME }],
  },
  twitter: {
    card: 'summary_large_image',
    title: DMCA_TITLE,
    description: DMCA_DESCRIPTION,
    images: [`${SITE_URL}/opengraph-image.jpg`],
  },
};

export default function Page() {
  return (
    <>
      <link rel="stylesheet" href="/assets/css/dmca.css?v=3" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(webPageSchema({ path: '/dmca', name: 'DMCA Policy' })) }} />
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
                <span aria-current="page">DMCA Policy</span>
              </nav>
              <h1>DMCA &amp; Removal Requests</h1>
              <p className="inner-hero-sub">
                Copyright compliance, creator inquiries, and how rights holders can submit a removal notice directly.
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
                  Video Saver for Skool hosts brand logos sourced from open-source icon libraries to make it easier for learners, learners, and documentation writers to embed brand marks correctly. We respect copyright and trademark rights and act on valid removal requests promptly.
                </p>
                <p className="blog-paragraph">
                  If you are a brand owner or an authorized representative and want a logo removed, you don&rsquo;t need to involve Google or file a DMCA notice with a third-party search engine — email us directly and we&rsquo;ll process the request faster than the search engine route.
                </p>

                <h2 className="blog-h2">Course creators and video owners</h2>
                <p className="blog-paragraph">
                  Video Saver for Skool is a browser extension. It does not host, store or republish Skool course videos: it saves videos that a user&apos;s own logged-in browser can already play, and the files stay on that user&apos;s device. Because we do not host that material, we cannot remove it from a user&apos;s computer. If you are a course creator or rights holder with a concern about how the extension is used with your content, email us at the address below with the subject line{' '}
                  <strong className="blog-strong">Creator concern</strong>, the community or course involved, and what you would like us to look at. We read every message and will reply. Our{' '}
                  <a className="blog-link" href="/terms">Terms of Service</a> require users to download only content they have the right to save, for personal use, and prohibit redistributing or selling it.
                </p>

                <h2 className="blog-h2">Where to send the request</h2>
                <p className="blog-paragraph">
                  Email <a className="blog-link" href="mailto:hello@skoolvideosaver.com">hello@skoolvideosaver.com</a> with the details below. We monitor this address during business days and aim to respond within{' '}
                  <strong className="blog-strong">3 business days</strong>.
                </p>

                <h2 className="blog-h2">What to include in your request</h2>
                <p className="blog-paragraph">
                  To act on a request quickly, please include all of the following. This mirrors the requirements of{' '}
                  <a className="blog-link" href="https://www.copyright.gov/title17/92chap5#512" target="_blank" rel="noreferrer noopener">17 U.S.C. § 512(c)(3)</a>:
                </p>
                <ul className="blog-list">
                  <li>
                    <strong className="blog-strong">Identification of the work</strong> — the name of the brand, product, or asset whose copyright or trademark you are asserting (e.g. &ldquo;AllTrails&rdquo;, &ldquo;Spotify&rdquo;).
                  </li>
                  <li>
                    <strong className="blog-strong">Affected URLs</strong> — every URL on skoolvideosaver.com you want removed (e.g. <code>/#brands/alltrails</code>). You can list more than one.
                  </li>
                  <li>
                    <strong className="blog-strong">Authority statement</strong> — confirmation that you are the rights holder, an officer of the rights-holding company, or an authorized agent.
                  </li>
                  <li>
                    <strong className="blog-strong">Contact info</strong> — your full legal name, organisation name, postal address, phone, and a reply-to email.
                  </li>
                  <li>
                    <strong className="blog-strong">Good-faith statement</strong> — &ldquo;I have a good-faith belief that the use of the material in the manner complained of is not authorised by the copyright owner, its agent, or the law.&rdquo;
                  </li>
                  <li>
                    <strong className="blog-strong">Accuracy statement</strong> — &ldquo;The information in this notification is accurate, and under penalty of perjury, I am authorised to act on behalf of the rights holder.&rdquo;
                  </li>
                  <li>
                    <strong className="blog-strong">Signature</strong> — a physical or electronic signature.
                  </li>
                </ul>

                <h2 className="blog-h2">What happens next</h2>
                <p className="blog-paragraph">Once we receive a complete request, we:</p>
                <ul className="blog-list">
                  <li>
                    Remove the affected page(s) and the associated logo files from our CDN within{' '}
                    <strong className="blog-strong">3 business days</strong>. The URL will return a 404 immediately after the next deploy.
                  </li>
                  <li>
                    Add the brand to an internal block list so the page won&rsquo;t reappear if our underlying icon source updates.
                  </li>
                  <li>
                    Reply to confirm the action and reference your request.
                  </li>
                  <li>
                    Where applicable, log the takedown publicly on{' '}
                    <a className="blog-link" href="https://lumendatabase.org/" target="_blank" rel="noreferrer noopener">Lumen</a> for transparency.
                  </li>
                </ul>

                <h2 className="blog-h2">Counter-notices</h2>
                <p className="blog-paragraph">
                  If you believe content was removed in error and you have a good-faith basis to contest the takedown, you can email{' '}
                  <a className="blog-link" href="mailto:hello@skoolvideosaver.com">hello@skoolvideosaver.com</a> with a counter-notice that includes your contact information, identification of the removed content, a statement made under penalty of perjury that you have a good-faith belief the content was removed by mistake or misidentification, and consent to jurisdiction of the US federal district court covering your address (or the Northern District of California if outside the US).
                </p>

                <h2 className="blog-h2">Repeat infringers</h2>
                <p className="blog-paragraph">
                  We retain a record of takedown notices and may permanently block content sources that result in repeated infringement claims.
                </p>

                <h2 className="blog-h2">Other contact</h2>
                <p className="blog-paragraph">
                  For general support, partnerships, or press enquiries you can also use the form at{' '}
                  <a className="blog-link" href="/contact">/contact</a>. When emailing about a takedown, please put{' '}
                  <strong className="blog-strong">DMCA</strong> in the subject line so we can route it correctly.
                </p>
              </div>
            </article>

            <aside className="inner-help-strip" aria-label="Support and resources">
              <div className="inner-help-copy">
                <strong>Need to reach us about a copyright or creator inquiry?</strong>
                <span>Email hello@skoolvideosaver.com or send a message through our support form.</span>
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
