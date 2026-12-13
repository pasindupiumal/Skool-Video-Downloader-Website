import React from 'react';
import GuideLayout from './GuideLayout';
import InteractiveChecklist from './InteractiveChecklist';
import TroubleshootingAccordion from './TroubleshootingAccordion';
import type { GuidePageData, GuideSplitPane } from './types';

export interface GuidePageViewProps {
  data: GuidePageData;
}

function isExternalHref(href: string, explicit?: boolean): boolean {
  if (typeof explicit === 'boolean') return explicit;
  return /^https?:\/\//i.test(href);
}

function SplitPaneCard({ pane }: { pane: GuideSplitPane }) {
  return (
    <article className={`gd-split-card gd-split-card--${pane.tone}`}>
      <span className="gd-split-badge">{pane.badge}</span>
      <h3>{pane.title}</h3>
      <ul className="gd-split-list">
        {pane.points.map((point) => (
          <li key={point}>{point}</li>
        ))}
      </ul>
      {pane.footer && <p className="gd-split-footer">{pane.footer}</p>}
    </article>
  );
}

export default function GuidePageView({ data }: GuidePageViewProps) {
  return (
    <GuideLayout
      breadcrumbLabel={data.title}
      categoryLabel={data.categoryLabel}
      badgeLabel={data.badgeLabel}
      title={data.title}
      subtitle={data.subtitle}
      readingTime={data.readingTime}
      updatedLabel={data.updatedLabel}
      updatedIso={data.updatedIso}
      publishedLabel={data.publishedLabel}
      publishedIso={data.publishedIso}
      noticeBanner={data.noticeBanner}
      quickSummary={data.quickSummary}
      showHeroActions={data.showHeroActions}
      ctaPrimaryLabel={data.ctaPrimaryLabel}
      ctaSecondaryLabel={data.ctaSecondaryLabel}
      showDemoVideo={data.showDemoVideo}
      demoHeading={data.demoHeading}
      demoSubtext={data.demoSubtext}
      faqs={data.faqs}
      relatedLinks={data.relatedLinks}
      ctaHeadline={data.ctaHeadline}
      ctaSubtext={data.ctaSubtext}
    >
      {/* 1. 4-Step Visual Workflow */}
      {data.steps && data.steps.items.length > 0 && (
        <section
          className="gd-section"
          id="how-it-works"
          aria-labelledby="gd-steps-heading"
        >
          <div className="gd-section-head">
            <div>
              <h2 id="gd-steps-heading">{data.steps.title}</h2>
              {data.steps.subtitle && (
                <p className="gd-section-sub">{data.steps.subtitle}</p>
              )}
            </div>
          </div>

          <ol className="gd-steps-grid">
            {data.steps.items.map((item) => (
              <li key={item.step} className="gd-step-card">
                <span className="gd-step-label">Step {item.step}</span>
                <h3>{item.title}</h3>
                <p>{item.detail}</p>
              </li>
            ))}
          </ol>
        </section>
      )}

      {/* 2. 5-Player Support Matrix */}
      {data.playerMatrix && data.playerMatrix.players.length > 0 && (
        <section
          className="gd-section"
          id="supported-players"
          aria-labelledby="gd-players-heading"
        >
          <div className="gd-section-head">
            <div>
              <h2 id="gd-players-heading">{data.playerMatrix.title}</h2>
              {data.playerMatrix.subtitle && (
                <p className="gd-section-sub">{data.playerMatrix.subtitle}</p>
              )}
            </div>
          </div>

          <div className="gd-players-grid">
            {data.playerMatrix.players.map((player) => (
              <article key={player.name} className="gd-player-card">
                <span className="gd-player-format">{player.format}</span>
                <h3>{player.name}</h3>
                <p>{player.notes}</p>
                {player.guideHref && (
                  <a href={player.guideHref} className="gd-text-link">
                    {player.guideLabel || 'Read guide →'}
                  </a>
                )}
              </article>
            ))}
          </div>
        </section>
      )}

      {/* 3. 3-Tier Visual Plan Cards */}
      {data.pricingTiers && data.pricingTiers.tiers.length > 0 && (
        <section
          className="gd-section"
          id="plans"
          aria-labelledby="gd-tiers-heading"
        >
          <div className="gd-section-head">
            <div>
              <h2 id="gd-tiers-heading">{data.pricingTiers.title}</h2>
              {data.pricingTiers.subtitle && (
                <p className="gd-section-sub">{data.pricingTiers.subtitle}</p>
              )}
            </div>
          </div>

          <div className="gd-tiers-grid">
            {data.pricingTiers.tiers.map((tier) => {
              const ext = tier.ctaHref
                ? isExternalHref(tier.ctaHref, tier.externalCta)
                : false;
              return (
                <article
                  key={tier.name}
                  className={`gd-tier-card${tier.highlighted ? ' gd-tier-card--highlighted' : ''}`}
                >
                  <div className="gd-tier-head">
                    <h3>{tier.name}</h3>
                    {tier.badge && (
                      <span className="gd-tier-badge">{tier.badge}</span>
                    )}
                  </div>
                  <div className="gd-tier-price-row">
                    <span className="gd-tier-price">{tier.price}</span>
                    <span className="gd-tier-period">{tier.period}</span>
                  </div>
                  <ul className="gd-tier-list">
                    {tier.points.map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>
                  {tier.ctaLabel && tier.ctaHref && (
                    <a
                      href={tier.ctaHref}
                      target={ext ? '_blank' : undefined}
                      rel={ext ? 'noopener noreferrer' : undefined}
                      className={`gd-btn gd-btn--full ${
                        tier.highlighted ? 'gd-btn--primary' : 'gd-btn--secondary'
                      }`}
                    >
                      {tier.ctaLabel}
                    </a>
                  )}
                </article>
              );
            })}
          </div>
        </section>
      )}

      {/* 4. Interactive Checkable Archival Checklist */}
      {data.interactiveChecklist &&
        data.interactiveChecklist.items.length > 0 && (
          <InteractiveChecklist data={data.interactiveChecklist} />
        )}

      {/* 5. 2-Column Split Visual Explainer / Rules Matrix */}
      {data.splitExplainer && (
        <section
          className="gd-section"
          id="key-differences"
          aria-labelledby="gd-split-heading"
        >
          <div className="gd-section-head">
            <div>
              <h2 id="gd-split-heading">{data.splitExplainer.title}</h2>
              {data.splitExplainer.subtitle && (
                <p className="gd-section-sub">
                  {data.splitExplainer.subtitle}
                </p>
              )}
            </div>
          </div>

          <div className="gd-split-grid">
            <SplitPaneCard pane={data.splitExplainer.left} />
            <SplitPaneCard pane={data.splitExplainer.right} />
          </div>
        </section>
      )}

      {/* 6. Full-Width Compact Comparison / Pacing Table */}
      {data.miniTable && data.miniTable.rows.length > 0 && (
        <section
          className="gd-section"
          id="overview-table"
          aria-labelledby="gd-table-heading"
        >
          <div className="gd-section-head">
            <div>
              <h2 id="gd-table-heading">{data.miniTable.title}</h2>
              {data.miniTable.subtitle && (
                <p className="gd-section-sub">{data.miniTable.subtitle}</p>
              )}
            </div>
          </div>

          <div className="gd-table-shell">
            <div className="gd-scroll-hint" aria-hidden="true">
              <span>Overview table</span>
              <span>Swipe horizontally →</span>
            </div>
            <div className="gd-table-scroll">
              <table className="gd-mini-table">
                <thead>
                  <tr>
                    {data.miniTable.headers.map((header) => (
                      <th key={header} scope="col">
                        {header}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {data.miniTable.rows.map((row, rowIdx) => (
                    <tr
                      key={`${row.cells[0] || 'row'}-${rowIdx}`}
                      className={row.highlight ? 'gd-row-highlight' : undefined}
                    >
                      {row.cells.map((cell, cellIdx) => (
                        <td key={`${rowIdx}-${cellIdx}`}>
                          {cellIdx === 0 && row.href ? (
                            <a href={row.href} className="gd-table-link">
                              {cell}
                            </a>
                          ) : cellIdx === 0 ? (
                            <span className="gd-cell-strong">{cell}</span>
                          ) : (
                            cell
                          )}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      )}

      {/* 7. Hairline Info Cards (Browsers, Folder Template, 4-Factor Checks) */}
      {data.infoCards && data.infoCards.cards.length > 0 && (
        <section
          className="gd-section"
          id="practical-details"
          aria-labelledby="gd-info-heading"
        >
          <div className="gd-section-head">
            <div>
              <h2 id="gd-info-heading">{data.infoCards.title}</h2>
              {data.infoCards.subtitle && (
                <p className="gd-section-sub">{data.infoCards.subtitle}</p>
              )}
            </div>
          </div>

          <div
            className={`gd-info-grid gd-info-grid--${data.infoCards.columns || 3}`}
          >
            {data.infoCards.cards.map((card) => (
              <article key={card.title} className="gd-info-card">
                {card.badge && (
                  <span className="gd-info-badge">{card.badge}</span>
                )}
                <h3>{card.title}</h3>
                <p>{card.body}</p>
                {card.codeSnippet && (
                  <pre className="gd-info-code">
                    <code>{card.codeSnippet}</code>
                  </pre>
                )}
                {card.linkHref && card.linkLabel && (
                  <a href={card.linkHref} className="gd-text-link">
                    {card.linkLabel}
                  </a>
                )}
              </article>
            ))}
          </div>
        </section>
      )}

      {/* 8. Expandable Troubleshooting Diagnostics */}
      {data.troubleshooting && data.troubleshooting.items.length > 0 && (
        <TroubleshootingAccordion data={data.troubleshooting} />
      )}
    </GuideLayout>
  );
}
