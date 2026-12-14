# NalarAman

> *"Kenali Risikonya, Pahami Alasannya."*  
> **Platform Deteksi Penipuan Digital Berbasis Explainable AI (LIME)**

---

## Ringkasan Proyek

NalarAman adalah prototipe penelitian berbentuk aplikasi web berbahasa Indonesia untuk membantu masyarakat memeriksa potensi penipuan (*scam*) dan manipulasi psikologis (*social engineering*) pada pesan digital.

Berbeda dari detektor kotak hitam yang hanya mengeluarkan label aman atau bahaya, NalarAman menggabungkan klasifikasi model **IndoBERT**, deteksi pola *social engineering*, dan visualisasi bobot kata berbasis **LIME (Local Interpretable Model-agnostic Explanations)** agar pengguna dapat melihat alasan di balik setiap hasil prediksi sebelum mengambil tindakan.

---

## Tampilan Antarmuka

### Ruang Pemeriksaan Pesan (Teks Manual & Unggah Screenshot OCR)

![Tampilan Ruang Pemeriksaan Pesan NalarAman](docs/screenshots/ui-workspace.png)

### Hasil Analisis (Klasifikasi, Tingkat Risiko, dan Pola Social Engineering)

![Tampilan Hasil Analisis NalarAman](docs/screenshots/ui-analysis-result.png)

### Diagram Explainable AI (LIME) & Catatan Batasan Sistem

![Tampilan Diagram Bobot Kata LIME NalarAman](docs/screenshots/ui-lime-diagram.png)

---

## Fitur Utama

- **Pemeriksaan Teks Manual:** Kolom masukan pesan (WhatsApp, SMS, email, DM media sosial) sepanjang 5 hingga 2.000 karakter, lengkap dengan tombol Tempel/Hapus, penghitung kata dan karakter real-time, pintasan `Ctrl + Enter`, serta 4 tombol contoh kasus uji cepat.
- **Ekstraksi Screenshot via OCR:** Unggah gambar percakapan (PNG, JPG, WebP maks. 5 MB) melalui klik atau *drag-and-drop*, pratinjau berkas, ekstraksi teks menggunakan **RapidOCR**, dan editor koreksi teks sebelum analisis dijalankan.
- **Klasifikasi Pesan & Penilaian Risiko:** Menampilkan kelas prediksi (`Scam`, `Promosi`, atau `Normal`), skor keyakinan model, level risiko (`Risiko Tinggi`, `Risiko Sedang`, `Risiko Rendah`) dengan pembeda bentuk dan warna, dasar penilaian, serta langkah saran tindakan.
- **Transparansi Explainable AI (LIME):** Grafik batang horizontal yang menampilkan kata pemicu risiko (bobot positif) dan kata yang menurunkan risiko (bobot negatif) beserta waktu komputasi.
- **Deteksi Indikator Social Engineering:** Daftar pola manipulasi psikologis yang terdeteksi (seperti tekanan urgensi, iming-iming hadiah, atau tautan mencurigakan) beserta metode deteksinya.
- **Penanganan Privasi & Integritas Ilmiah:** Pemrosesan teks dan gambar berjalan sementara di memori tanpa penyimpanan pesan permanen, disertai catatan batasan sistem pada setiap hasil analisis.

---

## Struktur Repositori

```text
NalarAman/
├── backend/                  # Layanan API & pipeline analisis (FastAPI + Python)
│   ├── app/
│   │   ├── routers/          # Endpoint API (/api/v1/health, /api/v1/analyze, /api/v1/analyze-image)
│   │   ├── schemas/          # Skema validasi Pydantic
│   │   ├── services/         # Pipeline analisis, LIME explainer, heuristik pola, dan RapidOCR
│   │   ├── ml/               # Training, evaluasi, dan pemuat model (IndoBERT & TF-IDF baseline)
│   │   └── core/             # Konfigurasi environment, CORS, logging, dan error handling
│   ├── requirements.txt
│   └── .env.example
├── frontend/                 # Aplikasi antarmuka pengguna (React 19 + TypeScript + Vite)
│   ├── src/
│   │   ├── api/              # Klien API & contoh kasus uji
│   │   ├── components/       # Header, input teks/OCR, kartu hasil, LIME panel, dan footer
│   │   ├── pages/            # Halaman utama pemeriksaan (AnalyzePage)
│   │   ├── styles/           # Token palet biru laut & gaya global responsif WCAG AA
│   │   ├── types/            # Definisi tipe TypeScript
│   │   └── utils/            # Validator masukan teks
├── docs/
│   └── screenshots/          # Tangkapan layar antarmuka untuk README
├── datatraining/             # Dataset pelatihan dan eksperimen
└── README.md
```

---

## Menjalankan Secara Lokal

### 1. Backend (FastAPI)

```bash
cd backend
python -m venv venv

# Windows:
venv\Scripts\activate
# Linux / macOS:
source venv/bin/activate

pip install -r requirements.txt
cp .env.example .env
uvicorn app.main:app --reload --port 8000
```

Endpoint utama tersedia di `http://localhost:8000` (dokumentasi interaktif Swagger di `http://localhost:8000/docs`).

### 2. Frontend (React + TypeScript + Vite)

```bash
cd frontend
npm install
npm run dev
```

Aplikasi akan berjalan di `http://localhost:5173`. Secara default, frontend mengarah ke `http://localhost:8000` melalui variabel lingkungan `VITE_API_BASE_URL` (lihat `frontend/.env.example`).
