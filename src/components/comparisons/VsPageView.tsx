import React from 'react';
import ComparisonLayout from './ComparisonLayout';
import CostCalculator from './CostCalculator';
import CopyCodeBlock from './CopyCodeBlock';
import { VS_PAGES_BATCH1 } from './data/vs-pages-batch1';
import { VS_PAGES_BATCH2 } from './data/vs-pages-batch2';
import type {
  CellStatus,
  HighlightBanner,
  HighlightSection,
  VerdictCard,
  VsPageData,
} from './types';

export const VS_PAGES_BY_SLUG: Record<string, VsPageData> = {
  ...VS_PAGES_BATCH1,
  ...VS_PAGES_BATCH2,
};

export interface VsPageViewProps {
  data: VsPageData;
}

function renderStatusCell(text: string, status?: CellStatus) {
  if (status === 'yes') {
    return <span className="cmp-status cmp-status--yes">✓ {text}</span>;
  }
  if (status === 'no') {
    return <span className="cmp-status cmp-status--no">✕ {text}</span>;
  }
  if (status === 'warn') {
    return <span className="cmp-status cmp-status--warn">{text}</span>;
  }
  return text;
}

function VerdictCardPanel({ card }: { card: VerdictCard }) {
  const cardClass = card.isOurs
    ? 'cmp-verdict-card cmp-verdict-card--ours'
    : 'cmp-verdict-card';

  return (
    <article className={cardClass}>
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
          <dt>Refund Policy</dt>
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

      {(card.ctaLabel || card.secondaryCtaLabel) && (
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
      )}
    </article>
  );
}

function CalloutBannerBlock({ banner }: { banner: HighlightBanner }) {
  return (
    <div className="cmp-callout-banner">
      <div>
        <strong>{banner.title}</strong>
        <p>{banner.body}</p>
      </div>
      {banner.linkLabel && banner.linkHref && (
        <a href={banner.linkHref} className="cmp-btn cmp-btn--secondary">
          {banner.linkLabel}
        </a>
      )}
    </div>
  );
}

function HighlightModule({ section }: { section: HighlightSection }) {
  return (
    <section className="cmp-section" aria-labelledby="cmp-highlight-heading">
      <div className="cmp-section-head">
        <div>
          <h2 id="cmp-highlight-heading">{section.title}</h2>
          <p className="cmp-section-sub">{section.subtitle}</p>
        </div>
      </div>

      {section.kind === 'split-cards' && (
        <div className="cmp-split-grid">
          {section.items.map((item) => {
            const toneClass =
              item.tone === 'ours'
                ? ' cmp-split-card--ours'
                : item.tone === 'warn'
                  ? ' cmp-split-card--warn'
                  : '';
            return (
              <article
                key={item.title}
                className={`cmp-split-card${toneClass}`}
              >
                {item.eyebrow && (
                  <span className="cmp-split-eyebrow">{item.eyebrow}</span>
                )}
                <h3>{item.title}</h3>
                {item.summary && (
                  <p className="cmp-split-summary">{item.summary}</p>
                )}
                <ul className="cmp-split-list">
                  {item.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
                {item.ctaLabel && item.ctaHref && (
                  <div style={{ marginTop: '16px' }}>
                    <a href={item.ctaHref} className="cmp-text-link">
                      {item.ctaLabel}
                    </a>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}

      {section.kind === 'risk-checklist' && (
        <div className="cmp-risk-grid">
          {section.items.map((row) => {
            const level = row.riskLevel || 'info';
            const levelLabel =
              level === 'high'
                ? 'High Risk'
                : level === 'medium'
                  ? 'Medium Risk'
                  : 'Trade-Off';
            return (
              <div key={row.criterion} className="cmp-risk-row">
                <div className="cmp-risk-criterion">
                  <h3>{row.criterion}</h3>
                  <span className={`cmp-risk-level cmp-risk-level--${level}`}>
                    {levelLabel}
                  </span>
                </div>
                <div className="cmp-risk-cell cmp-risk-cell--ours">
                  <div className="cmp-risk-cell-head">
                    <span aria-hidden="true">✓</span>
                    <span>{row.oursTitle}</span>
                  </div>
                  <p>{row.oursDetail}</p>
                </div>
                <div className="cmp-risk-cell cmp-risk-cell--theirs">
                  <div className="cmp-risk-cell-head">
                    <span aria-hidden="true">
                      {level === 'info' ? '•' : '✕'}
                    </span>
                    <span>{row.theirsTitle}</span>
                  </div>
                  <p>{row.theirsDetail}</p>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {section.kind === 'cli-workflow' && (
        <div className="cmp-cli-steps">
          {section.items.map((step) => (
            <div key={step.stepTitle} className="cmp-cli-step">
              <h3>{step.stepTitle}</h3>
              <p>{step.description}</p>
              {step.command && (
                <CopyCodeBlock
                  code={step.command}
                  label={step.label}
                  language={step.language || 'bash'}
                />
              )}
              {step.note && <p className="cmp-cli-note">{step.note}</p>}
            </div>
          ))}
        </div>
      )}

      {section.calloutBanner && (
        <CalloutBannerBlock banner={section.calloutBanner} />
      )}
    </section>
  );
}

export default function VsPageView({ data }: VsPageViewProps) {
  const pageTitle =
    data.title ||
    `Video Saver for Skool vs ${data.competitorName} (2026)`;
  const hasThirdCol = Boolean(data.thirdColHeader);
  const oursHeader = data.oursColHeader || 'Video Saver for Skool';
  const theirsHeader = data.theirsColHeader || data.competitorName;

  const heroBelow = (
    <>
      <div className="cmp-verdict-intro">
        <h2>{data.verdictHeadline}</h2>
        <p>{data.verdictSubtext}</p>
      </div>
      <div className="cmp-verdict-grid">
        <VerdictCardPanel card={data.ourCard} />
        <VerdictCardPanel card={data.theirCard} />
      </div>
    </>
  );

  return (
    <ComparisonLayout
      breadcrumbLabel={`vs ${data.competitorName}`}
      categoryLabel="Head-to-Head Comparison"
      badgeLabel={data.competitorDomain}
      title={pageTitle}
      subtitle={data.competitorTagline}
      updatedLabel={data.updatedLabel}
      updatedIso={data.updatedIso}
      publishedLabel={data.publishedLabel}
      publishedIso={data.publishedIso}
      disclosure={data.disclosure}
      heroBelow={heroBelow}
      hideHeroActions
      showDemoVideo={data.demoVideo !== false}
      faqs={data.faqs}
      primarySources={data.primarySources}
      sourcesCheckedLabel={data.updatedLabel}
      relatedLinks={data.crossLinks}
      ctaHeadline={`Switch to Video Saver for Skool today`}
    >
      {/* 4-Column Quick Takeaways Spec Strip */}
      {data.quickTakeaways && data.quickTakeaways.length > 0 && (
        <div className="cmp-takeaways" aria-label="Key differences at a glance">
          <dl className="cmp-takeaways-grid">
            {data.quickTakeaways.slice(0, 4).map((item) => (
              <div key={item.label} className="cmp-takeaway-item">
                <dt>{item.label}</dt>
                <dd>
                  {item.value}
                  {item.note && (
                    <span className="cmp-takeaway-note">{item.note}</span>
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      )}

      {/* Full-Width 1120px Side-by-Side Feature Matrix */}
      <section className="cmp-section" aria-labelledby="cmp-matrix-heading">
        <div className="cmp-section-head">
          <div>
            <h2 id="cmp-matrix-heading">
              Side-by-Side Feature &amp; Policy Matrix
            </h2>
            <p className="cmp-section-sub">
              Every specification verified directly from public Chrome Web Store
              listings, checkout pages, and official refund policies.
            </p>
          </div>
          <span className="cmp-checked-note">
            Verified {data.updatedLabel}
          </span>
        </div>

        <div className="cmp-table-shell">
          <div className="cmp-scroll-hint" aria-hidden="true">
            <span>Compare all columns</span>
            <span>Scroll →</span>
          </div>
          <div className="cmp-table-scroll">
            <table
              className={
                hasThirdCol
                  ? 'cmp-table cmp-table--vs-3'
                  : 'cmp-table cmp-table--vs'
              }
            >
              <thead>
                <tr>
                  <th scope="col">Criteria</th>
                  <th scope="col" className="cmp-col-ours">
                    <span className="cmp-col-kicker">Ours</span>
                    {oursHeader}
                  </th>
                  <th scope="col">{theirsHeader}</th>
                  {hasThirdCol && <th scope="col">{data.thirdColHeader}</th>}
                </tr>
              </thead>
              <tbody>
                {data.featureRows.map((row) => (
                  <tr key={row.label}>
                    <td>{row.label}</td>
                    <td className="cmp-col-ours">
                      {renderStatusCell(row.ours, row.oursStatus)}
                    </td>
                    <td>{renderStatusCell(row.theirs, row.theirsStatus)}</td>
                    {hasThirdCol && (
                      <td>
                        {renderStatusCell(row.thirdCol || '', row.thirdStatus)}
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Interactive 1–12 Month Cost & Savings Visualizer */}
      {data.costComparison && (
        <section className="cmp-section" aria-label="Cost comparison">
          <CostCalculator data={data.costComparison} />
        </section>
      )}

      {/* Page-Specific Bespoke Visual Module */}
      {data.highlightSection && (
        <HighlightModule section={data.highlightSection} />
      )}

      {/* 2-Column Decision Guide */}
      <section className="cmp-section" aria-labelledby="cmp-decision-heading">
        <div className="cmp-section-head">
          <div>
            <h2 id="cmp-decision-heading">Who Should Choose Which Tool?</h2>
            <p className="cmp-section-sub">
              Pick the workflow that matches your classroom’s video players,
              browser, and archiving horizon.
            </p>
          </div>
        </div>

        <div className="cmp-decision-grid">
          <article className="cmp-decision-card cmp-decision-card--ours">
            <h3>Choose Video Saver for Skool if…</h3>
            <ul className="cmp-decision-list">
              {data.chooseOurs.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>

          <article className="cmp-decision-card">
            <h3>Choose {data.competitorName} if…</h3>
            <ul className="cmp-decision-list">
              {data.chooseTheirs.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        </div>
      </section>
    </ComparisonLayout>
  );
}
