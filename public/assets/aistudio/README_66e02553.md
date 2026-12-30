# HansEs — ¡Hola! Belajar Bahasa Spanyol dari Nol

<p align="center">
  <img src="public/favicon.svg" alt="Logo HansEs" width="72" height="72" />
</p>

<p align="center">
  <strong>Aplikasi web belajar bahasa Spanyol dari nol berbahasa Indonesia untuk pemula.</strong><br />
  Satu ekosistem dengan <a href="https://hans-go.vercel.app/">HansGo</a> (Belajar Bahasa Jepang).
</p>

<p align="center">
  <img alt="React" src="https://img.shields.io/badge/React-19-0284c7?style=flat-square&logo=react&logoColor=white" />
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-Ready-0369a1?style=flat-square&logo=typescript&logoColor=white" />
  <img alt="Tailwind CSS" src="https://img.shields.io/badge/Tailwind_CSS-v4-0ea5e9?style=flat-square&logo=tailwindcss&logoColor=white" />
  <img alt="Vercel" src="https://img.shields.io/badge/Deploy-Vercel-0F172A?style=flat-square&logo=vercel&logoColor=white" />
</p>

---

## Tentang HansEs

**HansEs** dibuat oleh **Hans** sebagai proyek solo developer untuk membantu pemula Indonesia mengenal bahasa Spanyol tanpa rasa intimidasi. Alih-alih langsung disodori tabel grammar tebal, materi disusun bertahap dari bunyi yang paling mirip bahasa Indonesia (`ñ` = *ny*, `ll` = *y*, `h` bisu) sampai berani merangkai kalimat harian sendiri.

Semua progres belajar — mulai dari XP, streak, status kosakata dikuasai, jadwal review flashcard, hingga riwayat terjemahan — tersimpan lokal di browser kamu lewat `localStorage` (tanpa wajib bikin akun).

---

## Fitur Utama

| Modul | Apa yang Bisa Dipelajari |
| --- | --- |
| **Peta Belajar** | Jalur bertahap (A0 → A1), ringkasan XP, streak harian, misi harian yang bisa diklaim, lencana pencapaian, dan pintasan kartu SRS yang jatuh tempo. |
| **Pelafalan** | Panduan bunyi khas Spanyol (`ñ`, `ll`, `rr`, `j`, `h` bisu, `c`, `g`, `v/b/z`, dan tanda aksen `á é í ó ú`) dengan pilihan aksen **Spanyol (`es-ES`)** & **Meksiko (`es-MX`)** serta tombol audio normal & lambat (`0.6×`). |
| **Kosakata** | Kosakata harian bertema lengkap dengan penanda gender **el** (maskulin) dan **la** (feminin), cara baca, contoh kalimat, tombol tandai dikuasai, pencarian, serta **Mode Offline**. |
| **Kalimat** | Penjelasan ringan artikel `el/la`, perbedaan `ser` vs `estar`, tabel konjugasi waktu sekarang interaktif (`-ar`, `-er`, `-ir`), dan latihan **Susun Kalimat**. |
| **Terjemah** | Penerjemah `ID ⇄ ES` di sisi server (`/api/translate`) dengan pilihan gaya bahasa **Kasual (`tú`)** / **Sopan (`usted`)**, rincian arti per kata, catatan grammar singkat, riwayat di `localStorage`, dan pesan tunggu santai. |
| **Latihan** | **Flashcard Flip 3D** dengan penjadwalan ulang **SM-2-lite** (`Ulangi` / `Lumayan` / `Hafal`, lengkap shortcut keyboard) dan **Kuis Pilihan Ganda** bertema dengan penghitung combo & XP. |

---

## Audio Cerdas & Mode Offline

- **Jalur utama audio**: memakai `window.speechSynthesis` (`es-ES` / `es-MX`) saat browser/perangkat sudah memiliki paket suara bahasa Spanyol.
- **Fallback otomatis**: jika perangkat belum punya suara Spanyol lokal (misalnya di beberapa browser desktop), audio otomatis dialihkan ke endpoint `/api/tts` dan hasilnya dicache di memori browser agar pemutaran ulang instan.
- **Mode offline kosakata**: kata-kata yang paling sering diakses (atau yang kamu simpan lewat tombol bookmark) tetap dapat dibuka saat koneksi terputus, didukung *service worker* ringan (`public/sw.js`).

---

## Teknologi yang Dipakai

- **Frontend**: React 19, Vite, TypeScript, Tailwind CSS v4, Lucide React
- **Tipografi**: Bricolage Grotesque & Plus Jakarta Sans
- **Serverless / Backend**: Express (dev/prod lokal) & Vercel Serverless Functions (`api/translate.ts`, `api/tts.ts`)
- **AI & Suara**: `@google/genai` (hanya diakses di sisi server lewat `GEMINI_API_KEY`)
- **Penyimpanan**: `localStorage` & `sessionStorage`

---

## Struktur Proyek

```text
HansEs/
├── api/
│   ├── translate.ts          # Endpoint /api/translate (Vercel & Express)
│   └── tts.ts                # Endpoint /api/tts fallback suara Spanyol
├── public/
│   ├── favicon.svg           # Ikon SVG HansEs
│   └── sw.js                 # Service worker ringan untuk aset offline
├── src/
│   ├── components/           # Header, Footer, WelcomeModal & 6 modul belajar
│   ├── data/curriculum.ts    # Materi pelafalan, kosakata, konjugasi & soal
│   ├── lib/
│   │   ├── audio.ts          # speechSynthesis + fallback /api/tts + cache
│   │   └── progress.ts       # State localStorage, misi, lencana & SM-2-lite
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
   cd HansEs
   npm install
   ```

2. **Siapkan environment variable**

   Salin `.env.example` menjadi `.env`, lalu isi kunci API milikmu:

   ```env
   GEMINI_API_KEY="kunci_api_kamu"
   ```

   > Kunci API hanya dibaca di sisi server (`api/*.ts` dan `server.ts`), tidak pernah dikirim ke browser.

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

1. Hubungkan repository ini ke project baru di **Vercel**.
2. Tambahkan Environment Variable `GEMINI_API_KEY` pada **Project Settings → Environment Variables**.
3. Pastikan file `vercel.json` ikut ter-commit agar rute `/api/translate` dan `/api/tts` tetap diproses sebagai serverless function.
4. Klik **Deploy**.

---

## Shortcut Keyboard (Flashcard)

- `Spasi` / `Enter` — Balik kartu
- `1` — Ulangi (5 menit lagi)
- `2` — Lumayan
- `3` — Hafal

---

## Ekosistem Hans

- **HansGo** — Belajar bahasa Jepang dari nol: [https://hans-go.vercel.app/](https://hans-go.vercel.app/)
- **HansEs** — Belajar bahasa Spanyol dari nol

---

<p align="center">
  Dibuat dengan santai oleh <strong>Hans</strong> · <em>¡Buena suerte con tu español!</em>
</p>
