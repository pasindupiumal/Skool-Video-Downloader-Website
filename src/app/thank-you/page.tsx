import React from 'react';
import { SITE_NAME } from "@/lib/site";
import HeaderAuthActions from "@/components/HeaderAuthActions";
import SiteFooter from "@/components/SiteFooter";

export const metadata = {
  title: 'Thank You | Video Saver for Skool',
  description: 'Thank you for your purchase.',
  alternates: { canonical: '/thank-you' },
  robots: { index: false, follow: false },
};

export default function Page() {
  const mainHtml = `<main class=site-main><div class=blog-layout style="text-align:center; padding: 100px 20px;"><article class=blog-article><div class=blog-article-content><div style="font-size: 64px; margin-bottom: 24px;">✉️</div><h1 class=blog-article-title style="margin-bottom: 16px;">Message Received!</h1><p class=blog-paragraph>Thank you for reaching out to Video Saver for Skool. We've received your message and our team will get back to you at the email provided within <strong>24 business hours</strong>.<div style="margin-top: 40px;"><a href=/ class="button button--primary">Back to Homepage</a></div></div></article></div></main>`;

  return (
    <>
      <link rel="stylesheet" href="/assets/css/main.css" />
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
        <div dangerouslySetInnerHTML={{ __html: mainHtml }} />
      </div>
      <SiteFooter />
    </>
  );
}
