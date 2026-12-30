import React, { useEffect, useState } from 'react';
import {
  ArrowLeftRight,
  Check,
  Clock,
  Copy,
  Loader2,
  Trash2,
  Volume2,
  X,
} from 'lucide-react';
import { TranslationResult } from '../types';
import { playChime, speakJapanese } from '../utils/audio';

const HISTORY_KEY = 'hansgo_translate_history_v1';
const MAX_LEN = 500;

const EXAMPLE_ID_JA = [
  'Saya mau pesan satu ramen.',
  'Stasiun kereta di sebelah mana?',
  'Senang bertemu denganmu!',
  'Berapa harga kopi ini?',
];

const EXAMPLE_JA_ID = [
  'すみません、トイレはどこですか？',
  'このラーメンはおいしいです。',
  'あした がっこうに いきます。',
  'お名前は何ですか？',
];

const LOADING_KANA = ['ほ', 'ん', 'や', 'く'];

const LOADING_MESSAGES = [
  'Gomennasai~ lagi ngaduk kamus Jepang dulu sebentar...',
  'Sabar ya, si translator lagi naik kereta lokal bukan Shinkansen.',
  'Maaf agak lama dikit — jalur gratisan lagi jalan kaki ke Tokyo.',
  'Lagi nyusun partikel は・を・に biar nggak salah tempat, bentar ya!',
  'Servernya lagi nyeruput matcha dulu biar fokus nerjemahin.',
  'Tenang, nggak nge-hang kok! Hans masih nabung buat upgrade kecepatan.',
  'Lagi ngecek kesopanan biar nggak keceplosan terlalu baku ke temen.',
];

function loadHistory(): TranslationResult[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(HISTORY_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.slice(0, 12) : [];
  } catch {
    return [];
  }
}

export const TranslateView: React.FC = () => {
  const [direction, setDirection] = useState<'id-ja' | 'ja-id'>('id-ja');
  const [tone, setTone] = useState<'polite' | 'casual'>('polite');
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<TranslationResult | null>(null);
  const [history, setHistory] = useState<TranslationResult[]>(() => loadHistory());
  const [showKana, setShowKana] = useState(true);
  const [showRomaji, setShowRomaji] = useState(true);
  const [copied, setCopied] = useState(false);
  const [loadingMsgIdx, setLoadingMsgIdx] = useState(0);
  const [elapsedSec, setElapsedSec] = useState(0);

  useEffect(() => {
    try {
      window.localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
    } catch {
      // Ignore quota errors
    }
  }, [history]);

  useEffect(() => {
    if (!loading) {
      setElapsedSec(0);
      return;
    }
    setLoadingMsgIdx(Math.floor(Math.random() * LOADING_MESSAGES.length));
    const secTimer = window.setInterval(() => {
      setElapsedSec((s) => s + 1);
    }, 1000);
    const msgTimer = window.setInterval(() => {
      setLoadingMsgIdx((i) => (i + 1) % LOADING_MESSAGES.length);
    }, 2600);
    return () => {
      window.clearInterval(secTimer);
      window.clearInterval(msgTimer);
    };
  }, [loading]);

  const handleSwapDirection = () => {
    const nextDir = direction === 'id-ja' ? 'ja-id' : 'id-ja';
    setDirection(nextDir);
    if (result) {
      setText(result.translatedText);
      setResult(null);
    }
    setError(null);
  };

  const runTranslate = async (overrideText?: string, overrideDir?: 'id-ja' | 'ja-id') => {
    const targetText = (overrideText ?? text).trim();
    const targetDir = overrideDir ?? direction;
    if (!targetText || loading) return;

    setLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/translate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          text: targetText,
          direction: targetDir,
          tone,
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        setError(data?.error || 'Gagal menerjemahkan. Silakan coba lagi.');
        setLoading(false);
        return;
      }

      const entry: TranslationResult = {
        sourceText: data.sourceText ?? targetText,
        direction: targetDir,
        tone,
        translatedText: data.translatedText ?? '',
        kanaReading: data.kanaReading ?? '',
        romaji: data.romaji ?? '',
        politeness: data.politeness ?? '',
        breakdown: Array.isArray(data.breakdown) ? data.breakdown : [],
        grammarNote: data.grammarNote ?? '',
        createdAt: Date.now(),
      };

      setResult(entry);
      playChime('correct');
      setHistory((prev) => {
        const filtered = prev.filter(
          (item) =>
            !(item.sourceText === entry.sourceText && item.direction === entry.direction && item.tone === entry.tone),
        );
        return [entry, ...filtered].slice(0, 12);
      });
    } catch {
      setError('Tidak dapat terhubung ke server terjemahan. Pastikan koneksi aktif dan coba lagi.');
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = async () => {
    if (!result?.translatedText) return;
    try {
      await navigator.clipboard.writeText(result.translatedText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
      e.preventDefault();
      void runTranslate();
    }
  };

  const japaneseSpeechText = result
    ? result.direction === 'id-ja'
      ? result.translatedText
      : result.sourceText
    : '';

  const examples = direction === 'id-ja' ? EXAMPLE_ID_JA : EXAMPLE_JA_ID;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-8 pb-16">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-1.5">
          <p className="text-xs font-semibold text-sky-700">
            Alat Bantu Belajar · Indonesia ⇄ Jepang
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Terjemah & Bedah Kalimat
          </h1>
          <p className="text-sm sm:text-base text-slate-600 max-w-2xl">
            Terjemahkan kata atau kalimat Indonesia ↔ Jepang lengkap dengan bacaan kana, romaji, audio lambat, dan rincian tiap partikel.
          </p>
        </div>

        {/* Reading Toggles */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setShowKana((v) => !v)}
            className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              showKana
                ? 'bg-sky-50 border-sky-300 text-sky-700'
                : 'bg-white border-slate-200 text-slate-600 hover:border-sky-300'
            }`}
          >
            Kana {showKana ? 'Aktif' : 'Sembunyi'}
          </button>
          <button
            type="button"
            onClick={() => setShowRomaji((v) => !v)}
            className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              showRomaji
                ? 'bg-sky-50 border-sky-300 text-sky-700'
                : 'bg-white border-slate-200 text-slate-600 hover:border-sky-300'
            }`}
          >
            Romaji {showRomaji ? 'Aktif' : 'Sembunyi'}
          </button>
        </div>
      </div>

      {/* Direction & Tone Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex items-center gap-2 bg-white border border-slate-200 rounded-xl p-1.5">
          <span className="px-3 py-1 text-xs sm:text-sm font-semibold text-slate-900">
            {direction === 'id-ja' ? 'Indonesia' : 'Jepang (日本語)'}
          </span>
          <button
            type="button"
            onClick={handleSwapDirection}
            aria-label="Tukar arah bahasa"
            title="Tukar arah bahasa"
            className="p-1.5 rounded-lg bg-slate-100 hover:bg-sky-100 text-slate-700 hover:text-sky-700 transition-colors cursor-pointer"
          >
            <ArrowLeftRight className="w-4 h-4" />
          </button>
          <span className="px-3 py-1 text-xs sm:text-sm font-semibold text-sky-700">
            {direction === 'id-ja' ? 'Jepang (日本語)' : 'Indonesia'}
          </span>
        </div>

        {direction === 'id-ja' && (
          <div className="inline-flex items-center gap-1 p-1 bg-slate-200/70 rounded-xl">
            <button
              type="button"
              onClick={() => setTone('polite')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                tone === 'polite' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Sopan (Desu/Masu)
            </button>
            <button
              type="button"
              onClick={() => setTone('casual')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                tone === 'casual' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Kasual (Santai)
            </button>
          </div>
        )}
      </div>

      {/* Main Translator Two-Column Desk */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-stretch">
        {/* Input Panel */}
        <div className="bg-white border border-slate-200 rounded-2xl p-5 flex flex-col justify-between gap-4">
          <div className="space-y-3 flex-1 flex flex-col">
            <div className="flex items-center justify-between text-xs text-slate-500">
              <span className="font-semibold text-slate-700">
                {direction === 'id-ja' ? 'Teks Indonesia' : 'Teks Jepang'}
              </span>
              {text && (
                <button
                  type="button"
                  onClick={() => {
                    setText('');
                    setError(null);
                  }}
                  className="inline-flex items-center gap-1 text-slate-400 hover:text-slate-700 cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                  Hapus
                </button>
              )}
            </div>

            <textarea
              value={text}
              onChange={(e) => setText(e.target.value.slice(0, MAX_LEN))}
              onKeyDown={handleKeyDown}
              rows={5}
              placeholder={
                direction === 'id-ja'
                  ? 'Ketik kalimat bahasa Indonesia di sini... (misalnya: Mau minum kopi dingin)'
                  : 'Ketik atau tempel kalimat bahasa Jepang di sini... (misalnya: おはようございます)'
              }
              className={`w-full flex-1 resize-none text-base sm:text-lg text-slate-900 placeholder:text-slate-400 focus:outline-none leading-relaxed ${
                direction === 'ja-id' ? 'font-jp' : ''
              }`}
            />
          </div>

          <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-3">
            <span className="text-xs text-slate-400 tabular-nums">
              {text.length}/{MAX_LEN} · Ctrl+Enter
            </span>
            <button
              type="button"
              disabled={!text.trim() || loading}
              onClick={() => void runTranslate()}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-sky-600 hover:bg-sky-700 disabled:opacity-40 disabled:cursor-not-allowed rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {loading && <Loader2 className="w-4 h-4 animate-spin" />}
              {loading ? 'Menerjemahkan...' : 'Terjemahkan'}
            </button>
          </div>
        </div>

        {/* Output Panel */}
        <div className="bg-white border border-slate-200 rounded-2xl p-5 flex flex-col justify-between gap-4 min-h-[240px]">
          {error ? (
            <div className="m-auto text-center space-y-2 max-w-sm">
              <p className="text-sm font-semibold text-rose-700">{error}</p>
              <button
                type="button"
                onClick={() => void runTranslate()}
                className="text-xs font-semibold text-sky-700 hover:underline cursor-pointer"
              >
                Coba lagi
              </button>
            </div>
          ) : loading ? (
            <div className="m-auto flex flex-col items-center text-center gap-4 py-4 px-2 max-w-sm">
              {/* Staggered hopping kana tiles spelling ほんやく (honyaku = terjemahan) */}
              <div className="flex items-center justify-center gap-2 pt-2" aria-hidden="true">
                {LOADING_KANA.map((ch, idx) => (
                  <span
                    key={ch}
                    className="w-11 h-11 rounded-xl border font-jp text-xl font-extrabold flex items-center justify-center animate-kana-hop select-none"
                    style={{ animationDelay: `${idx * 0.16}s` }}
                  >
                    {ch}
                  </span>
                ))}
              </div>

              <div className="w-40 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full w-2/5 bg-sky-500 rounded-full animate-shimmer" />
              </div>

              <div className="space-y-1.5 min-h-[52px]">
                <p
                  key={loadingMsgIdx}
                  className="text-sm font-medium text-slate-700 leading-relaxed animate-pop-in"
                >
                  {LOADING_MESSAGES[loadingMsgIdx]}
                </p>
                <p className="text-[11px] text-slate-400 tabular-nums">
                  {elapsedSec >= 5
                    ? `Makasih sudah sabar nunggu, versi hemat memang santai · ${elapsedSec} dtk`
                    : `Sedang menerjemahkan · ${elapsedSec} dtk`}
                </p>
              </div>
            </div>
          ) : !result ? (
            <div className="m-auto text-center space-y-2 max-w-xs">
              <p className="font-jp text-3xl font-bold text-slate-200 select-none">翻訳</p>
              <p className="text-sm text-slate-500">
                Hasil terjemahan, bacaan kana/romaji, dan penjelasan tata bahasa akan muncul di sini.
              </p>
            </div>
          ) : (
            <div className="flex flex-col justify-between gap-4 h-full">
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-semibold text-sky-700">
                    Hasil Terjemahan · {result.politeness}
                  </span>
                  <div className="flex items-center gap-1">
                    {japaneseSpeechText && (
                      <>
                        <button
                          type="button"
                          onClick={() => speakJapanese(japaneseSpeechText)}
                          title="Dengarkan pelafalan"
                          className="p-1.5 text-slate-500 hover:text-sky-600 hover:bg-sky-50 rounded-lg transition-colors cursor-pointer"
                        >
                          <Volume2 className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => speakJapanese(japaneseSpeechText, 0.6)}
                          title="Dengarkan lambat (0.6x)"
                          className="px-2 py-1 text-[11px] font-semibold text-sky-700 hover:bg-sky-50 rounded-lg transition-colors cursor-pointer tabular-nums"
                        >
                          0.6×
                        </button>
                      </>
                    )}
                    <button
                      type="button"
                      onClick={() => void handleCopy()}
                      title="Salin hasil"
                      className="p-1.5 text-slate-500 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"
                    >
                      {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <p
                  className={`text-2xl sm:text-3xl font-extrabold text-slate-900 leading-snug ${
                    result.direction === 'id-ja' ? 'font-jp' : 'font-display'
                  }`}
                >
                  {result.translatedText}
                </p>

                {showKana && result.kanaReading && (
                  <p className="font-jp text-sm sm:text-base text-slate-700 pt-1">
                    {result.kanaReading}
                  </p>
                )}

                {showRomaji && result.romaji && (
                  <p className="text-sm font-medium text-sky-700">{result.romaji}</p>
                )}
              </div>

              {result.grammarNote && (
                <div className="pt-3 border-t border-slate-100 text-xs sm:text-sm text-slate-600 leading-relaxed">
                  <strong className="text-slate-800">Catatan:</strong> {result.grammarNote}
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Quick Example Phrases */}
      <div className="flex flex-wrap items-center gap-2 text-xs">
        <span className="font-semibold text-slate-500 mr-1">Coba contoh:</span>
        {examples.map((sample) => (
          <button
            key={sample}
            type="button"
            onClick={() => {
              setText(sample);
              void runTranslate(sample, direction);
            }}
            className={`px-3 py-1.5 rounded-lg bg-white border border-slate-200 hover:border-sky-300 text-slate-700 hover:text-sky-700 transition-colors cursor-pointer ${
              direction === 'ja-id' ? 'font-jp' : ''
            }`}
          >
            {sample}
          </button>
        ))}
      </div>

      {/* Word & Particle Breakdown */}
      {result && result.breakdown.length > 0 && (
        <section className="space-y-4">
          <div>
            <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900">
              Bedah Kata & Partikel
            </h2>
            <p className="text-sm text-slate-600 mt-0.5">
              Klik ikon speaker untuk mendengar pelafalan tiap bagian kalimat.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {result.breakdown.map((tok, idx) => (
              <article
                key={`${tok.jp}-${idx}`}
                className="bg-white border border-slate-200 rounded-xl p-4 flex flex-col justify-between gap-2.5 hover:border-sky-300 transition-colors"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="space-y-0.5">
                    <p className="font-jp text-xl font-bold text-sky-700 leading-tight">{tok.jp}</p>
                    {showKana && tok.kana && tok.kana !== tok.jp && (
                      <p className="font-jp text-xs text-slate-500">{tok.kana}</p>
                    )}
                    {showRomaji && <p className="text-xs font-semibold text-slate-700">{tok.romaji}</p>}
                  </div>
                  <button
                    type="button"
                    onClick={() => speakJapanese(tok.jp)}
                    aria-label={`Dengarkan ${tok.jp}`}
                    className="p-1.5 text-slate-400 hover:text-sky-600 hover:bg-sky-50 rounded-lg cursor-pointer shrink-0"
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                </div>
                <div className="pt-2 border-t border-slate-100 flex items-center justify-between gap-2 text-xs">
                  <span className="font-medium text-slate-900">{tok.meaning}</span>
                  <span className="text-slate-500 shrink-0">{tok.role}</span>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* Local Translation History */}
      {history.length > 0 && (
        <section className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-sky-600" />
              <h2 className="font-display text-lg font-bold text-slate-900">
                Riwayat Terjemahan
              </h2>
            </div>
            <button
              type="button"
              onClick={() => setHistory([])}
              className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-rose-600 cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
              Bersihkan
            </button>
          </div>
          <div className="divide-y divide-slate-100">
            {history.map((item, i) => (
              <button
                key={`${item.sourceText}-${item.direction}-${i}`}
                type="button"
                onClick={() => {
                  setDirection(item.direction);
                  setTone(item.tone);
                  setText(item.sourceText);
                  setResult(item);
                  setError(null);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="w-full py-3 first:pt-0 last:pb-0 text-left flex flex-wrap items-center justify-between gap-3 hover:text-sky-700 transition-colors cursor-pointer"
              >
                <div className="min-w-0">
                  <p className="text-xs text-slate-500 truncate">
                    {item.direction === 'id-ja' ? 'ID → JA' : 'JA → ID'} · {item.sourceText}
                  </p>
                  <p className={`text-sm font-bold text-slate-900 mt-0.5 ${item.direction === 'id-ja' ? 'font-jp' : ''}`}>
                    {item.translatedText}
                  </p>
                </div>
                {showRomaji && item.romaji && (
                  <span className="text-xs text-sky-700 shrink-0">{item.romaji}</span>
                )}
              </button>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
