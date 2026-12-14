import React from 'react';

export const LoadingIndicator: React.FC = () => {
  return (
    <section
      className="loading-state-card surface-card animate-fade-in"
      role="status"
      aria-live="polite"
      aria-label="Sedang memproses analisis pesan"
    >
      <div className="loading-spinner" aria-hidden="true" />

      <div className="loading-text-wrap">
        <h2 className="loading-title">Sedang memeriksa pesan</h2>
        <p className="loading-subtitle">
          Sistem sedang menjalankan tokenisasi teks, klasifikasi IndoBERT, pemeriksaan pola social engineering, dan penghitungan bobot kata LIME.
        </p>
      </div>

      <style>{`
        .loading-state-card {
          padding: var(--space-8) var(--space-6);
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          gap: var(--space-4);
          margin-bottom: var(--space-6);
        }

        .loading-spinner {
          width: 38px;
          height: 38px;
          border: 3px solid var(--brand-ice);
          border-top-color: var(--brand-cobalt);
          border-radius: 50%;
          animation: spin 0.85s linear infinite;
        }

        .loading-title {
          font-size: 1.1rem;
          font-weight: 800;
          color: var(--brand-navy);
          margin-bottom: 4px;
        }

        .loading-subtitle {
          font-size: var(--font-sm);
          color: var(--text-secondary);
          max-width: 520px;
          margin: 0 auto;
          line-height: 1.55;
        }

        @media (max-width: 640px) {
          .loading-state-card {
            padding: var(--space-6) var(--space-4);
          }
        }
      `}</style>
    </section>
  );
};
