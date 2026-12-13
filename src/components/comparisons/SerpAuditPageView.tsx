import React from 'react';
import ComparisonLayout from './ComparisonLayout';
import CostCalculator from './CostCalculator';
import type { CellStatus, VerdictCard } from './types';
import {
  SERP_AUDIT_META,
  SERP_CHOOSE_OURS,
  SERP_CHOOSE_THEIRS,
  SERP_COST_DATA,
  SERP_FAQS,
  SERP_FEATURE_ROWS,
  SERP_GITHUB_AUDIT,
  SERP_LISTINGS,
  SERP_OUR_CARD,
  SERP_RELATED,
  SERP_REVIEW_QUOTES,
  SERP_ROUTING_FACTS,
  SERP_SOURCES,
  SERP_THEIR_CARD,
} from './data/serp-ecosystem';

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

function renderCellWithStatus(text: string, status?: CellStatus) {
  if (!status || status === 'neutral') {
    return <span>{text}</span>;
  }
  if (status === 'yes') {
    return <span className="cmp-status cmp-status--yes">✓ {text}</span>;
  }
  if (status === 'no') {
    return <span className="cmp-status cmp-status--no">✕ {text}</span>;
  }
  return <span className="cmp-status cmp-status--warn">{text}</span>;
}

function renderVerdictCard(card: VerdictCard) {
  return (
    <article
      className={`cmp-verdict-card${card.isOurs ? ' cmp-verdict-card--ours' : ''}`}
    >
      <div className="cmp-verdict-head">
        <div>
          {card.eyebrow && (
            <span className="cmp-verdict-eyebrow">{card.eyebrow}</span>
          )}
          <h3 className="cmp-verdict-title">{card.name}</h3>
          <p className="cmp-verdict-tagline">{card.tagline}</p>
        </div>
        {card.badge && <span className="cmp-verdict-badge">{card.badge}</span>}
      </div>

      <div className="cmp-verdict-price-row">
        <span className="cmp-verdict-price">{card.priceHighlight}</span>
        {card.priceSubtext && (
          <span className="cmp-verdict-price-sub">{card.priceSubtext}</span>
        )}
      </div>

      <dl className="cmp-verdict-specs">
        <div className="cmp-verdict-spec">
          <dt>Free Tier</dt>
          <dd>{card.freeTier}</dd>
        </div>
        <div className="cmp-verdict-spec">
          <dt>Refunds</dt>
          <dd>{card.refundPolicy}</dd>
        </div>
        <div className="cmp-verdict-spec">
          <dt>YouTube</dt>
          <dd>{card.youtubeSupport}</dd>
        </div>
      </dl>

      <ul className="cmp-verdict-list">
        {card.bullets.map((b) => (
          <li key={b}>{b}</li>
        ))}
      </ul>

      <div className="cmp-verdict-actions">
        {card.ctaLabel && card.ctaHref && (
          <a
            href={card.ctaHref}
            target={card.externalCta ? '_blank' : undefined}
            rel={card.externalCta ? 'noopener noreferrer' : undefined}
            className={`cmp-btn cmp-btn--full ${
              card.isOurs ? 'cmp-btn--primary' : 'cmp-btn--secondary'
            }`}
          >
            {card.ctaLabel}
          </a>
        )}
        {card.secondaryCtaLabel && card.secondaryCtaHref && (
          <a href={card.secondaryCtaHref} className="cmp-verdict-sublink">
            {card.secondaryCtaLabel}
          </a>
        )}
      </div>
    </article>
  );
}

export default function SerpAuditPageView() {
  const heroBelow = (
    <div>
      <h2 className="cmp-sr-only">Executive Verdict: Video Saver for Skool vs SERP</h2>
      <div className="cmp-verdict-grid">
        {renderVerdictCard(SERP_OUR_CARD)}
        {renderVerdictCard(SERP_THEIR_CARD)}
      </div>
    </div>
  );

  return (
    <ComparisonLayout
      breadcrumbLabel={SERP_AUDIT_META.breadcrumbLabel}
      categoryLabel="Comparisons"
      badgeLabel={SERP_AUDIT_META.badgeLabel}
      title={SERP_AUDIT_META.title}
      subtitle={SERP_AUDIT_META.subtitle}
      updatedLabel={SERP_AUDIT_META.updatedLabel}
      updatedIso={SERP_AUDIT_META.updatedIso}
      publishedLabel={SERP_AUDIT_META.publishedLabel}
      publishedIso={SERP_AUDIT_META.publishedIso}
      disclosure={SERP_AUDIT_META.disclosure}
      heroBelow={heroBelow}
      hideHeroActions
      showDemoVideo
      demoHeading="See Video Saver for Skool save a Skool lesson (including YouTube)"
      demoSubtext="One Chrome Web Store extension, zero Developer Mode sideloading, 5 free downloads per month with no email OTP required."
      faqs={SERP_FAQS}
      primarySources={SERP_SOURCES}
      sourcesCheckedLabel="13 December 2026"
      relatedLinks={SERP_RELATED}
      relatedTitle="Related Comparisons & Guides"
      ctaHeadline="Skip the $37/month no-refund subscription"
    >
      {/* 1. 2x2 Visual 4-Listing SERP Network Grid */}
      <section className="cmp-section" id="serp-network">
        <div className="cmp-section-head">
          <div>
            <h2>The 4-Listing SERP Chrome Web Store &amp; Domain Network</h2>
            <p className="cmp-section-sub">
              Buyers often think they are comparing four unrelated extensions. Live verification on 13 December 2026 shows all four connect to serp.store billing, auth.serp.co OTP login, or identical release-bundle identifiers.
            </p>
          </div>
          <span className="cmp-checked-note">Live HTTP &amp; CWS Audit · 13 Dec 2026</span>
        </div>

        <div className="cmp-serp-network">
          {SERP_LISTINGS.map((item) => {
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

                {total > 0 ? (
                  <div className="cmp-rating-split">
                    <div className="cmp-rating-split-labels">
                      <span>{item.distribution.five}× 5★</span>
                      {mid > 0 ? (
                        <span>{mid}× 2★–4★</span>
                      ) : (
                        <span>0× 2★–4★</span>
                      )}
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
                ) : (
                  <div className="cmp-rating-split">
                    <div className="cmp-rating-split-labels">
                      <span>No public ratings yet</span>
                      <span>{item.users}</span>
                    </div>
                    <div className="cmp-rating-bar" aria-hidden="true" />
                  </div>
                )}

                <div className="cmp-redirect-flow">
                  <span className="cmp-redirect-arrow" aria-hidden="true">
                    →
                  </span>
                  <span>{item.routingNote}</span>
                </div>

                <div className="cmp-serp-kv">
                  <div>
                    <strong>Release:</strong> {item.users} · {item.version} ({item.updated})
                  </div>
                  <div>
                    <strong>Free tier:</strong> {item.freeTier}
                  </div>
                  <div>
                    <strong>CWS price disclosure:</strong> {item.priceDisclosure}
                  </div>
                  <div>
                    <strong>Developer contact:</strong> {item.developerContact} ·{' '}
                    <a
                      href={item.cwsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="cmp-cws-link"
                    >
                      CWS listing ↗
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="cmp-funnel-strip">
          <div className="cmp-funnel-badges">
            <span className="cmp-meta-pill">HTTP 307: skoolvideodownload.com → ?via=rako</span>
            <span className="cmp-meta-pill">HTTP 302: checkout → serp.store/buy/1-app-premium-plan</span>
            <span className="cmp-meta-pill">Shared backend: auth.serp.co &amp; help.serp.store</span>
          </div>
        </div>

        <div className="cmp-callout-banner">
          <div>
            <strong>Verified technical &amp; HTTP connections across the ecosystem</strong>
            <p>
              {SERP_ROUTING_FACTS.join(' ')}
            </p>
          </div>
        </div>

        <div className="cmp-disambig-box">
          <strong>Domain Disambiguation (Not Affiliated With SERP):</strong> Two similarly
          named third-party sites are independent and are not part of the serp.co /
          serp.store network: <strong>skool-downloader.com</strong> (operated by
          aaronhma/skool-downloader) and <strong>www.skoolvideodownloader.com</strong>{' '}
          (published by Jad Taha at $9/month). Do not confuse them with
          skoolvideodownload.com or skooldownloader.com.
        </div>
      </section>

      {/* 2. Full-Width 1120px Feature & Privacy Table */}
      <section className="cmp-section" id="feature-matrix">
        <div className="cmp-section-head">
          <div>
            <h2>Head-to-Head Feature &amp; Privacy Matrix</h2>
            <p className="cmp-section-sub">
              Comparing Video Saver for Skool against the broader SERP Skool Video Downloader ecosystem. For the shorter single-extension match against Downloader for Skool alone, see{' '}
              <a
                href="/blog/video-saver-for-skool-vs-downloader-for-skool"
                className="cmp-text-link"
              >
                Video Saver for Skool vs Downloader for Skool →
              </a>
            </p>
          </div>
          <span className="cmp-checked-note">Checked 13 Dec 2026</span>
        </div>

        <div className="cmp-table-shell">
          <div className="cmp-scroll-hint" aria-hidden="true">
            <span>Feature &amp; privacy comparison</span>
            <span>Swipe horizontally →</span>
          </div>
          <div className="cmp-table-scroll">
            <table className="cmp-table cmp-table--vs">
              <thead>
                <tr>
                  <th scope="col">Criteria</th>
                  <th scope="col" className="cmp-col-ours">
                    <span className="cmp-col-kicker">Ours</span>
                    Video Saver for Skool
                  </th>
                  <th scope="col">SERP Ecosystem (serp.co / serp.store)</th>
                </tr>
              </thead>
              <tbody>
                {SERP_FEATURE_ROWS.map((row) => (
                  <tr key={row.label}>
                    <td>{row.label}</td>
                    <td className="cmp-col-ours">
                      {renderCellWithStatus(row.ours, row.oursStatus)}
                    </td>
                    <td>{renderCellWithStatus(row.theirs, row.theirsStatus)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 3. Interactive Cost Calculator & Refund Terms */}
      <section className="cmp-section" id="pricing-math">
        <CostCalculator data={SERP_COST_DATA} />

        <div className="cmp-callout-banner">
          <div>
            <strong>Refund policy contrast (verified April 2026 policy text)</strong>
            <p>
              Video Saver for Skool backs <strong>Standard Monthly ($25/month)</strong> with a{' '}
              <strong>7-day no-questions-asked refund policy</strong> (hello@skoolvideosaver.com),
              while <strong>Lifetime Pro ($49 one-time) is non-refundable</strong> (test with the 5
              free downloads per month first). By contrast, both apps.serp.co/refund-policy and
              serp.store/legal/refund-policy state verbatim: &ldquo;All sales are final. We do not
              offer refunds on products or services once a purchase is completed, except where
              required by law&rdquo; (with Section 4 adding a refund/chargeback waiver once digital
              access details are emailed), even on $37/month subscriptions.
            </p>
          </div>
          <a href="/#pricing" className="cmp-btn cmp-btn--secondary">
            View $49 Lifetime Pro →
          </a>
        </div>
      </section>

      {/* 4. Consumer-Report Public CWS Review Evidence Cards */}
      <section className="cmp-section" id="review-record">
        <div className="cmp-section-head">
          <div>
            <h2>Public Chrome Web Store Review Record</h2>
            <p className="cmp-section-sub">
              Verbatim public reviews, star distributions, and developer replies checked directly on live Chrome Web Store review tabs on 13 December 2026.
            </p>
          </div>
          <span className="cmp-checked-note">Live CWS Reviews · 13 Dec 2026</span>
        </div>

        <div className="cmp-review-grid">
          {SERP_REVIEW_QUOTES.map((rev) => (
            <article key={`${rev.listing}-${rev.reviewer}`} className="cmp-review-card">
              <div className="cmp-review-head">
                <span className="cmp-review-listing">{rev.listing}</span>
                <span
                  className="cmp-review-stars"
                  aria-label={`${rev.rating} out of 5 stars`}
                >
                  {'★'.repeat(rev.rating)}
                  {'☆'.repeat(5 - rev.rating)}
                </span>
              </div>

              <div className="cmp-review-meta">
                <strong>{rev.reviewer}</strong>
                <span>·</span>
                <span>{rev.date}</span>
                {rev.version && (
                  <>
                    <span>·</span>
                    <span>{rev.version}</span>
                  </>
                )}
              </div>

              <blockquote className="cmp-review-quote">{rev.quote}</blockquote>

              {rev.devReply && (
                <div className="cmp-dev-reply">
                  <strong>Developer reply:</strong> {rev.devReply}
                </div>
              )}

              {rev.contextNote && (
                <div className="cmp-dev-reply">{rev.contextNote}</div>
              )}
            </article>
          ))}
        </div>
      </section>

      {/* 5. 3-Column GitHub Audit Cards */}
      <section className="cmp-section" id="github-audit">
        <div className="cmp-section-head">
          <div>
            <h2>GitHub Audit: serpapps/skool-downloader vs True Open Source</h2>
            <p className="cmp-section-sub">
              Hosting a repository on GitHub with 459 stars does not make software open source. Here is what a direct file-tree and license inspection on 13 December 2026 actually shows.
            </p>
          </div>
          <a
            href="/blog/yt-dlp-vs-extension-for-skool-videos"
            className="cmp-text-link"
          >
            Read $0 open-source CLI guide →
          </a>
        </div>

        <div className="cmp-audit-grid">
          {SERP_GITHUB_AUDIT.map((col) => (
            <article
              key={col.title}
              className={`cmp-audit-card${
                col.tone === 'ours'
                  ? ' cmp-audit-card--ours'
                  : col.tone === 'warn'
                    ? ' cmp-audit-card--warn'
                    : ''
              }`}
            >
              <div className="cmp-pick-top">
                <span className="cmp-pick-scenario">{col.badge}</span>
                {col.sourceUrl && (
                  <a
                    href={col.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cmp-cws-link"
                  >
                    {col.sourceLabel} ↗
                  </a>
                )}
              </div>

              <h3>{col.title}</h3>

              <dl className="cmp-audit-dl">
                <div>
                  <dt>License</dt>
                  <dd>{col.license}</dd>
                </div>
                <div>
                  <dt>Code &amp; Distribution</dt>
                  <dd>{col.codeState}</dd>
                </div>
                <div>
                  <dt>Browser Support</dt>
                  <dd>{col.browsers}</dd>
                </div>
              </dl>

              <ul className="cmp-audit-points">
                {col.points.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      {/* 6. Balanced 2-Column Decision Grid */}
      <section className="cmp-section" id="decision">
        <div className="cmp-section-head">
          <div>
            <h2>Where Video Saver Wins — And Where SERP Still Fits</h2>
            <p className="cmp-section-sub">
              An honest comparison acknowledges where a competitor has genuine capabilities. Pick based on your players, budget, and refund comfort.
            </p>
          </div>
        </div>

        <div className="cmp-decision-grid">
          <div className="cmp-decision-card cmp-decision-card--ours">
            <h3>Choose Video Saver for Skool if…</h3>
            <ul className="cmp-decision-list">
              {SERP_CHOOSE_OURS.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div className="cmp-decision-card">
            <h3>Where SERP still fits…</h3>
            <ul className="cmp-decision-list">
              {SERP_CHOOSE_THEIRS.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </ComparisonLayout>
  );
}
