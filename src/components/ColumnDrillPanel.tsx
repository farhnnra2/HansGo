import React, { useEffect, useState } from 'react';
import { CheckCircle2, RotateCcw, Volume2, XCircle } from 'lucide-react';
import { ReadingDrillWord } from '../types';
import { playChime, speakJapanese } from '../utils/audio';

interface ColumnDrillPanelProps {
  title: string;
  subtitle: string;
  words: ReadingDrillWord[];
  drillKey: string;
  isCompleted: boolean;
  onComplete: (drillKey: string, xpBonus: number) => void;
}

export const ColumnDrillPanel: React.FC<ColumnDrillPanelProps> = ({
  title,
  subtitle,
  words,
  drillKey,
  isCompleted,
  onComplete,
}) => {
  const [inputs, setInputs] = useState<Record<string, string>>({});
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    setInputs({});
    setChecked(false);
  }, [drillKey]);

  const isWordCorrect = (word: ReadingDrillWord, raw: string) => {
    const clean = raw.trim().toLowerCase().replace(/\s+/g, '');
    if (!clean) return false;
    if (clean === word.romaji.toLowerCase()) return true;
    return word.altRomaji?.some((a) => clean === a.toLowerCase()) ?? false;
  };

  const correctCount = words.filter((w) => isWordCorrect(w, inputs[w.id] ?? '')).length;
  const allCorrect = correctCount === words.length && words.length > 0;

  const handleCheck = (e: React.FormEvent) => {
    e.preventDefault();
    setChecked(true);
    if (allCorrect) {
      playChime('levelup');
      if (!isCompleted) {
        onComplete(drillKey, 35);
      }
    } else if (correctCount > 0) {
      playChime('correct');
    } else {
      playChime('wrong');
    }
  };

  const handleReset = () => {
    setInputs({});
    setChecked(false);
  };

  return (
    <form
      onSubmit={handleCheck}
      className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-5"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="font-display text-lg font-bold text-slate-900">{title}</h3>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">{subtitle}</p>
        </div>
        {isCompleted ? (
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
            <CheckCircle2 className="w-4 h-4" />
            Latihan selesai
          </span>
        ) : (
          <span className="text-xs font-medium text-amber-700 tabular-nums">
            Bonus +35 XP jika benar semua
          </span>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
        {words.map((word) => {
          const val = inputs[word.id] ?? '';
          const correct = checked && isWordCorrect(word, val);
          const wrong = checked && !isWordCorrect(word, val);
          return (
            <div
              key={word.id}
              className={`rounded-xl border p-3.5 transition-colors flex flex-col justify-between gap-2.5 ${
                correct
                  ? 'border-emerald-300 bg-emerald-50/50'
                  : wrong
                    ? 'border-rose-300 bg-rose-50/40'
                    : 'border-slate-200 bg-slate-50/50'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <span className="font-jp text-2xl font-bold text-slate-900 leading-tight">
                  {word.jp}
                </span>
                <button
                  type="button"
                  onClick={() => speakJapanese(word.jp)}
                  className="p-1 text-slate-400 hover:text-sky-600 transition-colors cursor-pointer shrink-0"
                  aria-label={`Dengarkan ${word.jp}`}
                >
                  <Volume2 className="w-4 h-4" />
                </button>
              </div>
              <p className="text-xs text-slate-500">Arti: {word.meaning}</p>

              <div className="space-y-1">
                <input
                  type="text"
                  value={val}
                  onChange={(e) => {
                    setInputs((prev) => ({ ...prev, [word.id]: e.target.value }));
                    if (checked) setChecked(false);
                  }}
                  placeholder="Ketik romaji..."
                  aria-label={`Romaji untuk ${word.jp}`}
                  autoCapitalize="none"
                  autoCorrect="off"
                  spellCheck={false}
                  className={`w-full px-2.5 py-1.5 text-sm font-medium bg-white border rounded-lg focus:outline-none focus:ring-2 transition-colors ${
                    correct
                      ? 'border-emerald-400 text-emerald-800 focus:ring-emerald-400'
                      : wrong
                        ? 'border-rose-400 text-rose-800 focus:ring-rose-400'
                        : 'border-slate-200 text-slate-900 focus:ring-sky-500'
                  }`}
                />
                {correct && (
                  <p className="flex items-center gap-1 text-[11px] font-semibold text-emerald-700">
                    <CheckCircle2 className="w-3 h-3" /> Benar!
                  </p>
                )}
                {wrong && (
                  <p className="flex items-center gap-1 text-[11px] font-semibold text-rose-700">
                    <XCircle className="w-3 h-3" /> Jawaban: {word.romaji}
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
        <div className="text-xs sm:text-sm text-slate-600 tabular-nums">
          {checked ? (
            allCorrect ? (
              <span className="font-semibold text-emerald-700">
                Sempurna! {correctCount}/{words.length} kata berhasil kamu baca!
              </span>
            ) : (
              <span>
                Skor: <strong className="text-slate-900">{correctCount}/{words.length}</strong> — periksa yang bertanda merah lalu coba lagi!
              </span>
            )
          ) : (
            <span>Ketik cara baca romaji di bawah setiap kata, lalu cek jawaban.</span>
          )}
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset
          </button>
          <button
            type="submit"
            className="px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-sky-600 hover:bg-sky-700 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Cek Jawaban
          </button>
        </div>
      </div>
    </form>
  );
};
