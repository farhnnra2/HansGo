import React, { useMemo, useState } from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  Volume2,
  XCircle,
} from 'lucide-react';
import { BASIC_PARTICLES, SENTENCE_EXERCISES, SENTENCE_PATTERNS } from '../data/sentences';
import { UserProgress } from '../types';
import { playChime, speakJapanese } from '../utils/audio';

interface KalimatViewProps {
  progress: UserProgress;
  onCompleteSentence: (exerciseId: string, xpBonus: number) => void;
}

type SubSection = 'particles' | 'patterns' | 'builder';

function shuffleWithSeed<T>(items: T[], seed: string): T[] {
  const arr = [...items];
  let hash = 0;
  for (let i = 0; i < seed.length; i++) {
    hash = (hash * 31 + seed.charCodeAt(i)) | 0;
  }
  const nextRand = () => {
    hash = (hash * 1664525 + 1013904223) | 0;
    return Math.abs(hash) / 2147483648;
  };
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(nextRand() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export const KalimatView: React.FC<KalimatViewProps> = ({
  progress,
  onCompleteSentence,
}) => {
  const [section, setSection] = useState<SubSection>('builder');
  const [exIdx, setExIdx] = useState(0);
  const [selectedKeys, setSelectedKeys] = useState<string[]>([]);
  const [status, setStatus] = useState<'idle' | 'correct' | 'wrong'>('idle');
  const [showRomaji, setShowRomaji] = useState(true);

  const currentEx = SENTENCE_EXERCISES[exIdx];
  const completedCount = progress.completedSentences.length;
  const isCurrentCompleted = progress.completedSentences.includes(currentEx.id);

  const bankTiles = useMemo(() => {
    const all = [
      ...currentEx.tokens.map((text, i) => ({ key: `t-${i}-${text}`, text })),
      ...currentEx.distractors.map((text, i) => ({ key: `d-${i}-${text}`, text })),
    ];
    return shuffleWithSeed(all, currentEx.id);
  }, [currentEx]);

  const selectedTiles = useMemo(
    () =>
      selectedKeys
        .map((k) => bankTiles.find((t) => t.key === k))
        .filter((t): t is { key: string; text: string } => Boolean(t)),
    [selectedKeys, bankTiles],
  );

  const resetCurrent = () => {
    setSelectedKeys([]);
    setStatus('idle');
  };

  const handlePickExercise = (idx: number) => {
    setExIdx(idx);
    setSelectedKeys([]);
    setStatus('idle');
  };

  const handleCheck = () => {
    if (selectedTiles.length === 0) return;
    const answerText = selectedTiles.map((t) => t.text).join('');
    const targetText = currentEx.tokens.join('');
    if (answerText === targetText) {
      setStatus('correct');
      playChime('correct');
      speakJapanese(targetText);
      onCompleteSentence(currentEx.id, 25);
    } else {
      setStatus('wrong');
      playChime('wrong');
    }
  };

  const fullJp = currentEx.tokens.join(' ');

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-8 pb-16">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-1.5">
          <p className="text-xs font-semibold text-sky-700 tabular-nums">
            Tahap 5 · {completedCount}/{SENTENCE_EXERCISES.length} latihan susun kalimat selesai
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Partikel & Kalimat Pertama
          </h1>
          <p className="text-sm sm:text-base text-slate-600 max-w-2xl">
            Satukan kosakata yang sudah kamu hafal dengan partikel dasar seperti は, を, の, に, で, dan か untuk merangkai kalimat pertamamu.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowRomaji((v) => !v)}
          className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            showRomaji
              ? 'bg-white border-slate-200 text-slate-700 hover:border-sky-300'
              : 'bg-sky-50 border-sky-300 text-sky-700'
          }`}
        >
          {showRomaji ? 'Romaji Tampil' : 'Sembunyikan Romaji'}
        </button>
      </div>

      {/* Section Switcher */}
      <div className="inline-flex flex-wrap items-center gap-1 p-1 bg-slate-200/70 rounded-xl">
        <button
          type="button"
          onClick={() => setSection('builder')}
          className={`px-3.5 py-1.5 text-xs sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            section === 'builder' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          Susun Kalimat ({completedCount}/{SENTENCE_EXERCISES.length})
        </button>
        <button
          type="button"
          onClick={() => setSection('particles')}
          className={`px-3.5 py-1.5 text-xs sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            section === 'particles' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          Partikel Dasar ({BASIC_PARTICLES.length})
        </button>
        <button
          type="button"
          onClick={() => setSection('patterns')}
          className={`px-3.5 py-1.5 text-xs sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            section === 'patterns' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          Pola Kalimat ({SENTENCE_PATTERNS.length})
        </button>
      </div>

      {/* ============== SUSUN KALIMAT INTERAKTIF ============== */}
      {section === 'builder' && (
        <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6">
          {/* Exercise Progress Dots */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-1.5">
              {SENTENCE_EXERCISES.map((ex, i) => {
                const done = progress.completedSentences.includes(ex.id);
                const active = i === exIdx;
                return (
                  <button
                    key={ex.id}
                    type="button"
                    onClick={() => handlePickExercise(i)}
                    className={`w-8 h-8 rounded-lg text-xs font-bold tabular-nums transition-colors cursor-pointer ${
                      active
                        ? 'bg-sky-600 text-white'
                        : done
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    {i + 1}
                  </button>
                );
              })}
            </div>
            <span className="text-xs font-semibold text-slate-500 tabular-nums">
              {isCurrentCompleted ? '✓ Sudah selesai' : 'Hadiah +25 XP'}
            </span>
          </div>

          {/* Prompt */}
          <div className="space-y-1.5 pb-4 border-b border-slate-100">
            <p className="text-xs font-semibold text-sky-700">Susun kalimat Jepang untuk arti ini:</p>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
              “{currentEx.promptId}”
            </h2>
            <p className="text-xs sm:text-sm text-slate-500">{currentEx.hint}</p>
          </div>

          {/* Answer Slot Tray */}
          <div className="min-h-[84px] rounded-xl border-2 border-dashed border-slate-300 bg-slate-50/70 p-4 flex flex-wrap items-center gap-2.5">
            {selectedTiles.length === 0 ? (
              <span className="text-sm text-slate-400">
                Klik potongan kata di bawah ini sesuai urutan yang benar...
              </span>
            ) : (
              selectedTiles.map((tile) => (
                <button
                  key={tile.key}
                  type="button"
                  disabled={status === 'correct'}
                  onClick={() => {
                    setSelectedKeys((prev) => prev.filter((k) => k !== tile.key));
                    setStatus('idle');
                  }}
                  className={`font-jp text-lg sm:text-xl font-bold px-4 py-2 rounded-xl border transition-all cursor-pointer disabled:cursor-default ${
                    status === 'correct'
                      ? 'bg-emerald-50 border-emerald-300 text-emerald-800'
                      : status === 'wrong'
                        ? 'bg-rose-50 border-rose-300 text-rose-800'
                        : 'bg-white border-sky-300 text-sky-800 hover:bg-sky-50'
                  }`}
                >
                  {tile.text}
                </button>
              ))
            )}
          </div>

          {/* Scrambled Word Bank */}
          <div className="flex flex-wrap items-center gap-2.5">
            {bankTiles.map((tile) => {
              const used = selectedKeys.includes(tile.key);
              return (
                <button
                  key={tile.key}
                  type="button"
                  disabled={used || status === 'correct'}
                  onClick={() => {
                    setSelectedKeys((prev) => [...prev, tile.key]);
                    setStatus('idle');
                  }}
                  className={`font-jp text-lg sm:text-xl font-semibold px-4 py-2.5 rounded-xl border transition-all cursor-pointer ${
                    used
                      ? 'bg-slate-100 border-slate-200 text-slate-300 cursor-default'
                      : 'bg-white border-slate-200 text-slate-900 hover:border-sky-400 hover:bg-sky-50/50 active:scale-[0.98]'
                  }`}
                >
                  {tile.text}
                </button>
              );
            })}
          </div>

          {/* Feedback banner */}
          {status === 'correct' && (
            <div className="rounded-xl p-4 bg-emerald-50 border border-emerald-200 flex flex-wrap items-center justify-between gap-4 animate-pop-in">
              <div className="space-y-1">
                <p className="flex items-center gap-1.5 text-sm font-bold text-emerald-800">
                  <CheckCircle2 className="w-4 h-4" />
                  Tepat sekali!
                </p>
                <p className="font-jp text-lg font-bold text-slate-900">{fullJp}。</p>
                {showRomaji && <p className="text-xs text-slate-600">{currentEx.romaji}</p>}
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => speakJapanese(currentEx.tokens.join(''))}
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-emerald-800 bg-white border border-emerald-200 hover:bg-emerald-100 rounded-lg cursor-pointer"
                >
                  <Volume2 className="w-4 h-4" />
                  Dengar
                </button>
                <button
                  type="button"
                  onClick={() => speakJapanese(currentEx.tokens.join(''), 0.6)}
                  className="px-2.5 py-2 text-xs font-semibold text-emerald-800 bg-white border border-emerald-200 hover:bg-emerald-100 rounded-lg cursor-pointer tabular-nums"
                >
                  0.6×
                </button>
              </div>
            </div>
          )}

          {status === 'wrong' && (
            <div className="rounded-xl p-4 bg-rose-50 border border-rose-200 flex items-center gap-2 text-sm text-rose-800 animate-shake">
              <XCircle className="w-4 h-4 shrink-0" />
              <span>Urutannya belum tepat. Klik kata di kotak atas untuk melepasnya, lalu coba susun ulang!</span>
            </div>
          )}

          {/* Action Bar */}
          <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={resetCurrent}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                Ulangi
              </button>
              {status !== 'correct' && (
                <button
                  type="button"
                  disabled={selectedTiles.length === 0}
                  onClick={handleCheck}
                  className="px-5 py-2 text-xs sm:text-sm font-semibold text-white bg-sky-600 hover:bg-sky-700 disabled:opacity-40 disabled:cursor-not-allowed rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Cek Kalimat
                </button>
              )}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={exIdx === 0}
                onClick={() => handlePickExercise(exIdx - 1)}
                className="inline-flex items-center gap-1 px-3 py-2 text-xs sm:text-sm font-medium text-slate-700 bg-white border border-slate-200 hover:border-sky-300 disabled:opacity-40 disabled:cursor-not-allowed rounded-lg cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
                Sebelumnya
              </button>
              <button
                type="button"
                disabled={exIdx === SENTENCE_EXERCISES.length - 1}
                onClick={() => handlePickExercise(exIdx + 1)}
                className="inline-flex items-center gap-1 px-3 py-2 text-xs sm:text-sm font-medium text-slate-700 bg-white border border-slate-200 hover:border-sky-300 disabled:opacity-40 disabled:cursor-not-allowed rounded-lg cursor-pointer"
              >
                Berikutnya
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ============== PARTIKEL DASAR ============== */}
      {section === 'particles' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {BASIC_PARTICLES.map((p) => (
            <article
              key={p.id}
              className="bg-white border border-slate-200 rounded-2xl p-5 flex flex-col justify-between gap-4 hover:border-sky-300 transition-colors"
            >
              <div className="space-y-2.5">
                <div className="flex items-center gap-3">
                  <span className="w-12 h-12 rounded-xl bg-sky-50 border border-sky-200 flex items-center justify-center font-jp text-2xl font-extrabold text-sky-700 shrink-0">
                    {p.particle}
                  </span>
                  <div>
                    <h2 className="font-display text-lg font-bold text-slate-900">{p.functionTitle}</h2>
                    <p className="text-xs font-semibold text-sky-700">Dibaca: {p.reading}</p>
                  </div>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">{p.explanation}</p>
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-start justify-between gap-3">
                <div className="space-y-0.5">
                  <p className="font-jp text-base font-bold text-slate-900">{p.exampleJp}</p>
                  {showRomaji && <p className="text-xs text-sky-700">{p.exampleRomaji}</p>}
                  <p className="text-xs text-slate-600">{p.exampleId}</p>
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    onClick={() => speakJapanese(p.exampleJp)}
                    aria-label="Putar contoh kalimat"
                    className="p-2 text-slate-500 hover:text-sky-600 bg-slate-50 hover:bg-sky-50 border border-slate-200 rounded-lg cursor-pointer"
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => speakJapanese(p.exampleJp, 0.6)}
                    aria-label="Putar contoh kalimat lambat"
                    className="px-2 py-2 text-[11px] font-semibold text-sky-700 bg-slate-50 hover:bg-sky-50 border border-slate-200 rounded-lg cursor-pointer tabular-nums"
                  >
                    0.6×
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* ============== POLA KALIMAT ============== */}
      {section === 'patterns' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {SENTENCE_PATTERNS.map((sp) => (
            <article
              key={sp.id}
              className="bg-white border border-slate-200 rounded-2xl p-6 flex flex-col justify-between gap-4 hover:border-sky-300 transition-colors"
            >
              <div className="space-y-2">
                <p className="font-jp text-2xl font-extrabold text-sky-700">{sp.pattern}</p>
                {showRomaji && <p className="text-xs font-semibold text-slate-500">{sp.romaji}</p>}
                <h2 className="font-display text-lg font-bold text-slate-900">{sp.meaning}</h2>
                <p className="text-sm text-slate-600 leading-relaxed">{sp.note}</p>
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-start justify-between gap-3">
                <div className="space-y-0.5">
                  <p className="font-jp text-base font-bold text-slate-900">{sp.exampleJp}</p>
                  {showRomaji && <p className="text-xs text-sky-700">{sp.exampleRomaji}</p>}
                  <p className="text-xs text-slate-600">{sp.exampleId}</p>
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    onClick={() => speakJapanese(sp.exampleJp)}
                    aria-label="Putar contoh pola kalimat"
                    className="p-2 text-slate-500 hover:text-sky-600 bg-slate-50 hover:bg-sky-50 border border-slate-200 rounded-lg cursor-pointer"
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => speakJapanese(sp.exampleJp, 0.6)}
                    aria-label="Putar contoh pola kalimat lambat"
                    className="px-2 py-2 text-[11px] font-semibold text-sky-700 bg-slate-50 hover:bg-sky-50 border border-slate-200 rounded-lg cursor-pointer tabular-nums"
                  >
                    0.6×
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
};
