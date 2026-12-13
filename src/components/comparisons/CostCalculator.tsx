'use client';

import React, { useState } from 'react';
import type { CostCheckpoint, CostComparisonData, CostOption } from './types';

export interface CostCalculatorProps {
  data: CostComparisonData;
}

const CHECKPOINTS: { months: CostCheckpoint; label: string; longLabel: string }[] = [
  { months: 1, label: '1 Month', longLabel: '1 month' },
  { months: 3, label: '3 Months', longLabel: '3 months' },
  { months: 6, label: '6 Months', longLabel: '6 months' },
  { months: 12, label: '12 Months', longLabel: '12 months' },
];

function formatUsd(amount: number): string {
  if (Number.isInteger(amount)) {
    return `$${amount.toLocaleString('en-US')}`;
  }
  return `$${amount.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

function findOption(
  options: CostOption[],
  preferredId: string | undefined,
  predicate: (opt: CostOption) => boolean
): CostOption | undefined {
  if (preferredId) {
    const exact = options.find((o) => o.id === preferredId);
    if (exact) return exact;
  }
  return options.find(predicate);
}

export default function CostCalculator({ data }: CostCalculatorProps) {
  const [months, setMonths] = useState<CostCheckpoint>(12);

  const activeCheckpoint =
    CHECKPOINTS.find((c) => c.months === months) || CHECKPOINTS[3];

  const maxCost = Math.max(
    ...data.options.map((opt) => opt.costs[months] ?? 0),
    1
  );

  const ourPrimary =
    findOption(data.options, data.ourOptionId, (o) => Boolean(o.isPrimary)) ||
    findOption(data.options, undefined, (o) => Boolean(o.isOurs));

  const compOpt = findOption(
    data.options,
    data.competitorOptionId,
    (o) => !o.isOurs
  );

  const ourOptions = data.options.filter((o) => Boolean(o.isOurs));
  const ourCheapestAtPeriod =
    ourOptions.length > 0
      ? ourOptions.reduce((best, curr) =>
          curr.costs[months] < best.costs[months] ? curr : best
        )
      : undefined;

  let savingsHeadline: string | null = null;
  let savingsTone: 'positive' | 'neutral' = 'positive';

  if (ourPrimary && compOpt) {
    const ourVal = ourPrimary.costs[months];
    const compVal = compOpt.costs[months];
    const primaryDiff = Number((compVal - ourVal).toFixed(2));
    const year1Diff = Number((compOpt.costs[12] - ourPrimary.costs[12]).toFixed(2));
    const isOneTimePrimary = ourPrimary.costs[1] === ourPrimary.costs[12];
    const compMonthlyRate = compOpt.costs[1];
    const breakEvenMonths =
      isOneTimePrimary && compMonthlyRate > 0 && compOpt.costs[12] > compMonthlyRate
        ? Math.ceil(ourVal / compMonthlyRate)
        : null;
    const breakEvenPhrase =
      breakEvenMonths === null
        ? null
        : breakEvenMonths <= 2 && ourVal < compMonthlyRate * 2
          ? 'in under 2 months'
          : `at Month ${breakEvenMonths}`;

    const periodPhrase =
      months === 1 ? 'in Month 1' : `over ${activeCheckpoint.longLabel}`;

    if (primaryDiff > 0) {
      savingsHeadline = `Save ${formatUsd(primaryDiff)} ${periodPhrase} with ${ourPrimary.name} (${formatUsd(ourVal)}) vs ${compOpt.name} (${formatUsd(compVal)})`;
      savingsTone = 'positive';
    } else if (
      ourCheapestAtPeriod &&
      ourCheapestAtPeriod.id !== ourPrimary.id &&
      ourCheapestAtPeriod.costs[months] < compVal
    ) {
      const altVal = ourCheapestAtPeriod.costs[months];
      const altDiff = Number((compVal - altVal).toFixed(2));
      const periodLead =
        months === 1 ? 'In Month 1' : `Over ${activeCheckpoint.longLabel}`;
      const tail = breakEvenPhrase
        ? ` — and ${ourPrimary.name} (${formatUsd(ourVal)}) breaks even ${breakEvenPhrase}`
        : '';
      savingsHeadline = `${periodLead}, ${ourCheapestAtPeriod.name} (${formatUsd(altVal)}) saves ${formatUsd(altDiff)} vs ${compOpt.name} (${formatUsd(compVal)})${tail}`;
      savingsTone = 'positive';
    } else if (primaryDiff === 0) {
      savingsHeadline = `Equal total cost (${formatUsd(ourVal)}) ${periodPhrase} between ${ourPrimary.name} and ${compOpt.name}`;
      savingsTone = 'neutral';
    } else {
      const compareOurs =
        ourCheapestAtPeriod && ourCheapestAtPeriod.costs[months] < ourVal
          ? ourCheapestAtPeriod
          : ourPrimary;
      const compareOursVal = compareOurs.costs[months];
      const gap = Number((compareOursVal - compVal).toFixed(2));
      const periodLead =
        months === 1 ? 'In Month 1' : `Over ${activeCheckpoint.longLabel}`;
      const breakEvenTail =
        breakEvenPhrase && year1Diff > 0
          ? ` — ${ourPrimary.name} (${formatUsd(ourVal)}) breaks even ${breakEvenPhrase} and saves ${formatUsd(year1Diff)} over 12 months`
          : '';
      savingsHeadline = `${periodLead}, ${compOpt.name} (${formatUsd(compVal)}) is ${formatUsd(gap)} less than ${compareOurs.name} (${formatUsd(compareOursVal)})${breakEvenTail}`;
      savingsTone = 'neutral';
    }
  }

  return (
    <div className="cmp-cost-box">
      <div className="cmp-cost-head">
        <div className="cmp-cost-copy">
          <h2>{data.title}</h2>
          <p>{data.subtitle}</p>
        </div>

        <div
          className="cmp-tabs"
          role="group"
          aria-label="Select billing timeframe"
        >
          {CHECKPOINTS.map((cp) => {
            const active = cp.months === months;
            return (
              <button
                key={cp.months}
                type="button"
                className={`cmp-tab${active ? ' is-active' : ''}`}
                aria-pressed={active}
                onClick={() => setMonths(cp.months)}
              >
                {cp.label}
              </button>
            );
          })}
        </div>
      </div>

      {savingsHeadline && (
        <div
          className={`cmp-savings-banner cmp-savings-banner--${savingsTone}`}
          aria-live="polite"
        >
          <span className="cmp-savings-dot" aria-hidden="true" />
          <span>{savingsHeadline}</span>
        </div>
      )}

      <div className="cmp-bars" aria-label={`Cost comparison at ${activeCheckpoint.longLabel}`}>
        {data.options.map((opt) => {
          const val = opt.costs[months];
          const widthPct = val === 0 ? 3 : Math.max(6, Math.round((val / maxCost) * 100));
          const note = opt.notes?.[months];
          const barVariant = opt.isPrimary
            ? 'primary'
            : opt.isOurs
              ? 'ours-alt'
              : 'competitor';

          return (
            <div
              key={opt.id}
              className={`cmp-bar-row${opt.isPrimary ? ' is-primary' : ''}`}
            >
              <div className="cmp-bar-meta">
                <div className="cmp-bar-label-group">
                  <span className="cmp-bar-name">{opt.name}</span>
                  {opt.badge && (
                    <span
                      className={`cmp-bar-badge${opt.isOurs ? ' is-ours' : ''}`}
                    >
                      {opt.badge}
                    </span>
                  )}
                  {opt.sublabel && (
                    <span className="cmp-bar-sub">{opt.sublabel}</span>
                  )}
                </div>
                <div className="cmp-bar-value">
                  <strong>{formatUsd(val)}</strong>
                  {note && <span className="cmp-bar-note">{note}</span>}
                </div>
              </div>
              <div className="cmp-bar-track" aria-hidden="true">
                <div
                  className={`cmp-bar-fill cmp-bar-fill--${barVariant}`}
                  style={{ width: `${widthPct}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>

      <div className="cmp-cost-table-wrap">
        <div className="cmp-table-scroll">
          <table className="cmp-table cmp-table--cost">
            <thead>
              <tr>
                <th scope="col">Plan</th>
                {CHECKPOINTS.map((cp) => (
                  <th
                    key={cp.months}
                    scope="col"
                    className={cp.months === months ? 'is-selected-col' : undefined}
                  >
                    {cp.label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {data.options.map((opt) => (
                <tr
                  key={opt.id}
                  className={opt.isPrimary ? 'cmp-row-ours' : undefined}
                >
                  <td>
                    <span className="cmp-cell-strong">{opt.name}</span>
                    {opt.rateLabel && (
                      <span className="cmp-cell-sub">{opt.rateLabel}</span>
                    )}
                  </td>
                  {CHECKPOINTS.map((cp) => {
                    const note = opt.notes?.[cp.months];
                    return (
                      <td
                        key={cp.months}
                        className={
                          cp.months === months ? 'is-selected-col' : undefined
                        }
                      >
                        <span className="cmp-cell-num">
                          {formatUsd(opt.costs[cp.months])}
                        </span>
                        {note && <span className="cmp-cell-sub">{note}</span>}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {data.footnote && <p className="cmp-cost-footnote">{data.footnote}</p>}
    </div>
  );
}
