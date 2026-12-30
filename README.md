# HansGo (ハンズ語)

> Belajar bahasa Jepang dari nol tanpa bingung harus mulai dari mana — terstruktur, interaktif, dan seru seperti main game.

**HansGo** adalah aplikasi web belajar bahasa Jepang berbahasa Indonesia yang dibuat khusus untuk pemula absolut (*zero to daily phrases*). Mulai dari mengenal **Hiragana**, **Katakana**, **kosakata sehari-hari**, **partikel & kalimat pertama**, hingga **terjemah interaktif lengkap dengan bedah kata** — semuanya dalam satu tempat yang ringan dan menyenangkan.

---

## Kenapa Coba HansGo?

Belajar bahasa Jepang sering terasa berat di awal karena bingung urutan belajarnya. HansGo menyusun materinya menjadi **5 tahap jelas** sehingga kamu tinggal mengikuti alurnya satu langkah kecil setiap hari:

1. **Hiragana Dasar** — 46 huruf dalam 10 kolom lengkap dengan *mnemonic* mudah diingat, audio, dan papan latihan menulis.
2. **Variasi Hiragana** — tanda *dakuten* (`゛`), *handakuten* (`゜`), bunyi gabungan (`きゃ・しゃ・ちょ`), dan jeda kecil (`っ`).
3. **Katakana Dasar & Variasi** — 46 huruf dasar, kombinasi (`ャ・ュ・ョ`), jeda (`ッ`), dan vokal panjang (`ー`) dengan latihan baca kata serapan.
4. **Kosakata Sehari-hari** — sapaan, makanan, tempat, waktu, orang, aktivitas, dan alam lengkap dengan contoh kalimat.
5. **Partikel & Kalimat Pertama** — pahami partikel dasar (`は・を・の・に・で・か`), pola kalimat sopan, serta permainan **Susun Kalimat**.

---

## Fitur Unggulan

- **Papan Tulis & Animasi Arah Goresan** — tebalkan huruf langsung pakai mouse atau layar sentuh, lengkap dengan animasi urutan goresan.
- **Mode Suara Normal & Lambat (`0.6×`)** — dengar pelafalan asli di tiap huruf, kata, contoh kalimat, flashcard, dan hasil terjemahan.
- **Latihan Khusus Huruf Mirip** — bedakan pasangan jebakan seperti `あ/お`, `ぬ/め`, `ね/れ/わ`, `シ/ツ`, `ン/ソ`, lengkap dengan mini-kuis cepat.
- **Kuis Bertahap per Kolom** — uji hanya kolom yang baru kamu pelajari (`Kuis Kolom Ini` atau `Kuis s/d Kolom`).
- **Flashcard & Jadwal Ulasan Otomatis (SRS)** — kartu yang sulit akan dijadwalkan ulang lebih cepat, sedangkan yang sudah hafal muncul lebih jarang.
- **Gamifikasi Ringan** — kumpulkan XP, naik level, jaga *streak* harian, kejar combo kuis, selesaikan misi harian, dan buka lencana pencapaian.
- **Terjemah & Bedah Kalimat (ID ⇄ JP)** — terjemahkan kata atau kalimat dengan pilihan gaya *Sopan* atau *Kasual*, lengkap dengan bacaan kana, romaji, catatan tata bahasa, rincian tiap partikel, dan riwayat lokal.

---

## Teknologi yang Digunakan

- **Frontend:** React 19, TypeScript, Vite, Tailwind CSS v4, Lucide Icons
- **Audio:** Web Speech API (`ja-JP`) dengan pengaturan kecepatan normal & `0.6×`
- **Penyimpanan Progres:** `localStorage` (langsung jalan di browser tanpa perlu daftar akun)
- **Backend / Translate API:** Node.js + Express (`server.ts`) dan Vercel Serverless Function (`api/translate.ts`) dengan `@google/genai`

---

## Menjalankan Secara Lokal

1. **Clone repository & install dependensi**
   ```bash
   git clone <url-repo-kamu>
   cd hansgo
   npm install
   ```

2. **Siapkan environment variable** *(opsional, khusus untuk tab Terjemah)*
   Salin `.env.example` menjadi `.env`, lalu isi `GEMINI_API_KEY`:
   ```env
   GEMINI_API_KEY="kunci_api_kamu"
   ```
   > Semua fitur belajar (Hiragana, Katakana, Kosakata, Kalimat, Flashcard, Kuis, dan Huruf Mirip) tetap berjalan normal meskipun tanpa API key.

3. **Jalankan server pengembangan**
   ```bash
   npm run dev
   ```
   Buka `http://localhost:3000` di browser kamu.

---

## Deploy ke Vercel

HansGo sudah dilengkapi `vercel.json` dan fungsi serverless di `api/translate.ts`:

1. Import repository GitHub ini ke **Vercel**.
2. Buka **Project Settings → Environment Variables**, lalu tambahkan `GEMINI_API_KEY`.
3. Klik **Deploy**.

Frontend dan endpoint `/api/translate` akan langsung aktif bersama tanpa konfigurasi server tambahan.

> **Catatan keamanan:** Jangan pernah meng-commit file `.env` asli ke GitHub. Pastikan kunci API hanya disimpan di menu *Environment Variables / Secrets* platform hosting.

---

## Tentang Proyek

**HansGo (ハンズ語)** adalah proyek demo solo developer yang dikerjakan oleh **Hans** untuk membantu pemula belajar bahasa Jepang dengan cara yang santai, terarah, dan menyenangkan.

Selamat belajar & **ganbatte!** — *がんばって!*
