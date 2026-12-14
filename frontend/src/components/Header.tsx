import React from 'react';

interface HeaderProps {
  backendOnline: boolean | null;
  onRefreshHealth: () => void;
  isCheckingHealth: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  backendOnline,
  onRefreshHealth,
  isCheckingHealth,
}) => {
  const statusState = isCheckingHealth
    ? 'checking'
    : backendOnline === true
    ? 'online'
    : backendOnline === false
    ? 'offline'
    : 'checking';

  const statusText = isCheckingHealth
    ? 'Memeriksa koneksi...'
    : backendOnline === true
    ? 'API Backend Aktif'
    : backendOnline === false
    ? 'API Backend Offline'
    : 'Memeriksa koneksi...';

  return (
    <header className="site-header">
      <div className="container">
        <div className="top-bar">
          <div className="brand-logo">
            <div className="logo-mark" aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                <path d="m9 12 2 2 4-4" />
              </svg>
            </div>
            <div className="brand-text">
              <span className="brand-name">NalarAman</span>
              <span className="brand-tag">Prototipe Riset XAI</span>
            </div>
          </div>

          <button
            type="button"
            onClick={onRefreshHealth}
            disabled={isCheckingHealth}
            className={`status-pill ${statusState}`}
            aria-label={`Status koneksi server: ${statusText}. Klik untuk periksa ulang.`}
          >
            <span className="status-dot" aria-hidden="true" />
            <span className="status-label">{statusText}</span>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true" className={isCheckingHealth ? 'spin-icon' : ''}>
              <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" />
              <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" />
              <path d="M21 3v5h-5" />
            </svg>
          </button>
        </div>

        <div className="hero-grid">
          <div className="hero-main">
            <p className="hero-kicker">Ruang Pemeriksaan Pesan Digital · Explainable AI</p>
            <h1 className="hero-title">
              Kenali Risikonya,
              <br />
              Pahami Alasannya.
            </h1>
            <p className="hero-description">
              Periksa pesan teks atau tangkapan layar berbahasa Indonesia untuk mengenali indikasi penipuan, pola manipulasi psikologis, dan kata pemicu prediksi melalui LIME.
            </p>
          </div>

          <aside className="hero-note" aria-label="Catatan peran sistem">
            <p className="hero-note-title">Keputusan tetap di tangan Anda.</p>
            <p className="hero-note-body">
              NalarAman adalah alat bantu analisis. Selalu verifikasi informasi sensitif melalui kanal resmi sebelum mengambil tindakan.
            </p>
          </aside>
        </div>
      </div>

      <style>{`
        .site-header {
          padding: var(--space-5) 0 var(--space-8);
        }

        .top-bar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: var(--space-3);
          padding-bottom: var(--space-8);
        }

        .brand-logo {
          display: flex;
          align-items: center;
          gap: var(--space-3);
        }

        .logo-mark {
          width: 38px;
          height: 38px;
          border-radius: var(--radius-md);
          background: var(--brand-navy);
          color: var(--white);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .brand-text {
          display: flex;
          flex-direction: column;
          gap: 1px;
        }

        .brand-name {
          font-family: var(--font-heading);
          font-weight: 800;
          font-size: 1.15rem;
          letter-spacing: -0.02em;
          color: var(--brand-navy);
          line-height: 1.15;
        }

        .brand-tag {
          font-size: var(--font-xs);
          font-weight: 600;
          color: var(--text-muted);
        }

        .status-pill {
          display: inline-flex;
          align-items: center;
          gap: var(--space-2);
          min-height: 44px;
          padding: 8px 16px;
          border-radius: var(--radius-full);
          font-size: 0.8125rem;
          font-weight: 600;
          background: var(--white);
          color: var(--text-primary);
          border: 1px solid var(--border-card);
          box-shadow: var(--shadow-card);
          transition: background-color var(--transition-fast), border-color var(--transition-fast);
        }

        .status-pill:hover:not(:disabled) {
          background: var(--surface-tint);
          border-color: var(--brand-cobalt);
        }

        .status-pill:active:not(:disabled) {
          background: var(--surface-tint-strong);
        }

        .status-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          flex-shrink: 0;
        }

        .status-pill.online .status-dot {
          background: var(--risk-low);
        }

        .status-pill.offline .status-dot {
          background: var(--risk-high);
        }

        .status-pill.checking .status-dot {
          background: var(--risk-med);
        }

        .spin-icon {
          animation: spin 1s linear infinite;
        }

        .hero-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: var(--space-6);
          align-items: end;
        }

        @media (min-width: 860px) {
          .hero-grid {
            grid-template-columns: 1.6fr 1fr;
            gap: var(--space-10);
          }
        }

        .hero-kicker {
          font-size: 0.8125rem;
          font-weight: 700;
          color: var(--text-link);
          margin-bottom: var(--space-2);
        }

        .hero-title {
          font-size: clamp(1.85rem, 4.2vw, 2.75rem);
          font-weight: 800;
          color: var(--brand-navy);
          line-height: 1.14;
          margin-bottom: var(--space-4);
        }

        .hero-description {
          font-size: clamp(0.9375rem, 1.8vw, 1.025rem);
          color: var(--text-secondary);
          line-height: 1.65;
          max-width: 600px;
          margin: 0;
        }

        .hero-note {
          border-left: 2.5px solid var(--brand-cyan);
          padding: var(--space-1) 0 var(--space-1) var(--space-4);
        }

        .hero-note-title {
          font-size: var(--font-sm);
          font-weight: 700;
          color: var(--brand-navy);
          margin-bottom: 4px;
        }

        .hero-note-body {
          font-size: 0.8125rem;
          color: var(--text-secondary);
          line-height: 1.55;
          margin: 0;
        }

        @media (max-width: 640px) {
          .site-header {
            padding: var(--space-4) 0 var(--space-6);
          }

          .top-bar {
            padding-bottom: var(--space-5);
          }

          .status-pill {
            font-size: 0.75rem;
            padding: 8px 12px;
          }
        }
      `}</style>
    </header>
  );
};
