import React, { useState, useRef } from 'react';

interface ImageUploadZoneProps {
  onImageSelected: (file: File) => void;
  onExtract: (file: File) => void;
  isExtracting: boolean;
  selectedFile: File | null;
  onClear: () => void;
}

export const ImageUploadZone: React.FC<ImageUploadZoneProps> = ({
  onImageSelected,
  onExtract,
  isExtracting,
  selectedFile,
  onClear,
}) => {
  const [isDragOver, setIsDragOver] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const MAX_SIZE_MB = 5;
  const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp'];

  const handleFile = (file: File) => {
    setErrorMessage(null);

    if (!ALLOWED_TYPES.includes(file.type)) {
      setErrorMessage('Format berkas tidak didukung. Pilih gambar berformat JPG, PNG, atau WebP.');
      return;
    }

    if (file.size > MAX_SIZE_MB * 1024 * 1024) {
      setErrorMessage(`Ukuran gambar terlalu besar (${(file.size / 1024 / 1024).toFixed(1)} MB). Batas maksimum adalah 5 MB.`);
      return;
    }

    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
    }
    const url = URL.createObjectURL(file);
    setPreviewUrl(url);
    onImageSelected(file);
  };

  const handleDrop = (e: React.DragEvent<HTMLElement>) => {
    e.preventDefault();
    setIsDragOver(false);

    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleDragOver = (e: React.DragEvent<HTMLElement>) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = () => {
    setIsDragOver(false);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      handleFile(e.target.files[0]);
    }
  };

  const handleClear = () => {
    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
    }
    setPreviewUrl(null);
    setErrorMessage(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
    onClear();
  };

  return (
    <div className="image-upload-wrapper">
      <div className="upload-header">
        <h3 className="upload-title">Ekstraksi teks dari tangkapan layar (OCR)</h3>
        <p className="upload-desc">
          Unggah tangkapan layar percakapan WhatsApp, SMS, atau bukti transaksi. Mesin OCR (RapidOCR) akan membaca teksnya agar dapat Anda periksa sebelum dianalisis.
        </p>
      </div>

      {errorMessage && (
        <div className="error-alert" role="alert">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="8" x2="12" y2="12" />
            <line x1="12" y1="16" x2="12.01" y2="16" />
          </svg>
          <span>{errorMessage}</span>
        </div>
      )}

      {!selectedFile ? (
        <div className="dropzone-outer">
          <input
            ref={fileInputRef}
            id="ocr-file-input"
            type="file"
            accept="image/png,image/jpeg,image/webp"
            className="sr-only"
            onChange={handleInputChange}
          />
          <button
            type="button"
            className={`dropzone ${isDragOver ? 'drag-over' : ''}`}
            onDrop={handleDrop}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onClick={() => fileInputRef.current?.click()}
          >
            <span className="dropzone-icon" aria-hidden="true">
              <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="17 8 12 3 7 8" />
                <line x1="12" y1="3" x2="12" y2="15" />
              </svg>
            </span>
            <span className="dropzone-text">
              <strong>Pilih berkas gambar</strong> atau seret tangkapan layar ke area ini
            </span>
            <span className="dropzone-hint">Format PNG, JPG, atau WebP (maksimum 5 MB)</span>
          </button>
        </div>
      ) : (
        <div className="preview-container">
          <div className="preview-card">
            {previewUrl && (
              <img
                src={previewUrl}
                alt={`Pratinjau tangkapan layar ${selectedFile.name}`}
                width={110}
                height={110}
                className="preview-image"
              />
            )}
            <div className="preview-info">
              <div className="file-meta">
                <span className="file-name">{selectedFile.name}</span>
                <span className="file-size">{(selectedFile.size / 1024).toFixed(1)} KB</span>
              </div>
              <div className="preview-actions">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={handleClear}
                  disabled={isExtracting}
                >
                  Ganti Gambar
                </button>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => onExtract(selectedFile)}
                  disabled={isExtracting}
                >
                  {isExtracting ? (
                    <>
                      <span className="spinner-sm" aria-hidden="true" />
                      <span>Mengekstrak Teks...</span>
                    </>
                  ) : (
                    <span>Ekstrak Teks via OCR</span>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="privacy-callout">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
          <path d="M7 11V7a5 5 0 0 1 10 0v4" />
        </svg>
        <span>
          <strong>Penanganan Privasi:</strong> Gambar diproses sementara di memori untuk pembacaan teks OCR dan tidak disimpan secara permanen di server.
        </span>
      </div>

      <style>{`
        .upload-header {
          margin-bottom: var(--space-4);
        }

        .upload-title {
          font-size: var(--font-md);
          font-weight: 700;
          color: var(--brand-navy);
          margin-bottom: 4px;
        }

        .upload-desc {
          font-size: 0.8125rem;
          color: var(--text-secondary);
          margin: 0;
        }

        .dropzone {
          width: 100%;
          border: 2px dashed var(--border-input);
          border-radius: var(--radius-lg);
          padding: var(--space-8) var(--space-4);
          text-align: center;
          background: #FAFEFF;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: var(--space-2);
          transition: border-color var(--transition-fast), background-color var(--transition-fast);
        }

        .dropzone:hover,
        .dropzone.drag-over {
          border-color: var(--brand-cobalt);
          background: var(--surface-tint);
        }

        .dropzone:active {
          background: var(--surface-tint-strong);
        }

        .dropzone-icon {
          color: var(--brand-cobalt);
          margin-bottom: var(--space-1);
          display: inline-flex;
        }

        .dropzone-text {
          font-size: var(--font-sm);
          color: var(--text-primary);
        }

        .dropzone-hint {
          font-size: var(--font-xs);
          color: var(--text-muted);
        }

        .preview-container {
          margin-bottom: var(--space-3);
        }

        .preview-card {
          display: flex;
          gap: var(--space-4);
          align-items: center;
          padding: var(--space-4);
          border: 1px solid var(--border-subtle);
          border-radius: var(--radius-md);
          background: var(--surface-tint);
        }

        .preview-image {
          width: 110px;
          height: 110px;
          object-fit: cover;
          border-radius: var(--radius-sm);
          border: 1px solid var(--border-card);
          flex-shrink: 0;
        }

        .preview-info {
          flex: 1;
          min-width: 0;
          display: flex;
          flex-direction: column;
          gap: var(--space-3);
        }

        .file-meta {
          display: flex;
          flex-direction: column;
          gap: 2px;
        }

        .file-name {
          font-weight: 600;
          color: var(--text-primary);
          font-size: var(--font-sm);
          word-break: break-all;
        }

        .file-size {
          font-size: var(--font-xs);
          color: var(--text-muted);
        }

        .preview-actions {
          display: flex;
          flex-wrap: wrap;
          gap: var(--space-3);
          align-items: center;
        }

        .error-alert {
          display: flex;
          align-items: center;
          gap: var(--space-2);
          padding: var(--space-3) var(--space-4);
          background: var(--risk-high-bg);
          color: var(--risk-high);
          border: 1px solid var(--risk-high-border);
          border-radius: var(--radius-md);
          font-size: 0.8125rem;
          font-weight: 600;
          margin-bottom: var(--space-3);
        }

        .privacy-callout {
          display: flex;
          align-items: flex-start;
          gap: var(--space-2);
          margin-top: var(--space-4);
          padding: var(--space-3) var(--space-4);
          background: var(--surface-tint);
          border: 1px solid var(--border-subtle);
          border-radius: var(--radius-md);
          font-size: var(--font-xs);
          color: var(--text-secondary);
          line-height: 1.5;
        }

        .privacy-callout svg {
          flex-shrink: 0;
          margin-top: 2px;
          color: var(--brand-cobalt);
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
          .dropzone {
            padding: var(--space-6) var(--space-3);
          }

          .preview-card {
            flex-direction: column;
            align-items: stretch;
          }

          .preview-image {
            width: 100%;
            height: 160px;
          }

          .preview-actions {
            flex-direction: column;
            align-items: stretch;
          }

          .preview-actions .btn {
            width: 100%;
          }
        }
      `}</style>
    </div>
  );
};
