# HansGo (ハンズ語) — Belajar Bahasa Jepang dari Nol

<p align="center">
  <img src="public/favicon.svg" alt="Logo HansGo" width="72" height="72" />
</p>

<p align="center">
  <strong>Aplikasi web belajar bahasa Jepang dari nol berbahasa Indonesia untuk pemula.</strong><br />
  Satu ekosistem dengan <a href="https://hans-es.vercel.app/">HansEs</a> (Belajar Bahasa Spanyol).
</p>

<p align="center">
  <img alt="React" src="https://img.shields.io/badge/React-19-0284c7?style=flat-square&logo=react&logoColor=white" />
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-Ready-0369a1?style=flat-square&logo=typescript&logoColor=white" />
  <img alt="Tailwind CSS" src="https://img.shields.io/badge/Tailwind_CSS-v4-0ea5e9?style=flat-square&logo=tailwindcss&logoColor=white" />
  <img alt="Vercel" src="https://img.shields.io/badge/Deploy-Vercel-0F172A?style=flat-square&logo=vercel&logoColor=white" />
</p>

---

## Tentang HansGo

**HansGo (ハンズ語)** dibuat oleh **Hans** sebagai proyek solo developer untuk membantu pemula absolut di Indonesia belajar bahasa Jepang tanpa bingung harus mulai dari mana. Materi disusun bertahap menjadi **5 alur jelas** — mulai dari mengenal huruf **Hiragana** & **Katakana**, membedakan pasangan huruf mirip, menghafal kosakata harian, hingga berani merangkai kalimat pertama sendiri.

Semua progres belajar — mulai dari XP, streak harian, huruf & kosakata yang dikuasai, jadwal review flashcard, hingga riwayat terjemahan — tersimpan lokal di browser kamu lewat `localStorage` (tanpa wajib bikin akun).

---

## Fitur Utama

| Modul | Apa yang Bisa Dipelajari |
| --- | --- |
| **Peta Belajar** | Jalur terstruktur **5 tahap** dari nol, ringkasan XP & streak harian, misi harian yang bisa diklaim, lencana pencapaian, dan pintasan kartu SRS yang jatuh tempo. |
| **Hiragana** | 46 huruf dasar dalam 10 kolom lengkap dengan *mnemonic*, variasi *dakuten/handakuten*, bunyi gabungan, papan latihan menulis beranimasi urutan goresan, serta kuis per kolom & latihan huruf mirip. |
| **Katakana** | 46 huruf dasar beserta variasi, kombinasi (`ャ・ュ・ョ`), jeda (`ッ`), vokal panjang (`ー`), latihan baca kata serapan, papan menulis, dan latihan pasangan jebakan (`シ/ツ`, `ン/ソ`, dll.). |
| **Kosakata** | Kosakata sehari-hari bertema (sapaan, makanan, tempat, waktu, orang, aktivitas, alam) lengkap dengan cara baca, contoh kalimat, tombol tandai dikuasai, serta audio normal & lambat (`0.6×`). |
| **Kalimat** | Panduan ringan partikel dasar (`は・を・の・に・で・か`), pola kalimat sopan, serta latihan interaktif **Susun Kalimat**. |
| **Terjemah** | Penerjemah `ID ⇄ JA` di sisi server (`/api/translate`) dengan pilihan gaya bahasa **Sopan** / **Kasual**, tampilan kana & romaji, rincian kata/partikel, riwayat di `localStorage`, dan animasi tunggu yang santai. |
| **Latihan** | **Flashcard Flip 3D** dengan penjadwalan ulang **SM-2-lite** (`Ulangi` / `Hampir Hafal` / `Sudah Hafal`, lengkap shortcut keyboard) dan **Kuis Bertahap** (per kolom atau penuh) dengan penghitung combo & XP. |

---

## Audio Cerdas

- **Jalur utama audio**: memakai `window.speechSynthesis` (`ja-JP`) saat browser/perangkat sudah memiliki suara bahasa Jepang lokal, lengkap dengan mode normal dan lambat (`0.6×`).
- **Fallback otomatis**: jika perangkat belum memiliki suara Jepang lokal (misalnya di Brave Windows atau browser tertentu), audio otomatis dialihkan ke endpoint `/api/tts` dan hasilnya dicache di memori browser agar pemutaran ulang instan.

---

## Teknologi yang Dipakai

- **Frontend**: React 19, Vite, TypeScript, Tailwind CSS v4, Lucide React
- **Tipografi**: Bricolage Grotesque, Plus Jakarta Sans & Noto Sans JP
- **Serverless / Backend**: Express (dev/prod lokal) & Vercel Serverless Functions (`api/translate.ts`, `api/tts.ts`)
- **AI & Suara**: `@google/genai` (hanya diakses di sisi server lewat `GEMINI_API_KEY`)
- **Penyimpanan**: `localStorage` & `sessionStorage`

---

## Struktur Proyek

```text
HansGo/
├── api/
│   ├── translate.ts          # Endpoint /api/translate (Vercel Serverless)
│   └── tts.ts                # Endpoint /api/tts fallback suara Jepang
├── public/
│   └── favicon.svg           # Ikon SVG HansGo
├── server/
│   ├── translate.ts          # Handler terjemahan ID ⇄ JA bersama
│   └── tts.ts                # Handler TTS fallback bersama
├── src/
│   ├── components/           # Header, WelcomeModal, Kanvas Tulis & modul belajar
│   ├── data/                 # Data Hiragana, Katakana, huruf mirip, kosakata & kalimat
│   ├── utils/
│   │   ├── audio.ts          # speechSynthesis + fallback /api/tts + cache
│   │   └── storage.ts        # State localStorage, misi, lencana & SM-2-lite
│   ├── types.ts              # Definisi tipe TypeScript
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── server.ts                 # Server Express lokal + middleware Vite
├── vercel.json               # Rewrite agar /api/* tidak tertimpa SPA fallback
└── .env.example
```

---

## Menjalankan di Lokal

1. **Clone repository & pasang dependensi**

   ```bash
   git clone <url-repo-kamu>
   cd hansgo
   npm install
   ```

2. **Siapkan environment variable**

   Salin `.env.example` menjadi `.env`, lalu isi kunci API milikmu:

   ```env
   GEMINI_API_KEY="kunci_api_kamu"
   ```

   > Kunci API hanya dibaca di sisi server (`api/*.ts`, `server/*.ts`, dan `server.ts`), tidak pernah dikirim ke browser. Tanpa API key, seluruh materi belajar (Hiragana, Katakana, Kosakata, Kalimat, Flashcard, dan Kuis) tetap bisa dipakai dengan normal.

3. **Jalankan server pengembangan**

   ```bash
   npm run dev
   ```

   Buka `http://localhost:3000` di browser.

4. **Build produksi**

   ```bash
   npm run build
   npm start
   ```

---

## Deploy ke Vercel

1. Hubungkan repository ini ke project di **Vercel**.
2. Tambahkan Environment Variable `GEMINI_API_KEY` pada **Project Settings → Environment Variables**.
3. Pastikan file `vercel.json` ikut ter-commit agar rute `/api/translate` dan `/api/tts` tetap diproses sebagai serverless function.
4. Klik **Deploy**.

---

## Shortcut Keyboard (Flashcard)

- `Spasi` — Balik kartu
- `1` — Ulangi (10 menit lagi)
- `2` — Hampir Hafal
- `3` — Sudah Hafal

---

## Ekosistem Hans

- **HansGo** — Belajar bahasa Jepang dari nol: [https://hans-go.vercel.app/](https://hans-go.vercel.app/)
- **HansEs** — Belajar bahasa Spanyol dari nol: [https://hans-es.vercel.app/](https://hans-es.vercel.app/)

---

<p align="center">
  Dibuat dengan santai oleh <strong>Hans</strong> · <em>Ganbatte! がんばって!</em>
</p>
