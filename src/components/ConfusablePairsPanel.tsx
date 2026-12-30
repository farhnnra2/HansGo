import React, { useMemo, useState } from 'react';
import {
  CheckCircle2,
  Flame,
  ListChecks,
  RotateCcw,
  Trophy,
  Volume2,
  XCircle,
} from 'lucide-react';
import { CONFUSABLE_GROUPS } from '../data/confusables';
import { ConfusableGroup, ScriptType } from '../types';
import { playChime, speakJapanese } from '../utils/audio';

interface ConfusablePairsPanelProps {
  onRecordQuizComplete: (score: number, total: number, bestCombo: number, xpEarned: number) => void;
}

interface MiniQuizQuestion {
  group: ConfusableGroup;
  target: { char: string; romaji: string; clue: string };
  options: Array<{ char: string; romaji: string; clue: string }>;
}

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export const ConfusablePairsPanel: React.FC<ConfusablePairsPanelProps> = ({
  onRecordQuizComplete,
}) => {
  const [filter, setFilter] = useState<'all' | ScriptType>('all');
  const [quizActive, setQuizActive] = useState(false);
  const [questions, setQuestions] = useState<MiniQuizQuestion[]>([]);
  const [qIdx, setQIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [bestCombo, setBestCombo] = useState(0);
  const [xp, setXp] = useState(0);
  const [selectedChar, setSelectedChar] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<'none' | 'correct' | 'wrong'>('none');
  const [finished, setFinished] = useState(false);

  const visibleGroups = useMemo(
    () =>
      filter === 'all'
        ? CONFUSABLE_GROUPS
        : CONFUSABLE_GROUPS.filter((g) => g.script === filter),
    [filter],
  );

  const startMiniQuiz = () => {
    const pool = visibleGroups.length > 0 ? visibleGroups : CONFUSABLE_GROUPS;
    const total = Math.min(10, Math.max(6, pool.length));
    const list: MiniQuizQuestion[] = [];
    const shuffledPool = shuffle(pool);
    for (let i = 0; i < total; i++) {
      const group = shuffledPool[i % shuffledPool.length];
      const target = group.items[Math.floor(Math.random() * group.items.length)];
      list.push({
        group,
        target,
        options: shuffle(group.items),
      });
    }

    setQuestions(list);
    setQIdx(0);
    setScore(0);
    setCombo(0);
    setBestCombo(0);
    setXp(0);
    setSelectedChar(null);
    setFeedback('none');
    setFinished(false);
    setQuizActive(true);
  };

  const currentQ = questions[qIdx];

  const handleChoose = (char: string) => {
    if (!currentQ || feedback !== 'none') return;
    setSelectedChar(char);
    const isCorrect = char === currentQ.target.char;
    if (isCorrect) {
      playChime('correct');
      const nextCombo = combo + 1;
      const bonus = nextCombo >= 5 ? 10 : nextCombo >= 3 ? 5 : 0;
      setScore((s) => s + 1);
      setCombo(nextCombo);
      setBestCombo((b) => Math.max(b, nextCombo));
      setXp((x) => x + 15 + bonus);
      setFeedback('correct');
    } else {
      playChime('wrong');
      setCombo(0);
      setFeedback('wrong');
    }
  };

  const handleNext = () => {
    if (qIdx + 1 >= questions.length) {
      setFinished(true);
      playChime('levelup');
      onRecordQuizComplete(score, questions.length, bestCombo, xp);
    } else {
      setQIdx((i) => i + 1);
      setSelectedChar(null);
      setFeedback('none');
    }
  };

  return (
    <div className="space-y-6">
      {/* Filter & Launch Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex items-center gap-1 p-1 bg-slate-200/70 rounded-xl">
          {(
            [
              { id: 'all', label: `Semua (${CONFUSABLE_GROUPS.length})` },
              { id: 'hiragana', label: 'Hiragana' },
              { id: 'katakana', label: 'Katakana' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                setFilter(tab.id);
                setQuizActive(false);
              }}
              className={`px-3.5 py-1.5 text-xs sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                filter === tab.id ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={startMiniQuiz}
          className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-sky-600 hover:bg-sky-700 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <ListChecks className="w-4 h-4" />
          {quizActive ? 'Acak Ulang Mini-Kuis' : 'Mini-Kuis Huruf Mirip'}
        </button>
      </div>

      {/* Mini Quiz Arena */}
      {quizActive && !finished && currentQ && (
        <div className="bg-white border-2 border-sky-200 rounded-2xl p-6 sm:p-8 space-y-6 animate-pop-in">
          <div className="flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm tabular-nums">
            <span className="font-semibold text-slate-700">
              Mini-Kuis Huruf Mirip · Soal {qIdx + 1} / {questions.length}
            </span>
            <div className="flex items-center gap-4">
              {combo >= 2 && (
                <span className="inline-flex items-center gap-1 font-bold text-amber-600">
                  <Flame className="w-4 h-4" />
                  Combo {combo}x
                </span>
              )}
              <span className="font-semibold text-sky-700">+{xp} XP</span>
              <span className="text-slate-500">Benar: {score}</span>
            </div>
          </div>

          <div className="text-center space-y-2 py-2">
            <p className="text-xs font-semibold text-sky-700 capitalize">
              {currentQ.group.script} · {currentQ.group.title}
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
              Manakah huruf untuk “<span className="text-sky-600">{currentQ.target.romaji}</span>”?
            </h2>
            <div className="flex items-center justify-center gap-2 pt-1">
              <button
                type="button"
                onClick={() => speakJapanese(currentQ.target.char)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-sky-700 bg-sky-50 hover:bg-sky-100 rounded-lg cursor-pointer"
              >
                <Volume2 className="w-3.5 h-3.5" />
                Dengar Bunyi
              </button>
              <button
                type="button"
                onClick={() => speakJapanese(currentQ.target.char, 0.6)}
                className="px-2.5 py-1.5 text-xs font-semibold text-sky-700 bg-sky-50 hover:bg-sky-100 rounded-lg cursor-pointer tabular-nums"
              >
                0.6×
              </button>
            </div>
          </div>

          <div
            className={`grid gap-3 max-w-lg mx-auto ${
              currentQ.options.length === 3 ? 'grid-cols-3' : 'grid-cols-2'
            }`}
          >
            {currentQ.options.map((opt) => {
              const isSelected = selectedChar === opt.char;
              const isCorrectOpt = opt.char === currentQ.target.char;
              let style = 'bg-white border-slate-200 hover:border-sky-400 text-slate-900';
              if (feedback !== 'none') {
                if (isCorrectOpt) style = 'bg-emerald-50 border-emerald-400 text-emerald-800';
                else if (isSelected) style = 'bg-rose-50 border-rose-400 text-rose-800';
                else style = 'bg-slate-50 border-slate-200 text-slate-400';
              }
              return (
                <button
                  key={opt.char}
                  type="button"
                  disabled={feedback !== 'none'}
                  onClick={() => handleChoose(opt.char)}
                  className={`py-7 px-4 rounded-2xl border-2 text-center transition-all cursor-pointer disabled:cursor-default ${style}`}
                >
                  <span className="font-jp text-5xl sm:text-6xl font-extrabold leading-none block">
                    {opt.char}
                  </span>
                  {feedback !== 'none' && (
                    <span className="text-xs font-semibold mt-2 block opacity-80">{opt.romaji}</span>
                  )}
                </button>
              );
            })}
          </div>

          {feedback !== 'none' && (
            <div
              className={`rounded-xl p-4 flex flex-wrap items-center justify-between gap-4 animate-pop-in ${
                feedback === 'correct'
                  ? 'bg-emerald-50 border border-emerald-200'
                  : 'bg-rose-50 border border-rose-200'
              }`}
            >
              <div className="space-y-0.5 max-w-lg">
                <p
                  className={`flex items-center gap-1.5 text-sm font-bold ${
                    feedback === 'correct' ? 'text-emerald-800' : 'text-rose-800'
                  }`}
                >
                  {feedback === 'correct' ? (
                    <>
                      <CheckCircle2 className="w-4 h-4" />
                      Jeli banget, benar!
                    </>
                  ) : (
                    <>
                      <XCircle className="w-4 h-4" />
                      Yang benar adalah {currentQ.target.char} ({currentQ.target.romaji})
                    </>
                  )}
                </p>
                <p className="text-xs text-slate-700">{currentQ.target.clue}</p>
              </div>
              <button
                type="button"
                onClick={handleNext}
                className="px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg whitespace-nowrap shrink-0 cursor-pointer"
              >
                {qIdx + 1 >= questions.length ? 'Lihat Hasil' : 'Lanjut →'}
              </button>
            </div>
          )}
        </div>
      )}

      {/* Mini Quiz Summary */}
      {quizActive && finished && (
        <div className="bg-white border border-slate-200 rounded-2xl p-8 text-center space-y-5 animate-pop-in">
          <div className="w-14 h-14 mx-auto rounded-2xl bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-600">
            <Trophy className="w-7 h-7" />
          </div>
          <div className="space-y-1">
            <h2 className="font-display text-2xl font-bold text-slate-900">
              Mini-Kuis Huruf Mirip Selesai!
            </h2>
            <p className="text-sm text-slate-600 tabular-nums">
              Benar <strong className="text-slate-900">{score}/{questions.length}</strong> · +{xp} XP · Combo terbaik {bestCombo}x
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={startMiniQuiz}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-sky-600 hover:bg-sky-700 rounded-xl cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              Main Lagi
            </button>
            <button
              type="button"
              onClick={() => setQuizActive(false)}
              className="px-5 py-2.5 text-sm font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl cursor-pointer"
            >
              Tutup Kuis
            </button>
          </div>
        </div>
      )}

      {/* Side-by-Side Comparison Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {visibleGroups.map((group) => (
          <article
            key={group.id}
            className="bg-white border border-slate-200 rounded-2xl p-5 flex flex-col justify-between gap-4 hover:border-sky-300 transition-colors"
          >
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-display text-base sm:text-lg font-bold text-slate-900">
                {group.title}
              </h3>
              <span className="text-xs font-medium text-slate-500 capitalize">
                {group.script}
              </span>
            </div>

            <div
              className={`grid gap-2.5 ${
                group.items.length === 3 ? 'grid-cols-3' : 'grid-cols-2'
              }`}
            >
              {group.items.map((item) => (
                <div
                  key={item.char}
                  className="rounded-xl bg-slate-50 border border-slate-200/80 p-3 flex flex-col justify-between gap-2"
                >
                  <div className="flex items-start justify-between gap-1">
                    <div>
                      <p className="font-jp text-3xl sm:text-4xl font-extrabold text-sky-600 leading-none">
                        {item.char}
                      </p>
                      <p className="text-xs font-bold text-slate-800 mt-1">{item.romaji}</p>
                    </div>
                    <div className="flex flex-col items-end gap-1 shrink-0">
                      <button
                        type="button"
                        onClick={() => speakJapanese(item.char)}
                        aria-label={`Dengar ${item.char}`}
                        className="p-1 text-slate-400 hover:text-sky-600 cursor-pointer"
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => speakJapanese(item.char, 0.6)}
                        aria-label={`Dengar ${item.char} lambat`}
                        className="px-1 text-[10px] font-semibold text-slate-500 hover:text-sky-700 cursor-pointer tabular-nums"
                      >
                        0.6×
                      </button>
                    </div>
                  </div>
                  <p className="text-[11px] text-slate-600 leading-snug">{item.clue}</p>
                </div>
              ))}
            </div>

            <p className="text-xs text-slate-600 pt-2 border-t border-slate-100 leading-relaxed">
              <strong className="text-slate-800">Trik cepat:</strong> {group.tip}
            </p>
          </article>
        ))}
      </div>
    </div>
  );
};
