import React from 'react';
import { MAX_TEXT_LENGTH } from '../utils/validators';
import { SAMPLE_PRESETS } from '../api/analyzeApi';

interface TextInputPanelProps {
  text: string;
  onChange: (val: string) => void;
  charCount: number;
  wordCount: number;
  validationError?: string;
  disabled?: boolean;
}

export const TextInputPanel: React.FC<TextInputPanelProps> = ({
  text,
  onChange,
  charCount,
  wordCount,
  validationError,
  disabled = false,
}) => {
  const isOverLimit = charCount > MAX_TEXT_LENGTH;
  const errorId = 'message-input-error';
  const hintId = 'message-input-hint';

  const handlePaste = async () => {
    try {
      const clipText = await navigator.clipboard.readText();
      if (clipText) onChange(clipText);
    } catch {
      // Clipboard access denied; user can paste manually via Ctrl+V
    }
  };

  const handleClear = () => {
    onChange('');
  };

  return (
    <div className="text-input-panel">
      <div className="field-label-row">
        <label htmlFor="message-input" className="field-label">
          Pesan yang diterima
        </label>
        <span id={hintId} className="field-source-hint">
          WhatsApp, SMS, email, DM
        </span>
      </div>

      <textarea
        id="message-input"
        value={text}
        onChange={(e) => onChange(e.target.value)}
        disabled={disabled}
        aria-invalid={Boolean(validationError || isOverLimit)}
        aria-describedby={validationError ? `${hintId} ${errorId}` : hintId}
        placeholder="Tempel isi pesan di sini. Hindari menghapus bagian yang terasa mencurigakan agar konteks tetap utuh..."
        rows={6}
        className={`input-textarea ${validationError ? 'has-error' : ''} ${isOverLimit ? 'over-limit' : ''}`}
      />

      <div className="textarea-meta-row">
        <div className="textarea-actions">
          <button
            type="button"
            className="text-action-btn"
            onClick={handlePaste}
            disabled={disabled}
          >
            Tempel
          </button>
          {text && (
            <button
              type="button"
              className="text-action-btn clear"
              onClick={handleClear}
              disabled={disabled}
            >
              Hapus
            </button>
          )}
        </div>

        <div className={`counter-text ${isOverLimit ? 'limit-exceeded' : ''}`} aria-live="polite">
          <span>{wordCount} kata</span>
          <span aria-hidden="true"> / </span>
          <span>
            {charCount} dari {MAX_TEXT_LENGTH} karakter
          </span>
        </div>
      </div>

      {validationError && (
        <div id={errorId} className="inline-validation-error" role="alert">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="8" x2="12" y2="12" />
            <line x1="12" y1="16" x2="12.01" y2="16" />
          </svg>
          <span>{validationError}</span>
        </div>
      )}

      <div className="presets-section">
        <span className="presets-label">Contoh kasus uji:</span>
        <div className="preset-grid">
          {SAMPLE_PRESETS.map((sample, idx) => (
            <button
              key={idx}
              type="button"
              className="preset-btn"
              onClick={() => onChange(sample.text)}
              disabled={disabled}
            >
              <span className="preset-index" aria-hidden="true">
                {String(idx + 1).padStart(2, '0')}
              </span>
              <span className="preset-title">{sample.title}</span>
            </button>
          ))}
        </div>
      </div>

      <style>{`
        .text-input-panel {
          margin-bottom: var(--space-5);
        }

        .field-label-row {
          display: flex;
          align-items: baseline;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: var(--space-2);
          margin-bottom: var(--space-2);
        }

        .field-label {
          font-size: var(--font-sm);
          font-weight: 700;
          color: var(--brand-navy);
        }

        .field-source-hint {
          font-size: var(--font-xs);
          color: var(--text-muted);
          font-weight: 500;
        }

        .input-textarea {
          width: 100%;
          border: 1.5px solid var(--border-input);
          border-radius: var(--radius-md);
          padding: var(--space-4);
          font-size: 0.95rem;
          line-height: 1.6;
          color: var(--text-primary);
          background: #FAFEFF;
          resize: vertical;
          min-height: 144px;
          transition: border-color var(--transition-fast), background-color var(--transition-fast);
        }

        .input-textarea::placeholder {
          color: var(--text-muted);
        }

        .input-textarea:focus {
          border-color: var(--brand-cobalt);
          background: var(--white);
        }

        .input-textarea.has-error,
        .input-textarea.over-limit {
          border-color: var(--risk-high);
          background: #FEF2F2;
        }

        .textarea-meta-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: var(--space-2);
          margin-top: var(--space-2);
        }

        .textarea-actions {
          display: flex;
          align-items: center;
          gap: var(--space-2);
        }

        .text-action-btn {
          min-height: 44px;
          padding: 8px 12px;
          background: transparent;
          color: var(--text-link);
          font-size: 0.8125rem;
          font-weight: 700;
          border-radius: var(--radius-sm);
          border: 1px solid transparent;
          transition: background-color var(--transition-fast), color var(--transition-fast), border-color var(--transition-fast);
        }

        .text-action-btn:hover:not(:disabled) {
          background: var(--surface-tint);
          border-color: var(--border-subtle);
          color: var(--brand-navy);
        }

        .text-action-btn:active:not(:disabled) {
          background: var(--surface-tint-strong);
        }

        .text-action-btn.clear {
          color: var(--text-secondary);
        }

        .text-action-btn.clear:hover:not(:disabled) {
          background: var(--risk-high-bg);
          color: var(--risk-high);
          border-color: var(--risk-high-border);
        }

        .counter-text {
          font-family: var(--font-mono);
          font-size: var(--font-xs);
          font-weight: 600;
          color: var(--text-muted);
        }

        .counter-text.limit-exceeded {
          color: var(--risk-high);
        }

        .inline-validation-error {
          display: flex;
          align-items: center;
          gap: var(--space-2);
          color: var(--risk-high);
          font-size: 0.8125rem;
          font-weight: 600;
          margin-top: var(--space-2);
        }

        .presets-section {
          margin-top: var(--space-4);
          padding-top: var(--space-4);
          border-top: 1px solid var(--surface-tint-strong);
        }

        .presets-label {
          display: block;
          font-size: var(--font-xs);
          font-weight: 700;
          color: var(--text-muted);
          margin-bottom: var(--space-2);
        }

        .preset-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: var(--space-2);
        }

        @media (min-width: 560px) {
          .preset-grid {
            grid-template-columns: 1fr 1fr;
          }
        }

        .preset-btn {
          min-height: 44px;
          display: flex;
          align-items: center;
          gap: var(--space-2);
          text-align: left;
          background: var(--white);
          border: 1px solid var(--border-input);
          color: var(--text-primary);
          padding: 8px 12px;
          border-radius: var(--radius-md);
          font-size: 0.8125rem;
          font-weight: 600;
          transition: background-color var(--transition-fast), border-color var(--transition-fast), color var(--transition-fast);
        }

        .preset-btn:hover:not(:disabled) {
          background: var(--surface-tint);
          border-color: var(--brand-cobalt);
          color: var(--brand-navy);
        }

        .preset-btn:active:not(:disabled) {
          background: var(--surface-tint-strong);
        }

        .preset-index {
          font-family: var(--font-mono);
          font-size: var(--font-xs);
          font-weight: 700;
          color: var(--text-link);
          flex-shrink: 0;
        }

        .preset-title {
          line-height: 1.3;
        }

        @media (max-width: 640px) {
          .input-textarea {
            font-size: 1rem;
            padding: var(--space-3);
            min-height: 128px;
          }
        }
      `}</style>
    </div>
  );
};
