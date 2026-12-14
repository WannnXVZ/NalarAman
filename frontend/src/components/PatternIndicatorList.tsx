import React from 'react';
import type { SocialEngineeringIndicator } from '../types/analysis';

interface PatternIndicatorListProps {
  indicators: SocialEngineeringIndicator[];
}

export const PatternIndicatorList: React.FC<PatternIndicatorListProps> = ({ indicators }) => {
  const hasIndicators = indicators.length > 0;

  return (
    <section className="pattern-card surface-card" aria-labelledby="pattern-section-heading">
      <div className="pattern-header">
        <div>
          <span className="card-kicker">Pola Social Engineering</span>
          <h3 id="pattern-section-heading" className="section-title">
            Indikator pola terdeteksi
          </h3>
        </div>
        <span className={`count-pill ${hasIndicators ? 'has-detected' : 'zero-detected'}`}>
          {indicators.length} Terdeteksi
        </span>
      </div>

      {hasIndicators ? (
        <ul className="indicators-list">
          {indicators.map((item, index) => (
            <li key={index} className="indicator-row">
              <div className="indicator-row-head">
                <h4 className="item-name">{item.indicator}</h4>
                <span className="basis-tag">{item.basis}</span>
              </div>
              <p className="item-description">{item.description}</p>
            </li>
          ))}
        </ul>
      ) : (
        <div className="clean-state-box">
          <div className="clean-icon" aria-hidden="true">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
              <polyline points="22 4 12 14.01 9 11.01" />
            </svg>
          </div>
          <div>
            <h4 className="clean-title">Tidak terdeteksi pola social engineering</h4>
            <p className="clean-desc">
              Pesan ini tidak memuat indikator paksaan waktu, janji hadiah tidak wajar, maupun tautan atau berkas mencurigakan.
            </p>
          </div>
        </div>
      )}

      <style>{`
        .pattern-card {
          padding: var(--space-5);
          height: 100%;
          display: flex;
          flex-direction: column;
        }

        .pattern-header {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: var(--space-2);
          margin-bottom: var(--space-4);
        }

        .card-kicker {
          display: block;
          font-size: var(--font-xs);
          font-weight: 700;
          color: var(--text-link);
          margin-bottom: 2px;
        }

        .section-title {
          font-size: 1.1rem;
          font-weight: 800;
          color: var(--brand-navy);
        }

        .count-pill {
          font-size: var(--font-xs);
          font-weight: 700;
          padding: 4px 12px;
          border-radius: var(--radius-full);
          border: 1px solid;
          flex-shrink: 0;
        }

        .count-pill.has-detected {
          background: var(--risk-high-bg);
          color: var(--risk-high);
          border-color: var(--risk-high-border);
        }

        .count-pill.zero-detected {
          background: var(--risk-low-bg);
          color: var(--risk-low);
          border-color: var(--risk-low-border);
        }

        .indicators-list {
          list-style: none;
          padding: 0;
          margin: 0;
          display: flex;
          flex-direction: column;
        }

        .indicator-row {
          padding: var(--space-3) 0;
          border-top: 1px solid var(--surface-tint-strong);
        }

        .indicator-row:first-child {
          padding-top: 0;
          border-top: none;
        }

        .indicator-row:last-child {
          padding-bottom: 0;
        }

        .indicator-row-head {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: var(--space-2);
          margin-bottom: 4px;
        }

        .item-name {
          font-size: var(--font-sm);
          font-weight: 700;
          color: var(--brand-navy);
          margin: 0;
        }

        .basis-tag {
          font-size: 0.7rem;
          background: var(--surface-tint);
          color: var(--text-link);
          border: 1px solid var(--border-subtle);
          padding: 2px 8px;
          border-radius: var(--radius-sm);
          font-family: var(--font-mono);
          font-weight: 600;
          word-break: break-word;
        }

        .item-description {
          font-size: 0.8125rem;
          color: var(--text-secondary);
          line-height: 1.5;
          margin: 0;
        }

        .clean-state-box {
          display: flex;
          align-items: flex-start;
          gap: var(--space-3);
          background: var(--class-normal-bg);
          border: 1px solid var(--risk-low-border);
          border-radius: var(--radius-md);
          padding: var(--space-4);
          margin-top: auto;
        }

        .clean-icon {
          color: var(--risk-low);
          flex-shrink: 0;
          margin-top: 2px;
        }

        .clean-title {
          font-size: var(--font-sm);
          font-weight: 700;
          color: #166534;
          margin-bottom: 4px;
        }

        .clean-desc {
          font-size: 0.8125rem;
          color: #166534;
          margin: 0;
          line-height: 1.5;
        }

        @media (max-width: 640px) {
          .pattern-card {
            padding: var(--space-4);
          }
        }
      `}</style>
    </section>
  );
};
