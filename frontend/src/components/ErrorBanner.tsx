import React from 'react';
import type { ApiError } from '../types/analysis';

interface ErrorBannerProps {
  error: ApiError | Error | null;
  onRetry: () => void;
}

export const ErrorBanner: React.FC<ErrorBannerProps> = ({ error, onRetry }) => {
  if (!error) return null;

  const isModelUnavailable = (error as ApiError).error_code === 'MODEL_UNAVAILABLE';
  const isNetworkError = (error as ApiError).error_code === 'NETWORK_ERROR';

  return (
    <section className="error-banner-card surface-card animate-fade-in" role="alert">
      <div className="error-icon-box" aria-hidden="true">
        {isModelUnavailable ? (
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
            <path d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
        ) : (
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
            <circle cx="12" cy="12" r="10" />
            <line x1="15" y1="9" x2="9" y2="15" />
            <line x1="9" y1="9" x2="15" y2="15" />
          </svg>
        )}
      </div>

      <div className="error-content">
        <h2 className="error-title">
          {isModelUnavailable
            ? 'Model Klasifikasi Belum Siap'
            : isNetworkError
            ? 'Tidak Dapat Terhubung ke Server Backend'
            : 'Pemrosesan Gagal Dijalankan'}
        </h2>
        <p className="error-message">
          {error.message || 'Gagal menghubungi server. Pastikan layanan backend FastAPI sedang berjalan.'}
        </p>

        <div className="error-actions">
          <button type="button" className="btn-error-retry" onClick={onRetry}>
            Coba Ulangi
          </button>
        </div>
      </div>

      <style>{`
        .error-banner-card {
          display: flex;
          align-items: flex-start;
          gap: var(--space-4);
          background: var(--white);
          border: 1.5px solid var(--risk-high-border);
          padding: var(--space-5);
          margin-bottom: var(--space-6);
        }

        .error-icon-box {
          color: var(--risk-high);
          background: var(--risk-high-bg);
          border-radius: var(--radius-md);
          padding: var(--space-2);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .error-content {
          flex: 1;
          min-width: 0;
        }

        .error-title {
          font-size: 1rem;
          font-weight: 800;
          color: #991B1B;
          margin-bottom: 4px;
        }

        .error-message {
          font-size: var(--font-sm);
          color: var(--text-secondary);
          line-height: 1.55;
          margin-bottom: var(--space-4);
        }

        .error-actions {
          display: flex;
          flex-wrap: wrap;
          gap: var(--space-2);
        }

        .btn-error-retry {
          min-height: 44px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          background: var(--risk-high);
          color: var(--white);
          font-size: 0.8125rem;
          font-weight: 700;
          padding: 8px 18px;
          border-radius: var(--radius-md);
          border: 1px solid var(--risk-high);
          transition: background-color var(--transition-fast);
        }

        .btn-error-retry:hover {
          background: #991B1B;
        }

        .btn-error-retry:active {
          background: #7F1D1D;
        }

        @media (max-width: 640px) {
          .error-banner-card {
            flex-direction: column;
            padding: var(--space-4);
            gap: var(--space-3);
          }

          .btn-error-retry {
            width: 100%;
          }
        }
      `}</style>
    </section>
  );
};
