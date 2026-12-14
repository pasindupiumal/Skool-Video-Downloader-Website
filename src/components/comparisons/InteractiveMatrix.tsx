'use client';

import React, { useState } from 'react';
import type { CellStatus, MarketTool } from './types';

export interface InteractiveMatrixProps {
  tools: MarketTool[];
  title?: string;
  subtitle?: string;
  checkedLabel?: string;
}

type FilterKey = 'all' | 'cws' | 'youtube' | 'lifetime' | 'refund' | 'free-cli';

interface FilterDef {
  key: FilterKey;
  label: string;
  match: (tool: MarketTool) => boolean;
}

const FILTERS: FilterDef[] = [
  { key: 'all', label: 'All', match: () => true },
  { key: 'cws', label: 'Chrome Store', match: (t) => t.isCws },
  {
    key: 'youtube',
    label: 'Supports YouTube',
    match: (t) => t.youtubeSupport === 'yes',
  },
  { key: 'lifetime', label: 'Lifetime Plan', match: (t) => t.hasLifetime },
  { key: 'refund', label: 'Real Refund', match: (t) => t.hasRealRefund },
  { key: 'free-cli', label: 'Free / CLI', match: (t) => t.isFreeCli },
];

function inferRefundTone(tool: MarketTool): CellStatus {
  if (tool.refundTone) return tool.refundTone;
  if (tool.hasRealRefund) return 'yes';
  if (/all sales|no refund|none|24-hour|broken-tool/i.test(tool.refundPolicy)) {
    return 'warn';
  }
  return 'neutral';
}

function renderRating(rating: string) {
  const starIdx = rating.indexOf('★');
  if (starIdx === -1) return <span>{rating}</span>;
  const before = rating.slice(0, starIdx);
  const after = rating.slice(starIdx + 1);
  return (
    <span className="cmp-rating-num">
      {before}
      <span className="cmp-star" aria-hidden="true">
        ★
      </span>
      {after}
    </span>
  );
}

export default function InteractiveMatrix({
  tools,
  title = 'Side-by-Side Comparison Matrix',
  subtitle,
  checkedLabel,
}: InteractiveMatrixProps) {
  const [activeFilter, setActiveFilter] = useState<FilterKey>('all');

  const currentFilter =
    FILTERS.find((f) => f.key === activeFilter) || FILTERS[0];
  const filteredTools = tools.filter(currentFilter.match);

  return (
    <section className="cmp-section" id="comparison-matrix">
      <div className="cmp-section-head">
        <div>
          <h2>{title}</h2>
          {subtitle && <p className="cmp-section-sub">{subtitle}</p>}
        </div>
        {checkedLabel && (
          <span className="cmp-checked-note">{checkedLabel}</span>
        )}
      </div>

      <div className="cmp-filter-bar" role="group" aria-label="Filter Skool video downloaders">
        <div className="cmp-filter-pills">
          {FILTERS.map((filter) => {
            const count = tools.filter(filter.match).length;
            const isActive = activeFilter === filter.key;
            return (
              <button
                key={filter.key}
                type="button"
                className={`cmp-filter-pill${isActive ? ' is-active' : ''}`}
                aria-pressed={isActive}
                onClick={() => setActiveFilter(filter.key)}
              >
                <span>{filter.label}</span>
                <span className="cmp-filter-pill-count">{count}</span>
              </button>
            );
          })}
        </div>
        <div className="cmp-filter-meta" aria-live="polite">
          Showing <strong>{filteredTools.length}</strong> of {tools.length} options
          {activeFilter !== 'all' && (
            <button
              type="button"
              className="cmp-filter-reset"
              onClick={() => setActiveFilter('all')}
            >
              Reset
            </button>
          )}
        </div>
      </div>

      <div className="cmp-table-shell">
        <div className="cmp-scroll-hint" aria-hidden="true">
          <span>Full comparison matrix</span>
          <span>Swipe horizontally →</span>
        </div>

        <div className="cmp-table-scroll">
          <table className="cmp-table cmp-table--matrix">
            <colgroup>
              <col className="cmp-mcol-tool" />
              <col className="cmp-mcol-rating" />
              <col className="cmp-mcol-free" />
              <col className="cmp-mcol-paid" />
              <col className="cmp-mcol-refund" />
              <col className="cmp-mcol-yt" />
              <col className="cmp-mcol-bulk" />
            </colgroup>
            <thead>
              <tr>
                <th scope="col">Tool</th>
                <th scope="col">Rating &amp; Users</th>
                <th scope="col">Free Allowance</th>
                <th scope="col">Paid Pricing</th>
                <th scope="col">Refund Policy</th>
                <th scope="col">YouTube</th>
                <th scope="col">Bulk / Extras</th>
              </tr>
            </thead>
            <tbody>
              {filteredTools.map((tool) => {
                const refundTone = inferRefundTone(tool);
                return (
                  <tr
                    key={tool.id}
                    className={tool.isOurs ? 'cmp-row-ours' : undefined}
                  >
                    <td>
                      <div className="cmp-tool-cell">
                        <div className="cmp-tool-cell-top">
                          <span className="cmp-cell-strong">{tool.name}</span>
                          {tool.isOurs && (
                            <span className="cmp-ours-pill">Ours</span>
                          )}
                          {!tool.isOurs && tool.badge && (
                            <span className="cmp-tag-pill">{tool.badge}</span>
                          )}
                        </div>
                        <span className="cmp-cell-sub">{tool.type}</span>
                        {tool.vsSlug && (
                          <a
                            className="cmp-table-link"
                            href={`/blog/${tool.vsSlug}`}
                          >
                            {tool.vsLabel || 'Head-to-head →'}
                          </a>
                        )}
                      </div>
                    </td>

                    <td>
                      <div className="cmp-cell-strong">
                        {renderRating(tool.rating)}
                      </div>
                      <span className="cmp-cell-sub">
                        {tool.ratingCount}
                        {tool.users ? ` · ${tool.users}` : ''}
                      </span>
                    </td>

                    <td>
                      <span>{tool.freeTier}</span>
                    </td>

                    <td>
                      <span className="cmp-cell-strong">{tool.paidPrice}</span>
                    </td>

                    <td>
                      <span
                        className={`cmp-status cmp-status--${refundTone}`}
                      >
                        {refundTone === 'yes' && '✓ '}
                        {tool.refundPolicy}
                      </span>
                    </td>

                    <td>
                      {tool.youtubeSupport === 'yes' && (
                        <span className="cmp-status cmp-status--yes">
                          ✓ Yes
                        </span>
                      )}
                      {tool.youtubeSupport === 'no' && (
                        <span className="cmp-status cmp-status--no">✕ No</span>
                      )}
                      {tool.youtubeSupport === 'partial' && (
                        <span className="cmp-status cmp-status--warn">
                          Partial
                        </span>
                      )}
                      {tool.youtubeNote && (
                        <span className="cmp-cell-sub">{tool.youtubeNote}</span>
                      )}
                    </td>

                    <td>
                      <span>{tool.bulkNotes}</span>
                    </td>
                  </tr>
                );
              })}

              {filteredTools.length === 0 && (
                <tr>
                  <td colSpan={7} className="cmp-empty-row">
                    No tools match that filter.{' '}
                    <button
                      type="button"
                      className="cmp-filter-reset"
                      onClick={() => setActiveFilter('all')}
                    >
                      Show all options
                    </button>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
