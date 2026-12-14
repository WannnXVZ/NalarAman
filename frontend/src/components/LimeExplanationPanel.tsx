import React from 'react';
import type { LimeExplanation } from '../types/analysis';

interface LimeExplanationPanelProps {
  explanation: LimeExplanation;
}

export const LimeExplanationPanel: React.FC<LimeExplanationPanelProps> = ({ explanation }) => {
  const { available, contributions = [], reason, computation_time_ms } = explanation;
  const maxAbsWeight = Math.max(...contributions.map((c) => Math.abs(c.weight)), 0.01);

  return (
    <section className="lime-panel-card surface-card" aria-labelledby="lime-panel-heading">
      <div className="lime-panel-header">
        <div>
          <span className="card-kicker">Explainable AI (LIME)</span>
          <h3 id="lime-panel-heading" className="lime-title">
            Kontribusi kata terhadap skor Scam
          </h3>
          <p className="lime-subtitle">
            Bobot positif mendorong klasifikasi ke arah penipuan, sedangkan bobot negatif menurunkannya.
          </p>
        </div>

        {available && computation_time_ms !== undefined && (
          <span className="computation-badge">
            Komputasi: {computation_time_ms} ms
          </span>
        )}
      </div>

      {available && contributions.length > 0 ? (
        <div className="lime-body">
          <div className="lime-legend-bar" aria-label="Keterangan warna bobot kata">
            <div className="legend-item">
              <span className="legend-box supporting" aria-hidden="true" />
              <span>Bobot positif mendorong Scam</span>
            </div>
            <div className="legend-item">
              <span className="legend-box mitigating" aria-hidden="true" />
              <span>Bobot negatif menurunkan Scam</span>
            </div>
          </div>

          <div className="contributions-list">
            {contributions.map((item, idx) => {
              const isSupportingScam = item.direction === 'mendukung_scam';
              const absWeight = Math.abs(item.weight);
              const relativeWidth = Math.max(Math.round((absWeight / maxAbsWeight) * 100), 8);
              const normalizedWeight = Math.abs(item.weight) < 0.005 ? 0 : item.weight;
              const formattedWeight = normalizedWeight > 0 ? `+${normalizedWeight.toFixed(2)}` : normalizedWeight.toFixed(2);

              return (
                <div key={idx} className="contribution-row">
                  <code className="token-code">{item.token}</code>

                  <div className="bar-track" aria-hidden="true">
                    <div
                      className={`bar-fill ${isSupportingScam ? 'bar-scam' : 'bar-normal'}`}
                      style={{ width: `${relativeWidth}%` }}
                    />
                  </div>

                  <div className="score-meta">
                    <span className={`token-score ${isSupportingScam ? 'score-scam' : 'score-normal'}`}>
                      {formattedWeight}
                    </span>
                    <span className={`direction-label ${isSupportingScam ? 'dir-scam' : 'dir-normal'}`}>
                      {isSupportingScam ? 'Pemicu Risiko' : 'Mereduksi Risiko'}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="lime-educational-callout">
            <p className="callout-text">
              <strong>Memahami LIME:</strong> Local Interpretable Model-agnostic Explanations menunjukkan kata spesifik yang paling berpengaruh pada prediksi model, bukan bukti sebab-akibat hukum, sehingga Anda dapat menilai konteks pesan secara mandiri.
            </p>
          </div>
        </div>
      ) : (
        <div className="lime-unavailable-box" role="status">
          <div className="unavailable-icon" aria-hidden="true">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <circle cx="12" cy="12" r="10" />
              <line x1="12" y1="8" x2="12" y2="12" />
              <line x1="12" y1="16" x2="12.01" y2="16" />
            </svg>
          </div>
          <div>
            <h4 className="unavailable-title">Penjelasan bobot kata LIME tidak tersedia</h4>
            <p className="unavailable-desc">
              {reason || 'Komponen visualisasi bobot kata LIME belum tersedia untuk pesan ini. Anda tetap dapat mengacu pada hasil klasifikasi dan daftar indikator pola di atas.'}
            </p>
          </div>
        </div>
      )}

      <style>{`
        .lime-panel-card {
          padding: var(--space-5);
          margin-bottom: var(--space-5);
        }

        .lime-panel-header {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: var(--space-3);
          margin-bottom: var(--space-4);
        }

        .card-kicker {
          display: block;
          font-size: var(--font-xs);
          font-weight: 700;
          color: var(--text-link);
          margin-bottom: 2px;
        }

        .lime-title {
          font-size: 1.15rem;
          font-weight: 800;
          color: var(--brand-navy);
          margin-bottom: 4px;
        }

        .lime-subtitle {
          font-size: 0.8125rem;
          color: var(--text-secondary);
          margin: 0;
        }

        .computation-badge {
          font-family: var(--font-mono);
          font-size: var(--font-xs);
          font-weight: 600;
          color: var(--text-secondary);
          background: var(--surface-tint);
          border: 1px solid var(--border-subtle);
          padding: 4px 10px;
          border-radius: var(--radius-sm);
        }

        .lime-legend-bar {
          display: flex;
          flex-wrap: wrap;
          gap: var(--space-4);
          margin-bottom: var(--space-4);
        }

        .legend-item {
          display: flex;
          align-items: center;
          gap: var(--space-2);
          font-size: 0.8125rem;
          font-weight: 600;
          color: var(--text-secondary);
        }

        .legend-box {
          width: 10px;
          height: 10px;
          border-radius: 3px;
          flex-shrink: 0;
        }

        .legend-box.supporting {
          background: var(--risk-high);
        }

        .legend-box.mitigating {
          background: var(--risk-low);
        }

        .contributions-list {
          display: flex;
          flex-direction: column;
          gap: var(--space-3);
          margin-bottom: var(--space-5);
        }

        .contribution-row {
          display: grid;
          grid-template-columns: minmax(110px, 160px) 1fr auto;
          align-items: center;
          gap: var(--space-4);
          padding: var(--space-2) 0;
          border-bottom: 1px solid var(--surface-tint-strong);
        }

        .contribution-row:last-child {
          border-bottom: none;
        }

        .token-code {
          font-family: var(--font-mono);
          color: var(--brand-navy);
          font-size: 0.875rem;
          font-weight: 600;
          word-break: break-word;
        }

        .bar-track {
          width: 100%;
          height: 8px;
          background: var(--surface-tint-strong);
          border-radius: var(--radius-full);
          overflow: hidden;
        }

        .bar-fill {
          height: 100%;
          border-radius: var(--radius-full);
          transition: width 0.35s ease;
        }

        .bar-fill.bar-scam {
          background: var(--risk-high);
        }

        .bar-fill.bar-normal {
          background: var(--risk-low);
        }

        .score-meta {
          display: flex;
          align-items: center;
          gap: var(--space-3);
          justify-content: flex-end;
        }

        .token-score {
          font-family: var(--font-mono);
          font-size: 0.8125rem;
          font-weight: 700;
          min-width: 48px;
          text-align: right;
        }

        .score-scam {
          color: var(--risk-high);
        }

        .score-normal {
          color: var(--risk-low);
        }

        .direction-label {
          font-size: var(--font-xs);
          font-weight: 700;
          padding: 3px 8px;
          border-radius: var(--radius-sm);
          white-space: nowrap;
        }

        .dir-scam {
          background: var(--risk-high-bg);
          color: var(--risk-high);
        }

        .dir-normal {
          background: var(--risk-low-bg);
          color: var(--risk-low);
        }

        .lime-educational-callout {
          background: var(--surface-tint);
          border: 1px solid var(--border-subtle);
          border-radius: var(--radius-md);
          padding: var(--space-3) var(--space-4);
        }

        .callout-text {
          font-size: 0.8125rem;
          color: var(--text-secondary);
          line-height: 1.55;
          margin: 0;
        }

        .callout-text strong {
          color: var(--brand-navy);
        }

        .lime-unavailable-box {
          display: flex;
          align-items: flex-start;
          gap: var(--space-3);
          background: var(--risk-med-bg);
          border: 1px solid var(--risk-med-border);
          border-radius: var(--radius-md);
          padding: var(--space-4);
          color: var(--risk-med);
        }

        .unavailable-icon {
          flex-shrink: 0;
          margin-top: 2px;
        }

        .unavailable-title {
          font-size: var(--font-sm);
          font-weight: 700;
          color: var(--risk-med);
          margin-bottom: 4px;
        }

        .unavailable-desc {
          font-size: 0.8125rem;
          color: #78350F;
          margin: 0;
          line-height: 1.5;
        }

        @media (max-width: 720px) {
          .contribution-row {
            grid-template-columns: 1fr;
            gap: var(--space-2);
            padding: var(--space-3) 0;
          }

          .score-meta {
            justify-content: space-between;
          }

          .token-score {
            text-align: left;
          }
        }

        @media (max-width: 640px) {
          .lime-panel-card {
            padding: var(--space-4);
          }

          .lime-legend-bar {
            flex-direction: column;
            gap: var(--space-2);
          }
        }
      `}</style>
    </section>
  );
};
