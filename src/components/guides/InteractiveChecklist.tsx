'use client';

import React, { useState } from 'react';
import type { GuideInteractiveChecklistModule } from './types';

export interface InteractiveChecklistProps {
  data: GuideInteractiveChecklistModule;
}

export default function InteractiveChecklist({
  data,
}: InteractiveChecklistProps) {
  const [checkedIds, setCheckedIds] = useState<string[]>([]);

  const total = data.items.length;
  const completed = checkedIds.length;
  const pct = total > 0 ? Math.round((completed / total) * 100) : 0;
  const isAllDone = total > 0 && completed === total;

  const toggleItem = (id: string) => {
    setCheckedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <section
      className="gd-section"
      id="archival-checklist"
      aria-labelledby="gd-checklist-heading"
    >
      <div className="gd-checklist-shell">
        <div className="gd-checklist-head">
          <div className="gd-checklist-copy">
            <h2 id="gd-checklist-heading">{data.title}</h2>
            {data.subtitle && (
              <p className="gd-section-sub">{data.subtitle}</p>
            )}
          </div>

          <div className="gd-checklist-status" aria-live="polite">
            <span className="gd-checklist-count">
              <strong>{completed}</strong> / {total} completed
            </span>
            {completed > 0 && (
              <button
                type="button"
                className="gd-checklist-reset"
                onClick={() => setCheckedIds([])}
              >
                Reset
              </button>
            )}
          </div>
        </div>

        <div
          className="gd-checklist-track"
          role="progressbar"
          aria-valuenow={pct}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Checklist completion progress"
        >
          <div
            className={`gd-checklist-fill${isAllDone ? ' is-complete' : ''}`}
            style={{ width: `${pct}%` }}
          />
        </div>

        <ul className="gd-checklist">
          {data.items.map((item) => {
            const isChecked = checkedIds.includes(item.id);
            return (
              <li
                key={item.id}
                className={`gd-checklist-item${isChecked ? ' is-checked' : ''}`}
              >
                <label className="gd-checklist-label">
                  <input
                    type="checkbox"
                    className="gd-checklist-input"
                    checked={isChecked}
                    onChange={() => toggleItem(item.id)}
                  />
                  <span className="gd-checklist-box" aria-hidden="true">
                    {isChecked && (
                      <svg
                        width="12"
                        height="12"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    )}
                  </span>
                  <span className="gd-checklist-content">
                    <span className="gd-checklist-title-row">
                      <h3 className="gd-checklist-title">{item.title}</h3>
                      {item.tag && (
                        <span className="gd-checklist-tag">{item.tag}</span>
                      )}
                    </span>
                    <span className="gd-checklist-detail">{item.detail}</span>
                  </span>
                </label>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
