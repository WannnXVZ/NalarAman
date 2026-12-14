import React, { useState, useEffect, useCallback } from 'react';
import { Header } from '../components/Header';
import { TextInputPanel } from '../components/TextInputPanel';
import { AnalyzeButton } from '../components/AnalyzeButton';
import { LoadingIndicator } from '../components/LoadingIndicator';
import { ErrorBanner } from '../components/ErrorBanner';
import { ClassificationCard } from '../components/ClassificationCard';
import { RiskAssessmentBadge } from '../components/RiskAssessmentBadge';
import { PatternIndicatorList } from '../components/PatternIndicatorList';
import { LimeExplanationPanel } from '../components/LimeExplanationPanel';
import { LimitationNotice } from '../components/LimitationNotice';
import { ImageUploadZone } from '../components/ImageUploadZone';
import { OcrTextEditor } from '../components/OcrTextEditor';
import { Footer } from '../components/Footer';

import type {
  AnalyzeResponse,
  UIState,
  ApiError,
  OcrResponse,
} from '../types/analysis';
import { validateInputText } from '../utils/validators';
import {
  checkBackendHealth,
  analyzeText,
  uploadAndExtractImage,
  ApiException,
} from '../api/analyzeApi';

export const AnalyzePage: React.FC = () => {
  const [inputMode, setInputMode] = useState<'text' | 'screenshot'>('text');

  const [inputText, setInputText] = useState<string>('');
  const [validationError, setValidationError] = useState<string | undefined>();
  const [charCount, setCharCount] = useState<number>(0);
  const [wordCount, setWordCount] = useState<number>(0);

  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [isExtractingOcr, setIsExtractingOcr] = useState<boolean>(false);
  const [ocrData, setOcrData] = useState<OcrResponse | null>(null);

  const [uiState, setUiState] = useState<UIState>('initial');
  const [analysisResult, setAnalysisResult] = useState<AnalyzeResponse | null>(null);
  const [currentError, setCurrentError] = useState<ApiError | Error | null>(null);

  const [backendOnline, setBackendOnline] = useState<boolean | null>(null);
  const [isCheckingHealth, setIsCheckingHealth] = useState<boolean>(false);

  const handleTextChange = (val: string) => {
    setInputText(val);
    const { charCount: chars, wordCount: words } = validateInputText(val);
    setCharCount(chars);
    setWordCount(words);
    if (validationError) {
      setValidationError(undefined);
    }
    if (analysisResult !== null || uiState !== 'initial') {
      setAnalysisResult(null);
      setUiState('initial');
      setCurrentError(null);
    }
  };

  const verifyBackend = useCallback(async () => {
    setIsCheckingHealth(true);
    try {
      const health = await checkBackendHealth();
      setBackendOnline(health.backend_active);
    } catch {
      setBackendOnline(false);
    } finally {
      setIsCheckingHealth(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    checkBackendHealth()
      .then((health) => {
        if (active) setBackendOnline(health.backend_active);
      })
      .catch(() => {
        if (active) setBackendOnline(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const executeAnalysis = useCallback(async (textToAnalyze: string) => {
    const validation = validateInputText(textToAnalyze);
    if (!validation.isValid) {
      setValidationError(validation.errorMessage);
      setUiState('invalid');
      return;
    }

    setValidationError(undefined);
    setUiState('loading');
    setCurrentError(null);

    try {
      const result = await analyzeText(textToAnalyze);
      setAnalysisResult(result);
      setUiState(result.explanation.available ? 'success' : 'lime_unavailable');
      setBackendOnline(true);
    } catch (err) {
      if (err instanceof ApiException) {
        if (err.errorCode === 'NETWORK_ERROR') {
          setBackendOnline(false);
        }
        setUiState(err.errorCode === 'MODEL_UNAVAILABLE' ? 'model_unavailable' : 'error');
        setCurrentError({
          request_status: 'error',
          error_code: err.errorCode,
          message: err.message,
          detail: err.detail,
        });
      } else {
        setUiState('error');
        setCurrentError(err as Error);
      }
    }
  }, []);

  const handleAnalyze = useCallback(() => {
    executeAnalysis(inputText);
  }, [executeAnalysis, inputText]);

  const handleSwitchTab = (newMode: 'text' | 'screenshot') => {
    if (newMode !== inputMode) {
      setInputMode(newMode);
      setInputText('');
      setCharCount(0);
      setWordCount(0);
      setValidationError(undefined);
      setSelectedImage(null);
      setOcrData(null);
      setAnalysisResult(null);
      setUiState('initial');
      setCurrentError(null);
    }
  };

  const handleImageSelected = (file: File) => {
    setSelectedImage(file);
    setInputText('');
    setCharCount(0);
    setWordCount(0);
    setValidationError(undefined);
    setAnalysisResult(null);
    setUiState('initial');
    setCurrentError(null);
    setOcrData(null);
  };

  const handleExtractOcr = async (file: File) => {
    setIsExtractingOcr(true);
    setCurrentError(null);
    setAnalysisResult(null);
    setUiState('initial');

    try {
      const response = await uploadAndExtractImage(file);
      setOcrData(response);
      setInputText(response.ocr_result.extracted_text);
      const validation = validateInputText(response.ocr_result.extracted_text);
      setCharCount(validation.charCount);
      setWordCount(validation.wordCount);
      setBackendOnline(true);
    } catch (err) {
      if (err instanceof ApiException) {
        if (err.errorCode === 'NETWORK_ERROR') {
          setBackendOnline(false);
        }
        setCurrentError({
          request_status: 'error',
          error_code: err.errorCode,
          message: err.message,
          detail: err.detail,
        });
        setUiState(err.errorCode === 'OCR_FAILED' ? 'ocr_failed' : 'error');
      } else {
        setCurrentError(err as Error);
        setUiState('error');
      }
    } finally {
      setIsExtractingOcr(false);
    }
  };

  const handleConfirmOcrAndAnalyze = (confirmedText: string) => {
    setInputText(confirmedText);
    const validation = validateInputText(confirmedText);
    setCharCount(validation.charCount);
    setWordCount(validation.wordCount);
    executeAnalysis(confirmedText);
  };

  const handleClearOcr = () => {
    setSelectedImage(null);
    setOcrData(null);
    setInputText('');
    setCharCount(0);
    setWordCount(0);
    setAnalysisResult(null);
    setUiState('initial');
    setCurrentError(null);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'Enter' && inputMode === 'text') {
        e.preventDefault();
        handleAnalyze();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [inputMode, handleAnalyze]);

  const hasResults = (uiState === 'success' || uiState === 'lime_unavailable') && analysisResult !== null;

  return (
    <div className="analyze-page-root">
      <a href="#main-content" className="skip-link">
        Langsung ke area pemeriksaan
      </a>

      <Header
        backendOnline={backendOnline}
        onRefreshHealth={verifyBackend}
        isCheckingHealth={isCheckingHealth}
      />

      <main id="main-content" className="container main-content-wrap">
        {/* Asymmetric Two-Column Primary Workspace */}
        <section className="workspace-grid" aria-label="Area Input Pemeriksaan Pesan">
          <div className="workspace-card surface-card">
            <div className="workspace-card-head">
              <h2 className="workspace-heading">Mulai pemeriksaan</h2>
              <span className="workspace-tag">Sumber Pesan</span>
            </div>

            <div className="mode-tabs-bar" role="tablist" aria-label="Pilih metode masukan pesan">
              <button
                type="button"
                role="tab"
                id="tab-text"
                aria-selected={inputMode === 'text'}
                aria-controls="panel-text"
                className={`mode-tab-btn ${inputMode === 'text' ? 'active' : ''}`}
                onClick={() => handleSwitchTab('text')}
              >
                Teks Manual
              </button>
              <button
                type="button"
                role="tab"
                id="tab-screenshot"
                aria-selected={inputMode === 'screenshot'}
                aria-controls="panel-screenshot"
                className={`mode-tab-btn ${inputMode === 'screenshot' ? 'active' : ''}`}
                onClick={() => handleSwitchTab('screenshot')}
              >
                Unggah Screenshot (OCR)
              </button>
            </div>

            <div className="workspace-body">
              {inputMode === 'text' && (
                <div id="panel-text" role="tabpanel" aria-labelledby="tab-text">
                  <TextInputPanel
                    text={inputText}
                    onChange={handleTextChange}
                    charCount={charCount}
                    wordCount={wordCount}
                    validationError={validationError}
                    disabled={uiState === 'loading'}
                  />

                  <AnalyzeButton
                    onClick={handleAnalyze}
                    isLoading={uiState === 'loading'}
                    disabled={charCount === 0 || charCount > 2000}
                  />
                </div>
              )}

              {inputMode === 'screenshot' && (
                <div id="panel-screenshot" role="tabpanel" aria-labelledby="tab-screenshot">
                  {!ocrData ? (
                    <ImageUploadZone
                      selectedFile={selectedImage}
                      onImageSelected={handleImageSelected}
                      onExtract={handleExtractOcr}
                      isExtracting={isExtractingOcr}
                      onClear={handleClearOcr}
                    />
                  ) : (
                    <OcrTextEditor
                      ocrResult={ocrData.ocr_result}
                      warnings={ocrData.warnings}
                      onConfirmAndAnalyze={handleConfirmOcrAndAnalyze}
                      onReupload={handleClearOcr}
                      isAnalyzing={uiState === 'loading'}
                    />
                  )}
                </div>
              )}
            </div>
          </div>

          <aside className="companion-card surface-card" aria-labelledby="companion-heading">
            <p className="companion-kicker">Cakupan Analisis</p>
            <h2 id="companion-heading" className="companion-title">
              Dari pesan masuk menjadi pemahaman risiko.
            </h2>
            <p className="companion-intro">
              Setiap pesan melewati tiga lapis pemeriksaan agar hasilnya dapat Anda nilai secara transparan:
            </p>

            <dl className="scope-list">
              <div className="scope-item">
                <dt>Klasifikasi IndoBERT</dt>
                <dd>Membedakan pesan penipuan (Scam), promosi komersial, atau komunikasi normal beserta skor keyakinannya.</dd>
              </div>
              <div className="scope-item">
                <dt>Indikator Social Engineering</dt>
                <dd>Mendeteksi sinyal tekanan waktu, iming-iming hadiah, tautan mencurigakan, atau permintaan kredensial.</dd>
              </div>
              <div className="scope-item">
                <dt>Transparansi Bobot Kata (LIME)</dt>
                <dd>Menampilkan kata spesifik yang mendorong atau menurunkan skor penipuan pada prediksi model.</dd>
              </div>
            </dl>

            <div className="companion-privacy-box">
              Teks dan gambar diproses sementara di memori untuk keperluan analisis dan tidak disimpan secara permanen di server.
            </div>
          </aside>
        </section>

        {/* Loading State */}
        {uiState === 'loading' && <LoadingIndicator />}

        {/* Error Banner */}
        {(uiState === 'error' || uiState === 'model_unavailable' || uiState === 'ocr_failed') && (
          <ErrorBanner
            error={currentError}
            onRetry={inputMode === 'text' ? handleAnalyze : () => selectedImage && handleExtractOcr(selectedImage)}
          />
        )}

        {/* Analysis Results: Deep Navy Verdict Banner -> Risk + Patterns -> LIME -> Limitation */}
        {hasResults && analysisResult && (
          <section className="results-section animate-fade-in" aria-labelledby="results-section-heading">
            <div className="results-header">
              <p className="results-kicker">Interpretasi Model</p>
              <h2 id="results-section-heading" className="results-heading">
                Hasil analisis pesan
              </h2>
              <p className="results-sub">
                Ringkasan klasifikasi, penilaian risiko, pola manipulasi, dan kata pemicu prediksi.
              </p>
            </div>

            <ClassificationCard classification={analysisResult.classification} />

            <div className="results-grid-mid">
              <RiskAssessmentBadge assessment={analysisResult.risk_assessment} />
              <PatternIndicatorList indicators={analysisResult.social_engineering_indicators} />
            </div>

            <LimeExplanationPanel explanation={analysisResult.explanation} />

            <LimitationNotice warnings={analysisResult.warnings} />
          </section>
        )}

        {/* Initial Empty State Bar */}
        {uiState === 'initial' && !hasResults && (
          <section className="idle-guidance-bar surface-card" aria-label="Status awal pemeriksaan">
            <p className="idle-guidance-text">
              <strong>Belum ada pesan yang diperiksa.</strong> Tempel pesan pada kolom di atas atau pilih salah satu contoh kasus uji untuk memulai analisis.
            </p>
          </section>
        )}
      </main>

      <Footer />

      <style>{`
        .analyze-page-root {
          min-height: 100dvh;
          display: flex;
          flex-direction: column;
        }

        .main-content-wrap {
          flex: 1;
        }

        .workspace-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: var(--space-5);
          margin-bottom: var(--space-6);
          align-items: start;
        }

        @media (min-width: 960px) {
          .workspace-grid {
            grid-template-columns: 1.65fr 1fr;
            gap: var(--space-6);
          }
        }

        .workspace-card {
          box-shadow: var(--shadow-workspace);
          padding: var(--space-6);
        }

        .workspace-card-head {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: var(--space-2);
          margin-bottom: var(--space-3);
        }

        .workspace-heading {
          font-size: 1.15rem;
          font-weight: 800;
          color: var(--brand-navy);
        }

        .workspace-tag {
          font-size: var(--font-xs);
          font-weight: 700;
          color: var(--text-link);
          background: var(--surface-tint);
          border: 1px solid var(--border-subtle);
          padding: 4px 10px;
          border-radius: var(--radius-sm);
        }

        .mode-tabs-bar {
          display: flex;
          gap: var(--space-2);
          border-bottom: 1.5px solid var(--surface-tint-strong);
          margin-bottom: var(--space-5);
        }

        .mode-tab-btn {
          min-height: 44px;
          padding: 10px 14px;
          background: transparent;
          color: var(--text-secondary);
          font-size: var(--font-sm);
          font-weight: 600;
          border-bottom: 2.5px solid transparent;
          margin-bottom: -1.5px;
          transition: color var(--transition-fast), border-color var(--transition-fast), background-color var(--transition-fast);
        }

        .mode-tab-btn:hover:not(.active) {
          color: var(--brand-navy);
          background: var(--surface-tint);
          border-radius: var(--radius-sm) var(--radius-sm) 0 0;
        }

        .mode-tab-btn.active {
          color: var(--brand-navy);
          border-bottom-color: var(--brand-cobalt);
          font-weight: 700;
        }

        .companion-card {
          padding: var(--space-6);
        }

        .companion-kicker {
          font-size: var(--font-xs);
          font-weight: 700;
          color: var(--text-link);
          margin-bottom: var(--space-1);
        }

        .companion-title {
          font-size: 1.15rem;
          font-weight: 800;
          color: var(--brand-navy);
          margin-bottom: var(--space-2);
        }

        .companion-intro {
          font-size: 0.8125rem;
          color: var(--text-secondary);
          line-height: 1.55;
          margin-bottom: var(--space-4);
        }

        .scope-list {
          display: flex;
          flex-direction: column;
          gap: var(--space-3);
          margin-bottom: var(--space-5);
        }

        .scope-item {
          padding-top: var(--space-3);
          border-top: 1px solid var(--surface-tint-strong);
        }

        .scope-item:first-child {
          padding-top: 0;
          border-top: none;
        }

        .scope-item dt {
          font-size: var(--font-sm);
          font-weight: 700;
          color: var(--brand-navy);
          margin-bottom: 2px;
        }

        .scope-item dd {
          font-size: 0.8125rem;
          color: var(--text-secondary);
          line-height: 1.5;
          margin: 0;
        }

        .companion-privacy-box {
          background: var(--surface-tint);
          border: 1px solid var(--border-subtle);
          border-radius: var(--radius-md);
          padding: var(--space-3) var(--space-4);
          font-size: var(--font-xs);
          color: var(--text-secondary);
          line-height: 1.55;
        }

        .results-section {
          margin-top: var(--space-8);
          margin-bottom: var(--space-8);
        }

        .results-header {
          margin-bottom: var(--space-5);
        }

        .results-kicker {
          font-size: var(--font-xs);
          font-weight: 700;
          color: var(--text-link);
          margin-bottom: 2px;
        }

        .results-heading {
          font-size: clamp(1.3rem, 2.5vw, 1.6rem);
          font-weight: 800;
          color: var(--brand-navy);
          margin-bottom: 4px;
        }

        .results-sub {
          font-size: var(--font-sm);
          color: var(--text-secondary);
          margin: 0;
        }

        .results-grid-mid {
          display: grid;
          grid-template-columns: 1fr;
          gap: var(--space-5);
          margin-bottom: var(--space-5);
        }

        @media (min-width: 800px) {
          .results-grid-mid {
            grid-template-columns: 1fr 1fr;
          }
        }

        .idle-guidance-bar {
          padding: var(--space-4) var(--space-5);
          margin-bottom: var(--space-6);
        }

        .idle-guidance-text {
          font-size: var(--font-sm);
          color: var(--text-secondary);
          margin: 0;
          line-height: 1.55;
        }

        .idle-guidance-text strong {
          color: var(--brand-navy);
        }

        @media (max-width: 640px) {
          .workspace-card,
          .companion-card {
            padding: var(--space-4);
          }

          .mode-tabs-bar {
            gap: 4px;
          }

          .mode-tab-btn {
            flex: 1;
            text-align: center;
            padding: 10px 8px;
            font-size: 0.8125rem;
          }
        }
      `}</style>
    </div>
  );
};
