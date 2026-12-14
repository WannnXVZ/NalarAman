import React, { useState } from 'react';
import type { OcrExtractionData } from '../types/analysis';

interface OcrTextEditorProps {
  ocrResult: OcrExtractionData;
  warnings: string[];
  onConfirmAndAnalyze: (confirmedText: string) => void;
  onReupload: () => void;
  isAnalyzing: boolean;
}

export const OcrTextEditor: React.FC<OcrTextEditorProps> = ({
  ocrResult,
  warnings,
  onConfirmAndAnalyze,
  onReupload,
  isAnalyzing,
}) => {
  const [editedText, setEditedText] = useState<string>(ocrResult.extracted_text);
  const [isCopied, setIsCopied] = useState(false);

  const charCount = editedText.length;
  const wordCount = editedText.trim() ? editedText.trim().split(/\s+/).length : 0;
  const confidencePercent = Math.round(ocrResult.confidence * 100);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(editedText);
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    } catch {
      // Clipboard write unavailable
    }
  };

  return (
    <div className="ocr-editor-wrapper">
      <div className="ocr-header">
        <div className="ocr-title-row">
          <h3 className="ocr-heading">Teks hasil ekstraksi OCR</h3>
          <div className="ocr-meta-chips">
            <span className="ocr-status-chip">Keyakinan OCR: {confidencePercent}%</span>
            <span className="chip-meta">{wordCount} kata</span>
            <span className="chip-meta">{charCount} karakter</span>
          </div>
        </div>
        <p className="ocr-subheading">
          Periksa dan koreksi huruf atau angka yang keliru sebelum menjalankan analisis klasifikasi dan LIME.
        </p>
      </div>

      {warnings && warnings.length > 0 && (
        <div className="ocr-warning-box" role="status">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
            <line x1="12" y1="9" x2="12" y2="13" />
            <line x1="12" y1="17" x2="12.01" y2="17" />
          </svg>
          <div className="warning-text-list">
            {warnings.map((w, idx) => (
              <span key={idx} className="warning-item">
                {w.replace(/\s*\(?PRD[^)]*\)?/gi, '')}
              </span>
            ))}
          </div>
        </div>
      )}

      <div className="editor-container">
        <div className="editor-toolbar">
          <label htmlFor="ocr-text-input" className="editor-label">
            Teks yang akan dianalisis
          </label>
          <button
            type="button"
            className="btn-toolbar"
            onClick={handleCopy}
          >
            {isCopied ? 'Teks Tersalin' : 'Salin Teks'}
          </button>
        </div>

        <textarea
          id="ocr-text-input"
          className="ocr-textarea"
          rows={5}
          value={editedText}
          onChange={(e) => setEditedText(e.target.value)}
          placeholder="Teks hasil pembacaan gambar tampil di sini..."
          disabled={isAnalyzing}
        />
      </div>

      <div className="ocr-actions">
        <button
          type="button"
          className="btn btn-secondary"
          onClick={onReupload}
          disabled={isAnalyzing}
        >
          Unggah Gambar Lain
        </button>
        <button
          type="button"
          className="btn btn-primary"
          onClick={() => onConfirmAndAnalyze(editedText)}
          disabled={isAnalyzing || !editedText.trim()}
        >
          {isAnalyzing ? (
            <>
              <span className="spinner-sm" aria-hidden="true" />
              <span>Menganalisis Pesan...</span>
            </>
          ) : (
            <span>Konfirmasi dan Analisis Pesan</span>
          )}
        </button>
      </div>

      <style>{`
        .ocr-header {
          margin-bottom: var(--space-4);
        }

        .ocr-title-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: var(--space-2);
          margin-bottom: 6px;
        }

        .ocr-heading {
          font-size: var(--font-md);
          font-weight: 700;
          color: var(--brand-navy);
        }

        .ocr-meta-chips {
          display: flex;
          gap: var(--space-2);
          flex-wrap: wrap;
        }

        .ocr-status-chip {
          font-size: var(--font-xs);
          padding: 4px 10px;
          background: var(--risk-low-bg);
          color: var(--risk-low);
          border: 1px solid var(--risk-low-border);
          border-radius: var(--radius-sm);
          font-weight: 700;
        }

        .chip-meta {
          font-size: var(--font-xs);
          padding: 4px 10px;
          background: var(--surface-tint);
          color: var(--text-secondary);
          border: 1px solid var(--border-subtle);
          border-radius: var(--radius-sm);
          font-weight: 600;
        }

        .ocr-subheading {
          font-size: 0.8125rem;
          color: var(--text-secondary);
          margin: 0;
        }

        .ocr-warning-box {
          display: flex;
          align-items: flex-start;
          gap: var(--space-3);
          background: var(--risk-med-bg);
          color: var(--risk-med);
          border: 1px solid var(--risk-med-border);
          border-radius: var(--radius-md);
          padding: var(--space-3) var(--space-4);
          margin-bottom: var(--space-4);
          font-size: 0.8125rem;
          line-height: 1.55;
        }

        .ocr-warning-box svg {
          flex-shrink: 0;
          margin-top: 2px;
        }

        .warning-text-list {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .warning-item {
          font-weight: 500;
        }

        .editor-toolbar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: var(--space-2);
          margin-bottom: var(--space-2);
        }

        .editor-label {
          font-size: var(--font-sm);
          font-weight: 700;
          color: var(--brand-navy);
        }

        .btn-toolbar {
          min-height: 44px;
          background: var(--surface-tint);
          border: 1px solid var(--border-subtle);
          padding: 8px 14px;
          border-radius: var(--radius-md);
          font-size: 0.8125rem;
          font-weight: 600;
          color: var(--text-link);
          transition: background-color var(--transition-fast);
        }

        .btn-toolbar:hover {
          background: var(--surface-tint-strong);
          color: var(--brand-navy);
        }

        .ocr-textarea {
          width: 100%;
          border: 1.5px solid var(--border-input);
          border-radius: var(--radius-md);
          padding: var(--space-4);
          font-family: inherit;
          font-size: 0.95rem;
          line-height: 1.6;
          color: var(--text-primary);
          background: #FAFEFF;
          resize: vertical;
          min-height: 130px;
          transition: border-color var(--transition-fast), background-color var(--transition-fast);
        }

        .ocr-textarea:focus {
          border-color: var(--brand-cobalt);
          background: var(--white);
        }

        .ocr-actions {
          display: flex;
          justify-content: flex-end;
          align-items: center;
          flex-wrap: wrap;
          gap: var(--space-3);
          margin-top: var(--space-5);
          padding-top: var(--space-4);
          border-top: 1px solid var(--surface-tint-strong);
        }

        .spinner-sm {
          width: 15px;
          height: 15px;
          border: 2px solid rgba(255, 255, 255, 0.4);
          border-top-color: var(--white);
          border-radius: 50%;
          animation: spin 0.8s linear infinite;
        }

        @media (max-width: 640px) {
          .ocr-title-row {
            flex-direction: column;
            align-items: flex-start;
          }

          .ocr-textarea {
            font-size: 1rem;
            padding: var(--space-3);
          }

          .ocr-actions {
            flex-direction: column;
            align-items: stretch;
          }

          .ocr-actions .btn {
            width: 100%;
          }
        }
      `}</style>
    </div>
  );
};
