import React from 'react';

interface AnalyzeButtonProps {
  onClick: () => void;
  isLoading: boolean;
  disabled: boolean;
}

export const AnalyzeButton: React.FC<AnalyzeButtonProps> = ({
  onClick,
  isLoading,
  disabled,
}) => {
  return (
    <div className="analyze-button-container">
      <span className="shortcut-hint">
        Pintasan: <kbd>Ctrl</kbd> + <kbd>Enter</kbd>
      </span>

      <button
        type="button"
        id="btn-analyze"
        onClick={onClick}
        disabled={disabled || isLoading}
        className={`btn-analyze-primary ${isLoading ? 'is-loading' : ''}`}
      >
        {isLoading ? (
          <>
            <span className="spinner-icon" aria-hidden="true" />
            <span>Menganalisis Pesan...</span>
          </>
        ) : (
          <span>Periksa Pesan Sekarang</span>
        )}
      </button>

      <style>{`
        .analyze-button-container {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: var(--space-3);
          padding-top: var(--space-2);
        }

        .shortcut-hint {
          font-size: var(--font-xs);
          color: var(--text-muted);
          font-weight: 500;
        }

        .shortcut-hint kbd {
          background: var(--surface-tint);
          border: 1px solid var(--border-subtle);
          border-radius: 4px;
          padding: 2px 6px;
          font-size: 0.7rem;
          font-family: var(--font-mono);
          color: var(--brand-navy);
        }

        .btn-analyze-primary {
          min-height: 46px;
          min-width: 210px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: var(--space-2);
          background: var(--brand-cobalt);
          color: var(--white);
          font-weight: 700;
          font-size: var(--font-sm);
          padding: 11px 22px;
          border-radius: var(--radius-md);
          border: 1px solid var(--brand-cobalt);
          transition: background-color var(--transition-fast), border-color var(--transition-fast);
        }

        .btn-analyze-primary:hover:not(:disabled) {
          background: var(--brand-cobalt-hover);
          border-color: var(--brand-cobalt-hover);
        }

        .btn-analyze-primary:active:not(:disabled) {
          background: var(--brand-cobalt-active);
          border-color: var(--brand-cobalt-active);
        }

        .btn-analyze-primary:disabled {
          background: #DCECF2;
          color: var(--text-secondary);
          border-color: var(--border-subtle);
          cursor: not-allowed;
        }

        .btn-analyze-primary.is-loading {
          background: var(--brand-cobalt);
          color: var(--white);
          border-color: var(--brand-cobalt);
          cursor: wait;
        }

        .spinner-icon {
          width: 16px;
          height: 16px;
          border: 2.5px solid rgba(255, 255, 255, 0.35);
          border-top-color: var(--white);
          border-radius: 50%;
          animation: spin 0.8s linear infinite;
        }

        @media (max-width: 640px) {
          .analyze-button-container {
            flex-direction: column;
            align-items: stretch;
          }

          .shortcut-hint {
            display: none;
          }

          .btn-analyze-primary {
            width: 100%;
            min-width: 0;
          }
        }
      `}</style>
    </div>
  );
};
