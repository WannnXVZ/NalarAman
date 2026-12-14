import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="main-footer">
      <div className="container">
        <div className="footer-inner">
          <div className="footer-left">
            <div className="footer-brand-row">
              <span className="footer-brand-name">NalarAman</span>
              <span className="footer-ver">v0.1.0-alpha</span>
            </div>
            <p className="footer-tagline">Kenali Risikonya, Pahami Alasannya. · LKTI 2026</p>
            <p className="footer-meta">
              Pemrosesan teks dan gambar berjalan sementara di memori tanpa penyimpanan pesan permanen.
            </p>
          </div>

          <div className="footer-right">
            <h2 className="footer-heading">Referensi Repositori</h2>
            <ul className="footer-ref-list">
              <li><code>docs/PRD_NalarAman.html</code></li>
              <li><code>docs/api-contract.md</code></li>
              <li><code>docs/design-system.md</code></li>
              <li><code>docs/limitations.md</code></li>
            </ul>
            <p className="footer-stack">FastAPI · React 19 · TypeScript · LIME</p>
          </div>
        </div>
      </div>

      <style>{`
        .main-footer {
          border-top: 1px solid var(--border-card);
          padding: var(--space-8) 0;
          margin-top: var(--space-8);
        }

        .footer-inner {
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          gap: var(--space-6);
        }

        @media (min-width: 768px) {
          .footer-inner {
            flex-direction: row;
            align-items: flex-start;
          }
        }

        .footer-brand-row {
          display: flex;
          align-items: center;
          gap: var(--space-2);
          margin-bottom: 4px;
        }

        .footer-brand-name {
          font-family: var(--font-heading);
          font-weight: 800;
          font-size: 1.05rem;
          color: var(--brand-navy);
        }

        .footer-ver {
          font-family: var(--font-mono);
          font-size: var(--font-xs);
          font-weight: 600;
          color: var(--text-link);
          background: var(--white);
          border: 1px solid var(--border-card);
          padding: 2px 8px;
          border-radius: var(--radius-sm);
        }

        .footer-tagline {
          font-size: 0.8125rem;
          font-weight: 600;
          color: var(--text-primary);
          margin-bottom: 4px;
        }

        .footer-meta {
          font-size: var(--font-xs);
          color: var(--text-secondary);
          max-width: 440px;
          margin: 0;
        }

        .footer-right {
          display: flex;
          flex-direction: column;
          gap: var(--space-2);
        }

        @media (min-width: 768px) {
          .footer-right {
            align-items: flex-end;
            text-align: right;
          }
        }

        .footer-heading {
          font-size: var(--font-xs);
          font-weight: 700;
          color: var(--brand-navy);
          margin: 0;
        }

        .footer-ref-list {
          list-style: none;
          padding: 0;
          margin: 0;
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
        }

        @media (min-width: 768px) {
          .footer-ref-list {
            justify-content: flex-end;
          }
        }

        .footer-ref-list code {
          font-family: var(--font-mono);
          font-size: 0.72rem;
          color: var(--brand-navy);
          background: var(--white);
          border: 1px solid var(--border-card);
          padding: 3px 8px;
          border-radius: var(--radius-sm);
          display: inline-block;
        }

        .footer-stack {
          font-family: var(--font-mono);
          font-size: var(--font-xs);
          color: var(--text-muted);
          margin: 0;
        }

        @media (max-width: 640px) {
          .main-footer {
            padding: var(--space-6) 0;
            margin-top: var(--space-6);
          }
        }
      `}</style>
    </footer>
  );
};
