'use client';

import React, { useState } from 'react';

export type HubTab = 'all' | 'guides' | 'comparisons' | 'legal';

export interface BlogHubFilterProps {
  totalCount: number;
  guidesCount: number;
  comparisonsCount: number;
  legalCount: number;
  guidesSection: React.ReactNode;
  comparisonsSection: React.ReactNode;
  legalSection: React.ReactNode;
}

interface TabDef {
  key: HubTab;
  label: string;
  count: number;
}

export default function BlogHubFilter({
  totalCount,
  guidesCount,
  comparisonsCount,
  legalCount,
  guidesSection,
  comparisonsSection,
  legalSection,
}: BlogHubFilterProps) {
  const [activeTab, setActiveTab] = useState<HubTab>('all');

  const tabs: TabDef[] = [
    { key: 'all', label: 'All', count: totalCount },
    { key: 'guides', label: 'Guides & Players', count: guidesCount },
    { key: 'comparisons', label: 'Tool Comparisons', count: comparisonsCount },
    { key: 'legal', label: 'Rules & Legal', count: legalCount },
  ];

  const showingCount =
    activeTab === 'all'
      ? totalCount
      : activeTab === 'guides'
        ? guidesCount
        : activeTab === 'comparisons'
          ? comparisonsCount
          : legalCount;

  return (
    <div id="browse" className="hub-filter-shell">
      <div className="hub-filter-bar" role="group" aria-label="Filter guides and comparisons by category">
        <div className="hub-filter-pills">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                className={`hub-filter-pill${isActive ? ' is-active' : ''}`}
                aria-pressed={isActive}
                onClick={() => setActiveTab(tab.key)}
              >
                <span>{tab.label}</span>
                <span className="hub-filter-count">{tab.count}</span>
              </button>
            );
          })}
        </div>
        <span className="hub-filter-meta" aria-live="polite">
          Showing {showingCount} of {totalCount} articles
        </span>
      </div>

      {(activeTab === 'all' || activeTab === 'guides') && guidesSection}
      {(activeTab === 'all' || activeTab === 'comparisons') && comparisonsSection}
      {(activeTab === 'all' || activeTab === 'legal') && legalSection}
    </div>
  );
}
