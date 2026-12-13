import React from 'react';
import type { GuideTroubleshootingModule } from './types';

export interface TroubleshootingAccordionProps {
  data: GuideTroubleshootingModule;
}

export default function TroubleshootingAccordion({
  data,
}: TroubleshootingAccordionProps) {
  if (!data.items.length) return null;

  return (
    <section
      className="gd-section"
      id="troubleshooting"
      aria-labelledby="gd-trouble-heading"
    >
      <div className="gd-section-head">
        <div>
          <h2 id="gd-trouble-heading">{data.title}</h2>
          {data.subtitle && <p className="gd-section-sub">{data.subtitle}</p>}
        </div>
      </div>

      <div className="gd-trouble-list">
        {data.items.map((item, idx) => (
          <details
            key={item.symptom}
            className="gd-trouble-item"
            open={idx === 0}
          >
            <summary className="gd-trouble-q">
              <div className="gd-trouble-q-left">
                <span className="gd-trouble-pill">Fix</span>
                <h3>{item.symptom}</h3>
              </div>
              <span className="gd-trouble-icon" aria-hidden="true">
                +
              </span>
            </summary>
            <div className="gd-trouble-body">
              <div className="gd-trouble-col">
                <span className="gd-trouble-label">Likely cause</span>
                <p>{item.cause}</p>
              </div>
              <div className="gd-trouble-col gd-trouble-col--fix">
                <span className="gd-trouble-label">What to do</span>
                <p>{item.fix}</p>
              </div>
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}
