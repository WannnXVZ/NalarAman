import type { AnalyzeResponse, HealthResponse, ApiError } from '../types/analysis';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000';

export class ApiException extends Error {
  errorCode: ApiError['error_code'];
  detail?: unknown;

  constructor(message: string, errorCode: ApiError['error_code'] = 'INTERNAL_ERROR', detail?: unknown) {
    super(message);
    this.name = 'ApiException';
    this.errorCode = errorCode;
    this.detail = detail;
  }
}

/**
 * Memeriksa status kesehatan backend FastAPI dan komponen model
 */
export async function checkBackendHealth(): Promise<HealthResponse> {
  try {
    const response = await fetch(`${API_BASE_URL}/api/v1/health`, {
      method: 'GET',
      headers: { 'Accept': 'application/json' },
      signal: AbortSignal.timeout(4000),
    });

    if (!response.ok) {
      throw new ApiException(`Health check gagal dengan status ${response.status}`, 'NETWORK_ERROR');
    }

    return await response.json();
  } catch (error) {
    if (error instanceof ApiException) throw error;
    throw new ApiException('Koneksi ke backend FastAPI tidak tersedia.', 'NETWORK_ERROR', error);
  }
}

/**
 * Mengirim permintaan analisis teks ke backend
 */
export async function analyzeText(text: string): Promise<AnalyzeResponse> {
  try {
    const response = await fetch(`${API_BASE_URL}/api/v1/analyze`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
      body: JSON.stringify({ text }),
      signal: AbortSignal.timeout(15000),
    });

    const data = await response.json().catch(() => null);

    if (!response.ok) {
      const errorCode = data?.error_code || (response.status === 503 ? 'MODEL_UNAVAILABLE' : 'INTERNAL_ERROR');
      const message = data?.message || `Gagal menganalisis pesan (HTTP ${response.status})`;
      throw new ApiException(message, errorCode, data?.detail);
    }

    return data as AnalyzeResponse;
  } catch (error) {
    if (error instanceof ApiException) throw error;
    if (error instanceof DOMException && error.name === 'TimeoutError') {
      throw new ApiException('Waktu pemrosesan analisis habis (timeout 15 detik).', 'NETWORK_ERROR');
    }
    throw new ApiException('Tidak dapat terhubung ke server backend. Pastikan layanan backend FastAPI sedang aktif.', 'NETWORK_ERROR', error);
  }
}

/**
 * Contoh kasus uji siap klik untuk mempercepat uji coba analisis pesan
 */
export const SAMPLE_PRESETS = [
  {
    title: 'Penipuan Hadiah & Undian',
    tag: 'Scam Tinggi',
    text: 'Selamat! No WhatsApp Anda memenangkan GEBYAR UNDIAN Rp 50.000.000 dari BRImo. Segera klaim dana Anda dalam batas waktu 1 jam sebelum hangus melalui link: http://hadiah-brimo-klaim2026.xyz/dana',
  },
  {
    title: 'Modus Undangan Pernikahan APK',
    tag: 'Scam Tinggi',
    text: 'Kepada Bpk/Ibu, kami mengundang Anda ke resepsi pernikahan kami. Mohon instal dan buka surat undangan digital di tautan berkas berikut: Undangan_Resepsi_Vip.apk. Mohon konfirmasi kehadirannya ya.',
  },
  {
    title: 'Promosi E-commerce Resmi',
    tag: 'Promosi',
    text: 'Flash Sale Tokopedia! Diskon gadget hingga 70% hanya hari ini mulai pukul 12.00 WIB. Dapatkan cashback ekstra dengan belanja di aplikasi resmi Tokopedia sekarang. S&K berlaku.',
  },
  {
    title: 'Pesan Keluarga / Normal',
    tag: 'Normal',
    text: 'Halo Budi, besok acara arisan keluarga jam 10 pagi di rumah Tante Rini ya. Jangan lupa bawa titipan buku kemarin. Terima kasih.',
  },
];

/**
 * Mengunggah file screenshot chat dan mengekstrak teks via RapidOCR
 */
export async function uploadAndExtractImage(file: File): Promise<import('../types/analysis').OcrResponse> {
  const formData = new FormData();
  formData.append('file', file);

  try {
    const response = await fetch(`${API_BASE_URL}/api/v1/analyze-image`, {
      method: 'POST',
      body: formData,
      signal: AbortSignal.timeout(15000), // Batas waktu 15 detik untuk OCR
    });

    if (!response.ok) {
      let errJson: any = null;
      try {
        errJson = await response.json();
      } catch {
        // Abaikan parse error
      }
      const message = errJson?.message || `Ekstraksi OCR gagal (${response.status})`;
      const errorCode = errJson?.error_code || (response.status === 422 ? 'OCR_FAILED' : 'INTERNAL_ERROR');
      throw new ApiException(message, errorCode, errJson?.detail);
    }

    return await response.json();
  } catch (error) {
    if (error instanceof ApiException) throw error;
    if (error instanceof DOMException && error.name === 'TimeoutError') {
      throw new ApiException('Waktu pemrosesan OCR gambar habis (timeout 15 detik).', 'NETWORK_ERROR');
    }
    throw new ApiException('Gagal menghubungi endpoint OCR backend.', 'NETWORK_ERROR', error);
  }
}

