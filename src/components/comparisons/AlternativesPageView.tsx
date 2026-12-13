import React from 'react';
import ComparisonLayout from './ComparisonLayout';
import InteractiveMatrix from './InteractiveMatrix';
import {
  ALTERNATIVES_FAQS,
  ALTERNATIVES_META,
  ALTERNATIVES_RELATED,
  ALTERNATIVES_SOURCES,
  BEST_PICKS,
  CHOOSE_ALTERNATIVE,
  CHOOSE_VIDEO_SAVER,
  MARKET_TOOLS,
  NICHE_MENTIONS,
  SERP_SUMMARY_LISTINGS,
} from './data/alternatives';

function renderRatingStars(rating: string) {
  const starIdx = rating.indexOf('★');
  if (starIdx === -1) return rating;
  return (
    <>
      {rating.slice(0, starIdx)}
      <span className="cmp-star" aria-hidden="true">
        ★
      </span>
      {rating.slice(starIdx + 1)}
    </>
  );
}

export default function AlternativesPageView() {
  const heroBelow = (
    <div>
      <h2 className="cmp-sr-only">Best Skool Video Downloader Picks by Need</h2>
      <div className="cmp-picks-grid">
        {BEST_PICKS.map((pick) => (
          <article
            key={pick.scenario}
            className={`cmp-pick-card${pick.isOurs ? ' cmp-pick-card--ours' : ''}`}
          >
            <div className="cmp-pick-top">
              <span className="cmp-pick-scenario">{pick.scenario}</span>
              <span className="cmp-pick-price">{pick.priceTag}</span>
            </div>
            <h3>{pick.toolName}</h3>
            <p className="cmp-pick-summary">{pick.summary}</p>
            <ul className="cmp-pick-bullets">
              {pick.bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
            <a
              href={pick.ctaHref}
              target={pick.external ? '_blank' : undefined}
              rel={pick.external ? 'noopener noreferrer' : undefined}
              className={`cmp-btn cmp-btn--full ${
                pick.isOurs ? 'cmp-btn--primary' : 'cmp-btn--secondary'
              }`}
            >
              {pick.ctaLabel}
            </a>
          </article>
        ))}
      </div>
    </div>
  );

  return (
    <ComparisonLayout
      breadcrumbLabel={ALTERNATIVES_META.breadcrumbLabel}
      categoryLabel="Comparisons"
      badgeLabel={ALTERNATIVES_META.badgeLabel}
      title={ALTERNATIVES_META.title}
      subtitle={ALTERNATIVES_META.subtitle}
      updatedLabel={ALTERNATIVES_META.updatedLabel}
      updatedIso={ALTERNATIVES_META.updatedIso}
      publishedLabel={ALTERNATIVES_META.publishedLabel}
      publishedIso={ALTERNATIVES_META.publishedIso}
      disclosure={ALTERNATIVES_META.disclosure}
      heroBelow={heroBelow}
      showDemoVideo
      demoHeading="Watch Video Saver for Skool download a lesson in seconds"
      demoSubtext="Works directly inside Chrome, Edge, Brave, and Opera across Skool native (Mux/HLS), YouTube, Loom, Vimeo, and Wistia — zero server uploads."
      faqs={ALTERNATIVES_FAQS}
      primarySources={ALTERNATIVES_SOURCES}
      sourcesCheckedLabel="13 December 2026"
      relatedLinks={ALTERNATIVES_RELATED}
      relatedTitle="Go Deeper on Top Contenders"
      ctaHeadline="Try Video Saver for Skool on your real lessons"
    >
      {/* 1. Interactive Filterable Full-Width 1120px Matrix */}
      <InteractiveMatrix
        tools={MARKET_TOOLS}
        title="Side-by-Side Comparison Matrix (All 10 Verified Options)"
        subtitle="Filter by Chrome Web Store trust, YouTube embed support, lifetime plans, real refund policies, or $0 free/CLI tools. All 10 options were checked live on 13 December 2026."
        checkedLabel="Checked 13 Dec 2026"
      />

      {/* 2. SERP 4-Listing Ecosystem Visual Callout */}
      <section className="cmp-section" id="serp-ecosystem">
        <div className="cmp-section-head">
          <div>
            <h2>SERP Ecosystem: 4 Separate CWS Listings, One $37/mo Funnel</h2>
            <p className="cmp-section-sub">
              What looks like four unrelated Chrome Web Store extensions actually routes into the same serp.store subscription, email OTP login, and proprietary GitHub ZIP releases.
            </p>
          </div>
          <a
            href="/blog/skoolvideosaver-vs-serp-skool-video-download"
            className="cmp-btn cmp-btn--secondary"
          >
            Read full SERP ecosystem audit →
          </a>
        </div>

        <div className="cmp-serp-callout">
          <div className="cmp-serp-network">
            {SERP_SUMMARY_LISTINGS.map((item) => {
              const total = item.ratingCount;
              const pct5 = total ? Math.round((item.distribution.five / total) * 100) : 0;
              const mid =
                (item.distribution.four || 0) +
                (item.distribution.three || 0) +
                (item.distribution.two || 0);
              const pctMid = total ? Math.round((mid / total) * 100) : 0;
              const pct1 = total ? Math.max(0, 100 - pct5 - pctMid) : 0;

              return (
                <article key={item.cwsId} className="cmp-serp-card">
                  <div className="cmp-serp-card-top">
                    <div>
                      <h3>{item.name}</h3>
                      <span className="cmp-serp-id">{item.cwsId}</span>
                    </div>
                    <span className="cmp-serp-rating-pill">
                      {renderRatingStars(item.rating)} ({item.ratingCount})
                    </span>
                  </div>

                  {total > 0 && (
                    <div className="cmp-rating-split">
                      <div className="cmp-rating-split-labels">
                        <span>{item.distribution.five}× 5★</span>
                        {mid > 0 && <span>{mid}× 2★–4★</span>}
                        <span>{item.distribution.one}× 1★</span>
                      </div>
                      <div className="cmp-rating-bar" aria-hidden="true">
                        {pct5 > 0 && (
                          <span
                            className="cmp-rating-seg--5"
                            style={{ width: `${pct5}%` }}
                          />
                        )}
                        {pctMid > 0 && (
                          <span
                            className="cmp-rating-seg--mid"
                            style={{ width: `${pctMid}%` }}
                          />
                        )}
                        {pct1 > 0 && (
                          <span
                            className="cmp-rating-seg--1"
                            style={{ width: `${pct1}%` }}
                          />
                        )}
                      </div>
                    </div>
                  )}

                  <div className="cmp-redirect-flow">
                    <span>{item.routingNote}</span>
                  </div>

                  <div className="cmp-serp-kv">
                    <div>
                      <strong>Store stats:</strong> {item.users} · {item.version} ({item.updated})
                    </div>
                    <div>
                      <strong>Free &amp; price on CWS:</strong> {item.freeTier} ·{' '}
                      {item.priceDisclosure}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="cmp-funnel-strip">
            <div className="cmp-funnel-badges">
              <span className="cmp-meta-pill cmp-meta-pill--price">
                $37/mo (no lifetime plan)
              </span>
              <span className="cmp-status cmp-status--warn">All sales final</span>
              <span className="cmp-meta-pill">YouTube omitted on CWS</span>
              <span className="cmp-meta-pill">Proprietary GitHub ZIP</span>
            </div>
            <div className="cmp-hero-actions">
              <a
                href="/blog/skoolvideosaver-vs-serp-skool-video-download"
                className="cmp-text-link"
              >
                Full 4-listing SERP audit →
              </a>
              <a
                href="/blog/video-saver-for-skool-vs-downloader-for-skool"
                className="cmp-text-link"
              >
                Head-to-head vs Downloader for Skool →
              </a>
            </div>
          </div>

          <div className="cmp-disambig-box">
            <strong>Domain disambiguation (not SERP):</strong> skool-downloader.com
            (aaronhma/skool-downloader) and www.skoolvideodownloader.com (Jad Taha,
            $9/mo) are independent third-party projects unrelated to serp.co or
            serp.store.
          </div>
        </div>
      </section>

      {/* 3. Visual Detailed Tool Breakdown Cards */}
      <section className="cmp-section" id="detailed-breakdown">
        <div className="cmp-section-head">
          <div>
            <h2>Detailed Breakdown of Every Verified Option</h2>
            <p className="cmp-section-sub">
              Honest strengths, trade-offs, and direct head-to-head comparisons for every tool we audited across the Chrome Web Store, vendor sites, and GitHub.
            </p>
          </div>
        </div>

        <div className="cmp-tool-grid">
          {MARKET_TOOLS.map((tool) => (
            <article
              key={tool.id}
              className={`cmp-tool-card${tool.isOurs ? ' cmp-tool-card--ours' : ''}`}
            >
              <div className="cmp-tool-card-head">
                <div>
                  <div className="cmp-tool-cell-top">
                    <h3>{tool.name}</h3>
                    {tool.isOurs && <span className="cmp-ours-pill">Ours</span>}
                    {!tool.isOurs && tool.badge && (
                      <span className="cmp-tag-pill">{tool.badge}</span>
                    )}
                  </div>
                  <div className="cmp-tool-card-meta">
                    <span className="cmp-meta-pill">
                      {renderRatingStars(tool.rating)} · {tool.ratingCount}
                    </span>
                    <span className="cmp-meta-pill cmp-meta-pill--price">
                      {tool.paidPrice}
                    </span>
                  </div>
                </div>
              </div>

              <p className="cmp-tool-summary">{tool.summary}</p>

              <div className="cmp-pros-cons">
                <div>
                  <div className="cmp-pc-col-title cmp-pc-col-title--pros">
                    Strengths
                  </div>
                  <ul className="cmp-pc-list cmp-pc-list--pros">
                    {tool.pros.map((pro) => (
                      <li key={pro}>{pro}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <div className="cmp-pc-col-title cmp-pc-col-title--cons">
                    Trade-offs
                  </div>
                  <ul className="cmp-pc-list cmp-pc-list--cons">
                    {tool.tradeoffs.map((con) => (
                      <li key={con}>{con}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="cmp-tool-card-foot">
                {tool.vsSlug ? (
                  <a href={`/blog/${tool.vsSlug}`} className="cmp-text-link">
                    {tool.vsLabel || `Read Video Saver vs ${tool.name} →`}
                  </a>
                ) : tool.isOurs ? (
                  <a href="/#pricing" className="cmp-text-link">
                    View Lifetime Pro pricing →
                  </a>
                ) : (
                  <span className="cmp-cell-sub">{tool.type}</span>
                )}

                {tool.cwsUrl && (
                  <a
                    href={tool.cwsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cmp-cws-link"
                  >
                    Official listing ↗
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>

        {/* Niche / Smaller Mentions Strip */}
        <div className="cmp-callout-banner">
          <div>
            <strong>Two additional niche tools checked on 13 December 2026</strong>
            <p>
              {NICHE_MENTIONS.map((m, idx) => (
                <React.Fragment key={m.name}>
                  {idx > 0 && ' · '}
                  <strong>{m.name}:</strong> {m.detail}
                </React.Fragment>
              ))}
            </p>
          </div>
        </div>
      </section>

      {/* 4. Clean "How to Choose" Decision Strip */}
      <section className="cmp-section" id="how-to-choose">
        <div className="cmp-section-head">
          <div>
            <h2>Which Skool Video Downloader Should You Choose?</h2>
            <p className="cmp-section-sub">
              Match the tool to your actual course players, refund expectations, and technical comfort—and always check our{' '}
              <a href="/blog/how-to-download-skool-videos" className="cmp-text-link">
                step-by-step guide
              </a>{' '}
              and{' '}
              <a href="/blog/is-it-legal-to-download-skool-videos" className="cmp-text-link">
                responsible-use rules
              </a>{' '}
              before archiving lessons.
            </p>
          </div>
        </div>

        <div className="cmp-decision-grid">
          <div className="cmp-decision-card cmp-decision-card--ours">
            <h3>Choose Video Saver for Skool if…</h3>
            <ul className="cmp-decision-list">
              {CHOOSE_VIDEO_SAVER.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div className="cmp-decision-card">
            <h3>Choose a specialist alternative if…</h3>
            <ul className="cmp-decision-list">
              {CHOOSE_ALTERNATIVE.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </ComparisonLayout>
  );
}
