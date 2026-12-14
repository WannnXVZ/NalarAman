import React from 'react';
import type { RiskAssessment } from '../types/analysis';

interface RiskAssessmentBadgeProps {
  assessment: RiskAssessment;
}

export const RiskAssessmentBadge: React.FC<RiskAssessmentBadgeProps> = ({ assessment }) => {
  const { level, basis } = assessment;

  const getRiskDetails = () => {
    switch (level) {
      case 'tinggi':
        return {
          chipLabel: '■ Risiko Tinggi',
          badgeColor: 'var(--risk-high)',
          bgColor: 'var(--risk-high-bg)',
          borderColor: 'var(--risk-high-border)',
          summary: 'Potensi penipuan atau ancaman manipulasi terdeteksi kuat.',
          actionTip: 'Jangan buka tautan, jangan instal berkas apa pun, dan jangan bagikan kode OTP, PIN, atau data pribadi.',
        };
      case 'sedang':
        return {
          chipLabel: '▲ Risiko Sedang',
          badgeColor: 'var(--risk-med)',
          bgColor: 'var(--risk-med-bg)',
          borderColor: 'var(--risk-med-border)',
          summary: 'Pesan memuat indikasi manipulasi psikologis atau konteks yang patut dicurigai.',
          actionTip: 'Lakukan verifikasi silang langsung melalui nomor atau kanal resmi pihak terkait sebelum bertindak.',
        };
      case 'rendah':
      default:
        return {
          chipLabel: '● Risiko Rendah',
          badgeColor: 'var(--risk-low)',
          bgColor: 'var(--risk-low-bg)',
          borderColor: 'var(--risk-low-border)',
          summary: 'Tidak ditemukan indikasi manipulasi atau pola social engineering yang signifikan.',
          actionTip: 'Pesan relatif wajar, namun tetap waspada apabila pengirim meminta transfer dana atau data rahasia.',
        };
    }
  };

  const details = getRiskDetails();

  return (
    <article className="risk-card surface-card" aria-labelledby="risk-heading">
      <div>
        <div className="risk-header">
          <div>
            <span className="card-kicker">Penilaian Risiko</span>
            <h3 id="risk-heading" className="risk-headline">
              Tingkat risiko pesan
            </h3>
          </div>
          <span
            className="risk-chip-pill"
            style={{
              background: details.bgColor,
              color: details.badgeColor,
              borderColor: details.borderColor,
            }}
          >
            {details.chipLabel}
          </span>
        </div>

        <p className="risk-summary">{details.summary}</p>
      </div>

      <div className="risk-details-stack">
        <div className="risk-sub-box">
          <span className="sub-label">Dasar penilaian</span>
          <p className="sub-text">{basis}</p>
        </div>

        <div className="risk-sub-box">
          <span className="sub-label">Langkah yang disarankan</span>
          <p className="sub-text">{details.actionTip}</p>
        </div>
      </div>

      <style>{`
        .risk-card {
          padding: var(--space-5);
          height: 100%;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          gap: var(--space-4);
        }

        .risk-header {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: var(--space-2);
          margin-bottom: var(--space-2);
        }

        .card-kicker {
          display: block;
          font-size: var(--font-xs);
          font-weight: 700;
          color: var(--text-link);
          margin-bottom: 2px;
        }

        .risk-headline {
          font-size: 1.1rem;
          font-weight: 800;
          color: var(--brand-navy);
        }

        .risk-chip-pill {
          display: inline-flex;
          align-items: center;
          padding: 5px 12px;
          border-radius: var(--radius-full);
          font-size: 0.8125rem;
          font-weight: 700;
          border: 1px solid;
        }

        .risk-summary {
          font-size: 0.8125rem;
          color: var(--text-secondary);
          margin: 0;
          line-height: 1.55;
        }

        .risk-details-stack {
          display: flex;
          flex-direction: column;
          gap: var(--space-3);
        }

        .risk-sub-box {
          background: var(--surface-tint);
          border: 1px solid var(--border-subtle);
          border-radius: var(--radius-md);
          padding: var(--space-3) var(--space-4);
        }

        .sub-label {
          font-size: 0.8125rem;
          font-weight: 700;
          color: var(--brand-navy);
          display: block;
          margin-bottom: 3px;
        }

        .sub-text {
          font-size: 0.8125rem;
          color: var(--text-secondary);
          margin: 0;
          line-height: 1.5;
        }

        @media (max-width: 640px) {
          .risk-card {
            padding: var(--space-4);
          }
        }
      `}</style>
    </article>
  );
};
