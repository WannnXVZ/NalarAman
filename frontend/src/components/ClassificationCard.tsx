import React from 'react';
import type { ClassificationResult } from '../types/analysis';

interface ClassificationCardProps {
  classification: ClassificationResult;
}

export const ClassificationCard: React.FC<ClassificationCardProps> = ({ classification }) => {
  const { label, confidence } = classification;
  const confidencePercent = Math.round(confidence * 100);

  const getLabelConfig = () => {
    switch (label) {
      case 'Scam':
        return {
          title: 'Terindikasi Penipuan (Scam)',
          description: 'Pesan menunjukkan pola yang konsisten dengan indikasi penipuan digital, pencurian data, atau kerugian finansial.',
          accentBar: '#FCA5A5',
        };
      case 'Promosi':
        return {
          title: 'Pesan Promosi / Pemasaran',
          description: 'Pesan memuat penawaran komersial atau promosi bisnis tanpa indikasi eksplisit permintaan kredensial sensitif.',
          accentBar: '#90E0EF',
        };
      case 'Normal':
      default:
        return {
          title: 'Komunikasi Wajar (Normal)',
          description: 'Pesan diklasifikasikan sebagai percakapan biasa dan tidak menunjukkan pola manipulatif yang mencurigakan.',
          accentBar: '#86EFAC',
        };
    }
  };

  const config = getLabelConfig();

  return (
    <article className="classification-banner" aria-labelledby="classification-title">
      <div className="banner-main">
        <span className="banner-kicker">Klasifikasi Model</span>
        <h3 id="classification-title" className="banner-title">
          {config.title}
        </h3>
        <p className="banner-description">{config.description}</p>
      </div>

      {confidence > 0 && (
        <div className="banner-score-col">
          <span className="banner-percentage">{confidencePercent}%</span>
          <span className="banner-score-label">Skor keyakinan model</span>
          <div
            className="banner-meter-track"
            role="progressbar"
            aria-valuenow={confidencePercent}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label={`Skor keyakinan model ${confidencePercent} persen`}
          >
            <div
              className="banner-meter-fill"
              style={{
                width: `${confidencePercent}%`,
                background: config.accentBar,
              }}
            />
          </div>
        </div>
      )}

      <style>{`
        .classification-banner {
          background: var(--brand-navy);
          color: var(--white);
          border-radius: var(--radius-xl);
          padding: var(--space-6);
          margin-bottom: var(--space-5);
          display: grid;
          grid-template-columns: 1fr;
          gap: var(--space-5);
          align-items: center;
          box-shadow: var(--shadow-workspace);
        }

        @media (min-width: 760px) {
          .classification-banner {
            grid-template-columns: 1fr 220px;
            gap: var(--space-8);
          }
        }

        .banner-kicker {
          display: inline-block;
          font-size: var(--font-xs);
          font-weight: 700;
          color: var(--brand-sky);
          margin-bottom: 6px;
        }

        .banner-title {
          font-size: clamp(1.3rem, 2.6vw, 1.65rem);
          font-weight: 800;
          color: var(--white);
          margin-bottom: var(--space-2);
        }

        .banner-description {
          font-size: var(--font-sm);
          color: var(--brand-ice);
          line-height: 1.6;
          margin: 0;
          max-width: 620px;
        }

        .banner-score-col {
          display: flex;
          flex-direction: column;
          gap: 4px;
          padding-top: var(--space-4);
          border-top: 1px solid rgba(144, 224, 239, 0.28);
        }

        @media (min-width: 760px) {
          .banner-score-col {
            align-items: flex-end;
            text-align: right;
            padding-top: 0;
            padding-left: var(--space-6);
            border-top: none;
            border-left: 1px solid rgba(144, 224, 239, 0.28);
          }
        }

        .banner-percentage {
          font-family: var(--font-mono);
          font-size: clamp(1.9rem, 3.5vw, 2.35rem);
          font-weight: 800;
          color: var(--white);
          line-height: 1.05;
        }

        .banner-score-label {
          font-size: var(--font-xs);
          font-weight: 600;
          color: var(--brand-sky);
          margin-bottom: 6px;
        }

        .banner-meter-track {
          width: 100%;
          height: 6px;
          background: rgba(255, 255, 255, 0.2);
          border-radius: var(--radius-full);
          overflow: hidden;
        }

        .banner-meter-fill {
          height: 100%;
          border-radius: var(--radius-full);
          transition: width 0.35s ease;
        }

        @media (max-width: 640px) {
          .classification-banner {
            padding: var(--space-5) var(--space-4);
          }
        }
      `}</style>
    </article>
  );
};
