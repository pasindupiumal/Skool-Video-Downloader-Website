import React from 'react';
import { SITE_NAME } from "@/lib/site";
import HeaderAuthActions from "@/components/HeaderAuthActions";
import SiteFooter from "@/components/SiteFooter";

export const metadata = {
  title: `Page Not Found | ${SITE_NAME}`,
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <>
      <link rel="stylesheet" href="/assets/css/dmca.css?v=3" />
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
                <span aria-current="page">Page Not Found</span>
              </nav>
              <h1>Page not found</h1>
              <p className="inner-hero-sub">
                We couldn&apos;t find the page you requested. Jump back to the homepage, browse our Skool download guides, or compare downloader tools below.
              </p>
            </div>
          </section>

          <div className="inner-404-wrap">
            <article className="inner-404-card">
              <span className="inner-404-badge">Error 404</span>
              <p>
                Sorry, the page you are looking for does not exist or may have moved. Use one of the links below to get back on track.
              </p>
              <div className="inner-404-actions">
                <a href="/" className="button button--primary">Back to Home</a>
                <a href="/blog" className="button button--secondary">Browse Guides</a>
                <a href="/blog/skool-video-downloader-alternatives" className="button button--secondary">Compare Tools</a>
              </div>
            </article>
          </div>
        </main>

        <SiteFooter />
      </div>
    </>
  );
}
