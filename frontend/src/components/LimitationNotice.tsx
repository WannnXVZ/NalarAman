import React from 'react';

interface LimitationNoticeProps {
  warnings?: string[];
}

export const LimitationNotice: React.FC<LimitationNoticeProps> = ({ warnings = [] }) => {
  return (
    <aside className="limitation-notice-card surface-card" aria-labelledby="limitation-heading">
      <div className="notice-header">
        <span className="card-kicker">Integritas Ilmiah</span>
        <h3 id="limitation-heading" className="notice-title">
          Batasan sistem dan gunakan hasil dengan bijak
        </h3>
      </div>

      <ul className="notice-list">
        <li>
          <strong>Bukan vonis mutlak:</strong> NalarAman adalah alat pendukung keputusan, bukan otoritas penegak hukum atau verifikasi resmi.
        </li>
        <li>
          <strong>Risiko rendah bukan jaminan bebas ancaman:</strong> Modus penipuan baru yang belum tercakup dalam data latih tetap dapat lolos dari deteksi model.
        </li>
        <li>
          <strong>Verifikasi ke kanal resmi:</strong> Konfirmasi informasi perbankan, instansi, atau hadiah langsung melalui nomor layanan resmi terverifikasi.
        </li>
        {warnings.map((warn, index) => (
          <li key={index} className="custom-warning-item">
            {warn.replace(/\s*\(?PRD[^)]*\)?/gi, '')}
          </li>
        ))}
      </ul>

      <style>{`
        .limitation-notice-card {
          padding: var(--space-5);
        }

        .notice-header {
          margin-bottom: var(--space-3);
        }

        .card-kicker {
          display: block;
          font-size: var(--font-xs);
          font-weight: 700;
          color: var(--text-link);
          margin-bottom: 2px;
        }

        .notice-title {
          font-size: 1rem;
          font-weight: 800;
          color: var(--brand-navy);
          margin: 0;
        }

        .notice-list {
          padding-left: 18px;
          margin: 0;
          font-size: 0.8125rem;
          color: var(--text-secondary);
          line-height: 1.65;
        }

        .notice-list li {
          margin-bottom: 6px;
        }

        .notice-list li:last-child {
          margin-bottom: 0;
        }

        .notice-list strong {
          color: var(--text-primary);
        }

        .custom-warning-item {
          font-style: italic;
        }

        @media (max-width: 640px) {
          .limitation-notice-card {
            padding: var(--space-4);
          }
        }
      `}</style>
    </aside>
  );
};
