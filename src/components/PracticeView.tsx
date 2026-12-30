import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  Flame,
  Headphones,
  Keyboard,
  Layers,
  ListChecks,
  RotateCcw,
  Shuffle,
  Trophy,
  Volume2,
  XCircle,
} from 'lucide-react';
import { ALL_HIRAGANA, HIRAGANA_BASIC, HIRAGANA_COMBOS, HIRAGANA_DAKUTEN } from '../data/hiragana';
import { ALL_KATAKANA, KATAKANA_BASIC, KATAKANA_COMBOS, KATAKANA_DAKUTEN } from '../data/katakana';
import { VOCABULARY_ITEMS } from '../data/vocabulary';
import { HiraganaGroup, KanaChar, PracticeMode, QuizType, UserProgress } from '../types';
import { playChime, speakJapanese } from '../utils/audio';
import { getDueSrsIds, previewIntervalLabel } from '../utils/storage';
import { ConfusablePairsPanel } from './ConfusablePairsPanel';

interface PracticeViewProps {
  initialMode: PracticeMode;
  initialDeck?: string;
  initialColumns?: HiraganaGroup[];
  progress: UserProgress;
  onRecordFlashcard: (itemId: string, isVocab: boolean, status: 'again' | 'good' | 'easy') => void;
  onRecordQuizComplete: (score: number, total: number, bestCombo: number, xpEarned: number) => void;
}

interface CardItem {
  id: string;
  front: string;
  subFront?: string;
  answer: string;
  altAnswers?: string[];
  meaning?: string;
  hint: string;
  audioText: string;
  isVocab: boolean;
}

const DECK_OPTIONS = [
  { id: 'hiragana-basic', label: 'Hiragana Dasar (46)' },
  { id: 'hiragana-var', label: 'Hiragana Variasi' },
  { id: 'katakana-basic', label: 'Katakana Dasar (46)' },
  { id: 'katakana-var', label: 'Katakana Variasi' },
  { id: 'vocab-all', label: 'Kosakata Sehari-hari' },
  { id: 'review', label: 'Jadwal Ulasan (SRS)' },
];

const COLUMN_LIST: HiraganaGroup[] = ['a', 'k', 's', 't', 'n', 'h', 'm', 'y', 'r', 'w'];

function kanaToCard(k: KanaChar): CardItem {
  return {
    id: k.id,
    front: k.char,
    answer: k.romaji,
    altAnswers: k.altRomaji,
    meaning: k.exampleWord ? `${k.exampleWord.jp} — ${k.exampleWord.meaning}` : undefined,
    hint: k.mnemonic,
    audioText: k.char,
    isVocab: false,
  };
}

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export const PracticeView: React.FC<PracticeViewProps> = ({
  initialMode,
  initialDeck = 'hiragana-basic',
  initialColumns,
  progress,
  onRecordFlashcard,
  onRecordQuizComplete,
}) => {
  const [mode, setMode] = useState<PracticeMode>(initialMode);
  const [deckId, setDeckId] = useState<string>(initialDeck);
  const [selectedCols, setSelectedCols] = useState<HiraganaGroup[]>(initialColumns ?? []);

  // Sync incoming navigation shortcuts
  useEffect(() => {
    setMode(initialMode);
    if (initialDeck) setDeckId(initialDeck);
    setSelectedCols(initialColumns ?? []);
  }, [initialMode, initialDeck, initialColumns]);

  const dueIds = useMemo(() => getDueSrsIds(progress), [progress]);
  const isColumnScopable = deckId === 'hiragana-basic' || deckId === 'katakana-basic';

  const toggleColumn = (col: HiraganaGroup) => {
    setQuizActive(false);
    setSelectedCols((prev) =>
      prev.includes(col) ? prev.filter((c) => c !== col) : [...prev, col],
    );
  };

  const buildDeckCards = useCallback(
    (id: string, cols: HiraganaGroup[] = selectedCols): CardItem[] => {
      if (id === 'hiragana-basic') {
        const list =
          cols.length > 0
            ? HIRAGANA_BASIC.filter((k) => cols.includes(k.row as HiraganaGroup))
            : HIRAGANA_BASIC;
        return list.map(kanaToCard);
      }
      if (id === 'hiragana-var') return [...HIRAGANA_DAKUTEN, ...HIRAGANA_COMBOS].map(kanaToCard);
      if (id === 'katakana-basic') {
        const list =
          cols.length > 0
            ? KATAKANA_BASIC.filter((k) => cols.includes(k.row as HiraganaGroup))
            : KATAKANA_BASIC;
        return list.map(kanaToCard);
      }
      if (id === 'katakana-var') return [...KATAKANA_DAKUTEN, ...KATAKANA_COMBOS].map(kanaToCard);
      if (id === 'vocab-all') {
        return VOCABULARY_ITEMS.map((v) => ({
          id: v.id,
          front: v.jp,
          subFront: v.category,
          answer: v.romaji,
          meaning: v.meaning,
          hint: v.note,
          audioText: v.jp,
          isVocab: true,
        }));
      }
      // Spaced Repetition (SRS) due review queue
      const dueSet = new Set(dueIds);
      const reviewK = [...ALL_HIRAGANA, ...ALL_KATAKANA]
        .filter((k) => dueSet.has(k.id))
        .map(kanaToCard);
      const reviewV = VOCABULARY_ITEMS.filter((v) => dueSet.has(v.id)).map((v) => ({
        id: v.id,
        front: v.jp,
        answer: v.romaji,
        meaning: v.meaning,
        hint: v.note,
        audioText: v.jp,
        isVocab: true,
      }));
      return [...reviewK, ...reviewV];
    },
    [dueIds, selectedCols],
  );

  /* ---------------- FLASHCARD STATE ---------------- */
  const [flashQueue, setFlashQueue] = useState<CardItem[]>([]);
  const [flashIndex, setFlashIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [flashReviewed, setFlashReviewed] = useState(0);
  const [flashDone, setFlashDone] = useState(false);

  const buildDeckCardsRef = React.useRef(buildDeckCards);
  buildDeckCardsRef.current = buildDeckCards;
  const colsKey = selectedCols.slice().sort().join(',');

  const startFlashSession = useCallback(
    (targetDeck: string) => {
      const pool = shuffle(buildDeckCardsRef.current(targetDeck)).slice(0, 12);
      setFlashQueue(pool);
      setFlashIndex(0);
      setIsFlipped(false);
      setFlashReviewed(0);
      setFlashDone(false);
    },
    [],
  );

  useEffect(() => {
    if (mode === 'flashcard') {
      startFlashSession(deckId);
    }
  }, [mode, deckId, colsKey, startFlashSession]);

  const activeCard = flashQueue[flashIndex];

  const handleRateCard = useCallback(
    (status: 'again' | 'good' | 'easy') => {
      if (!activeCard) return;
      playChime(status === 'again' ? 'flip' : 'correct');
      onRecordFlashcard(activeCard.id, activeCard.isVocab, status);

      let nextQueue = [...flashQueue];
      if (status === 'again') {
        // Re-insert card 2 slots later for active recall
        const insertAt = Math.min(flashIndex + 3, nextQueue.length);
        nextQueue.splice(insertAt, 0, activeCard);
      }

      setFlashQueue(nextQueue);
      setFlashReviewed((r) => r + 1);
      setIsFlipped(false);

      if (flashIndex + 1 >= nextQueue.length) {
        setFlashDone(true);
        playChime('levelup');
      } else {
        setFlashIndex((i) => i + 1);
      }
    },
    [activeCard, flashQueue, flashIndex, onRecordFlashcard],
  );

  // Keyboard shortcuts for flashcards (Space = flip, 1/2/3 = rate)
  useEffect(() => {
    if (mode !== 'flashcard' || flashDone || !activeCard) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.code === 'Space') {
        e.preventDefault();
        setIsFlipped((f) => {
          playChime('flip');
          return !f;
        });
      } else if (isFlipped && e.key === '1') {
        handleRateCard('again');
      } else if (isFlipped && e.key === '2') {
        handleRateCard('good');
      } else if (isFlipped && e.key === '3') {
        handleRateCard('easy');
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mode, flashDone, activeCard, isFlipped, handleRateCard]);

  /* ---------------- QUIZ STATE ---------------- */
  const [quizType, setQuizType] = useState<QuizType>('choice');
  const [quizActive, setQuizActive] = useState(false);
  const [quizQuestions, setQuizQuestions] = useState<Array<{ card: CardItem; options: CardItem[] }>>([]);
  const [qIndex, setQIndex] = useState(0);
  const [qScore, setQScore] = useState(0);
  const [qCombo, setQCombo] = useState(0);
  const [qBestCombo, setQBestCombo] = useState(0);
  const [qXp, setQXp] = useState(0);
  const [selectedOptId, setSelectedOptId] = useState<string | null>(null);
  const [typedAnswer, setTypedAnswer] = useState('');
  const [qFeedback, setQFeedback] = useState<'none' | 'correct' | 'wrong'>('none');
  const [quizFinished, setQuizFinished] = useState(false);

  const quizDeckPool = useMemo(() => {
    const raw = buildDeckCards(deckId);
    if (raw.length > 0) return raw;
    return HIRAGANA_BASIC.map(kanaToCard);
  }, [buildDeckCards, deckId]);

  const distractorSource = useMemo(() => {
    if (quizDeckPool.length >= 4) return quizDeckPool;
    if (deckId === 'katakana-basic') return KATAKANA_BASIC.map(kanaToCard);
    return HIRAGANA_BASIC.map(kanaToCard);
  }, [quizDeckPool, deckId]);

  const startQuiz = () => {
    const count = Math.min(10, quizDeckPool.length);
    const chosen = shuffle(quizDeckPool).slice(0, count);
    const questions = chosen.map((card) => {
      const samePoolDistractors = shuffle(
        quizDeckPool.filter((c) => c.id !== card.id && c.answer !== card.answer),
      );
      const needed = 3 - samePoolDistractors.length;
      const extraDistractors =
        needed > 0
          ? shuffle(
              distractorSource.filter(
                (c) =>
                  c.id !== card.id &&
                  c.answer !== card.answer &&
                  !samePoolDistractors.some((d) => d.id === c.id),
              ),
            ).slice(0, needed)
          : [];
      const distractors = [...samePoolDistractors.slice(0, 3), ...extraDistractors];
      return { card, options: shuffle([card, ...distractors]) };
    });

    setQuizQuestions(questions);
    setQIndex(0);
    setQScore(0);
    setQCombo(0);
    setQBestCombo(0);
    setQXp(0);
    setSelectedOptId(null);
    setTypedAnswer('');
    setQFeedback('none');
    setQuizFinished(false);
    setQuizActive(true);

    if (quizType === 'listening' && questions[0]) {
      setTimeout(() => speakJapanese(questions[0].card.audioText), 250);
    }
  };

  const currentQ = quizQuestions[qIndex];

  const handleAnswerResult = (isCorrect: boolean) => {
    if (qFeedback !== 'none') return;
    if (isCorrect) {
      playChime('correct');
      const newCombo = qCombo + 1;
      const bonus = newCombo >= 5 ? 10 : newCombo >= 3 ? 5 : 0;
      setQScore((s) => s + 1);
      setQCombo(newCombo);
      setQBestCombo((b) => Math.max(b, newCombo));
      setQXp((x) => x + 15 + bonus);
      setQFeedback('correct');
    } else {
      playChime('wrong');
      setQCombo(0);
      setQFeedback('wrong');
    }
  };

  const handleTypingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentQ || qFeedback !== 'none') return;
    const clean = typedAnswer.trim().toLowerCase().replace(/\s+/g, '');
    const correct =
      clean === currentQ.card.answer.toLowerCase().replace(/\s+/g, '') ||
      (currentQ.card.altAnswers?.some((a) => clean === a.toLowerCase()) ?? false);
    handleAnswerResult(correct);
  };

  const handleNextQuestion = () => {
    if (qIndex + 1 >= quizQuestions.length) {
      setQuizFinished(true);
      playChime('levelup');
      onRecordQuizComplete(qScore, quizQuestions.length, qBestCombo, qXp);
    } else {
      const nextIdx = qIndex + 1;
      setQIndex(nextIdx);
      setSelectedOptId(null);
      setTypedAnswer('');
      setQFeedback('none');
      if (quizType === 'listening' && quizQuestions[nextIdx]) {
        setTimeout(() => speakJapanese(quizQuestions[nextIdx].card.audioText), 180);
      }
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-7 pb-16">
      {/* Header + Mode Switcher */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-1">
          <p className="text-xs font-semibold text-sky-700">Arena Gamifikasi</p>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Latihan & Kuis
          </h1>
          <p className="text-sm text-slate-600">
            Uji ingatanmu lewat flashcard interaktif atau kuis berhadiah XP & combo streak.
          </p>
        </div>

        <div className="inline-flex flex-wrap items-center gap-1 p-1 bg-slate-200/70 rounded-xl">
          <button
            type="button"
            onClick={() => setMode('flashcard')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              mode === 'flashcard' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Layers className="w-4 h-4" />
            Flashcard
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('quiz');
              setQuizActive(false);
            }}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              mode === 'quiz' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <ListChecks className="w-4 h-4" />
            Kuis XP
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('confusable');
              setQuizActive(false);
            }}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              mode === 'confusable' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Shuffle className="w-4 h-4" />
            Huruf Mirip
          </button>
        </div>
      </div>

      {/* Deck Selector (hidden in Huruf Mirip mode) */}
      {mode !== 'confusable' && (
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            {DECK_OPTIONS.map((deck) => {
              const isReview = deck.id === 'review';
              return (
                <button
                  key={deck.id}
                  type="button"
                  onClick={() => {
                    setDeckId(deck.id);
                    setSelectedCols([]);
                    setQuizActive(false);
                  }}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer tabular-nums ${
                    deckId === deck.id
                      ? 'bg-sky-600 border-sky-600 text-white'
                      : 'bg-white border-slate-200 text-slate-700 hover:border-sky-300'
                  }`}
                >
                  {deck.label}
                  {isReview ? ` (${dueIds.length})` : ''}
                </button>
              );
            })}
          </div>

          {/* Scoped Column Filter for Basic Hiragana/Katakana */}
          {isColumnScopable && (
            <div className="flex flex-wrap items-center gap-1.5 text-xs">
              <span className="font-semibold text-slate-500 mr-1">Filter kolom:</span>
              <button
                type="button"
                onClick={() => {
                  setSelectedCols([]);
                  setQuizActive(false);
                }}
                className={`px-2.5 py-1 rounded-md font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  selectedCols.length === 0
                    ? 'bg-slate-900 text-white'
                    : 'bg-white border border-slate-200 text-slate-600 hover:border-sky-300'
                }`}
              >
                Semua (46)
              </button>
              {COLUMN_LIST.map((col) => {
                const active = selectedCols.includes(col);
                return (
                  <button
                    key={col}
                    type="button"
                    onClick={() => toggleColumn(col)}
                    className={`px-2.5 py-1 rounded-md font-semibold uppercase transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-sky-600 text-white'
                        : 'bg-white border border-slate-200 text-slate-600 hover:border-sky-300'
                    }`}
                  >
                    {col}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* ================= HURUF MIRIP MODE ================= */}
      {mode === 'confusable' && (
        <ConfusablePairsPanel onRecordQuizComplete={onRecordQuizComplete} />
      )}

      {/* ================= FLASHCARD MODE ================= */}
      {mode === 'flashcard' && (
        <div className="space-y-6">
          {flashQueue.length === 0 ? (
            <div className="bg-white border border-slate-200 rounded-2xl p-10 text-center space-y-3">
              <p className="font-display text-lg font-bold text-slate-900">
                Belum ada kartu yang perlu diulang!
              </p>
              <p className="text-sm text-slate-600">
                Hebat! Pilih dek Hiragana, Katakana, atau Kosakata di atas untuk mulai berlatih.
              </p>
            </div>
          ) : flashDone ? (
            <div className="bg-white border border-slate-200 rounded-2xl p-8 sm:p-12 text-center space-y-5 animate-pop-in">
              <div className="w-14 h-14 mx-auto rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600">
                <Trophy className="w-7 h-7" />
              </div>
              <div className="space-y-1">
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
                  Sesi Flashcard Selesai!
                </h2>
                <p className="text-sm text-slate-600 tabular-nums">
                  Kamu baru saja mengulas {flashReviewed} kartu. Pertahankan semangat belajarmu!
                </p>
              </div>
              <button
                type="button"
                onClick={() => startFlashSession(deckId)}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-sky-600 hover:bg-sky-700 rounded-xl transition-colors cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                Putar Sesi Baru
              </button>
            </div>
          ) : (
            <>
              {/* Progress Bar */}
              <div className="flex items-center justify-between gap-4 text-xs font-medium text-slate-500 tabular-nums">
                <span>
                  Kartu {flashIndex + 1} dari {flashQueue.length}
                </span>
                <span>Spasi untuk balik · 1/2/3 untuk menilai</span>
              </div>
              <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden -mt-4">
                <div
                  className="h-full bg-sky-600 transition-all duration-300"
                  style={{ width: `${Math.round(((flashIndex + 1) / flashQueue.length) * 100)}%` }}
                />
              </div>

              {/* 3D Flip Card */}
              {activeCard && (
                <div className="perspective-1000 w-full max-w-xl mx-auto">
                  <div
                    role="button"
                    tabIndex={0}
                    onClick={() => {
                      playChime('flip');
                      setIsFlipped((f) => !f);
                    }}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        playChime('flip');
                        setIsFlipped((f) => !f);
                      }
                    }}
                    className={`relative w-full min-h-[340px] preserve-3d cursor-pointer select-none ${
                      isFlipped ? 'rotate-y-180' : ''
                    }`}
                    aria-label="Flashcard interaktif, klik untuk membalik"
                  >
                    {/* Front Face */}
                    <div className="absolute inset-0 backface-hidden bg-white border-2 border-slate-200 hover:border-sky-300 rounded-2xl p-8 flex flex-col items-center justify-between transition-colors">
                      <div className="w-full flex items-center justify-between text-xs text-slate-400">
                        <span>{activeCard.isVocab ? 'Kosakata' : 'Kana'}</span>
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              speakJapanese(activeCard.audioText);
                            }}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-sky-700 bg-sky-50 hover:bg-sky-100 rounded-lg transition-colors cursor-pointer"
                          >
                            <Volume2 className="w-3.5 h-3.5" />
                            Dengar
                          </button>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              speakJapanese(activeCard.audioText, 0.6);
                            }}
                            className="px-2 py-1.5 text-xs font-semibold text-sky-700 bg-sky-50 hover:bg-sky-100 rounded-lg transition-colors cursor-pointer tabular-nums"
                            title="Putar lambat (0.6x)"
                          >
                            0.6×
                          </button>
                        </div>
                      </div>

                      <div className="my-auto text-center">
                        <p
                          className="font-jp font-extrabold text-slate-900 leading-tight"
                          style={{ fontSize: activeCard.front.length > 3 ? '2.75rem' : activeCard.front.length > 1 ? '3.75rem' : '6rem' }}
                        >
                          {activeCard.front}
                        </p>
                      </div>

                      <p className="text-xs font-medium text-slate-400">
                        Klik kartu (atau tekan Spasi) untuk melihat jawaban
                      </p>
                    </div>

                    {/* Back Face */}
                    <div className="absolute inset-0 backface-hidden rotate-y-180 bg-sky-50 border-2 border-sky-300 rounded-2xl p-8 flex flex-col items-center justify-between text-center">
                      <div className="w-full flex items-center justify-between text-xs text-sky-700">
                        <span className="font-jp font-bold text-base">{activeCard.front}</span>
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              speakJapanese(activeCard.audioText);
                            }}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-sky-700 bg-white border border-sky-200 hover:bg-sky-100 rounded-lg transition-colors cursor-pointer"
                          >
                            <Volume2 className="w-3.5 h-3.5" />
                            Dengar
                          </button>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              speakJapanese(activeCard.audioText, 0.6);
                            }}
                            className="px-2 py-1.5 text-xs font-semibold text-sky-700 bg-white border border-sky-200 hover:bg-sky-100 rounded-lg transition-colors cursor-pointer tabular-nums"
                            title="Putar lambat (0.6x)"
                          >
                            0.6×
                          </button>
                        </div>
                      </div>

                      <div className="space-y-2.5 my-auto">
                        <p className="font-display text-4xl sm:text-5xl font-extrabold text-sky-700">
                          {activeCard.answer}
                        </p>
                        {activeCard.meaning && (
                          <p className="text-base font-semibold text-slate-800">{activeCard.meaning}</p>
                        )}
                        <p className="text-xs sm:text-sm text-slate-600 max-w-md leading-relaxed pt-2">
                          {activeCard.hint}
                        </p>
                      </div>

                      <span className="text-xs text-sky-700 font-medium">
                        Seberapa mudah kamu mengingatnya?
                      </span>
                    </div>
                  </div>
                </div>
              )}

              {/* Rating Buttons with Live SRS Interval Preview */}
              <div className="max-w-xl mx-auto grid grid-cols-3 gap-3">
                <button
                  type="button"
                  disabled={!isFlipped}
                  onClick={() => handleRateCard('again')}
                  className="py-3 px-2 sm:px-3 text-xs sm:text-sm font-semibold rounded-xl border border-rose-200 bg-rose-50 text-rose-700 hover:bg-rose-100 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer flex flex-col items-center gap-0.5"
                >
                  <span>Ulangi</span>
                  <span className="text-[11px] font-medium opacity-80 tabular-nums">
                    ({activeCard ? previewIntervalLabel(progress.srsSchedule[activeCard.id], 'again') : '10 mnt'})
                  </span>
                </button>
                <button
                  type="button"
                  disabled={!isFlipped}
                  onClick={() => handleRateCard('good')}
                  className="py-3 px-2 sm:px-3 text-xs sm:text-sm font-semibold rounded-xl border border-amber-200 bg-amber-50 text-amber-800 hover:bg-amber-100 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer flex flex-col items-center gap-0.5"
                >
                  <span>Hampir Hafal</span>
                  <span className="text-[11px] font-medium opacity-80 tabular-nums">
                    {activeCard ? previewIntervalLabel(progress.srsSchedule[activeCard.id], 'good') : '1 hr'} · +5 XP
                  </span>
                </button>
                <button
                  type="button"
                  disabled={!isFlipped}
                  onClick={() => handleRateCard('easy')}
                  className="py-3 px-2 sm:px-3 text-xs sm:text-sm font-semibold rounded-xl border border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer flex flex-col items-center gap-0.5"
                >
                  <span>Sudah Hafal</span>
                  <span className="text-[11px] font-medium opacity-80 tabular-nums">
                    {activeCard ? previewIntervalLabel(progress.srsSchedule[activeCard.id], 'easy') : '3 hr'} · +10 XP
                  </span>
                </button>
              </div>
            </>
          )}
        </div>
      )}

      {/* ================= QUIZ MODE ================= */}
      {mode === 'quiz' && !quizActive && (
        <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="space-y-1">
            <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900">
              Pilih Gaya Kuis
            </h2>
            <p className="text-sm text-slate-600">
              Setiap sesi terdiri dari {Math.min(10, quizDeckPool.length)} soal cepat. Kumpulkan combo benar beruntun untuk bonus XP!
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              {
                id: 'choice' as QuizType,
                icon: ListChecks,
                title: 'Pilihan Ganda',
                desc: 'Lihat huruf atau kata Jepang, lalu pilih cara baca romaji yang tepat.',
              },
              {
                id: 'typing' as QuizType,
                icon: Keyboard,
                title: 'Ketik Romaji',
                desc: 'Ketik langsung cara baca romajinya tanpa bantuan pilihan ganda!',
              },
              {
                id: 'listening' as QuizType,
                icon: Headphones,
                title: 'Dengar & Tebak',
                desc: 'Latih pendengaranmu: putar suara bahasa Jepang lalu pilih karakter yang benar.',
              },
            ].map((opt) => {
              const Icon = opt.icon;
              const selected = quizType === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setQuizType(opt.id)}
                  className={`p-5 rounded-xl border text-left space-y-2.5 transition-all cursor-pointer ${
                    selected
                      ? 'bg-sky-50 border-sky-400 ring-1 ring-sky-200'
                      : 'bg-slate-50/60 border-slate-200 hover:border-sky-300'
                  }`}
                >
                  <Icon className={`w-5 h-5 ${selected ? 'text-sky-600' : 'text-slate-500'}`} />
                  <p className="font-display text-base font-bold text-slate-900">{opt.title}</p>
                  <p className="text-xs text-slate-600 leading-relaxed">{opt.desc}</p>
                </button>
              );
            })}
          </div>

          <div className="pt-2">
            <button
              type="button"
              onClick={startQuiz}
              className="px-6 py-3 text-sm font-semibold text-white bg-sky-600 hover:bg-sky-700 rounded-xl transition-colors cursor-pointer"
            >
              Mulai Tantangan Kuis
            </button>
          </div>
        </div>
      )}

      {/* ACTIVE QUIZ ARENA */}
      {mode === 'quiz' && quizActive && !quizFinished && currentQ && (
        <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6 animate-pop-in">
          {/* Top quiz HUD */}
          <div className="flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm tabular-nums">
            <span className="font-semibold text-slate-700">
              Soal {qIndex + 1} / {quizQuestions.length}
            </span>
            <div className="flex items-center gap-4">
              {qCombo >= 2 && (
                <span className="inline-flex items-center gap-1 font-bold text-amber-600">
                  <Flame className="w-4 h-4" />
                  Combo {qCombo}x
                </span>
              )}
              <span className="font-semibold text-sky-700">+{qXp} XP</span>
              <span className="text-slate-500">Benar: {qScore}</span>
            </div>
          </div>

          <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden -mt-3">
            <div
              className="h-full bg-sky-600 transition-all duration-300"
              style={{ width: `${Math.round(((qIndex + (qFeedback !== 'none' ? 1 : 0)) / quizQuestions.length) * 100)}%` }}
            />
          </div>

          {/* Question Prompt */}
          <div className="py-6 text-center space-y-3">
            <p className="text-xs sm:text-sm font-medium text-slate-500">
              {quizType === 'listening'
                ? 'Dengarkan suara berikut, lalu pilih huruf atau kata yang cocok:'
                : quizType === 'typing'
                  ? 'Ketik cara baca romaji dari karakter berikut:'
                  : 'Apa cara baca yang benar untuk karakter ini?'}
            </p>

            {quizType === 'listening' ? (
              <div className="flex flex-col items-center gap-3 py-2">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => speakJapanese(currentQ.card.audioText)}
                    className="inline-flex items-center gap-2.5 px-6 py-4 rounded-2xl bg-sky-600 hover:bg-sky-700 text-white font-semibold transition-colors cursor-pointer"
                  >
                    <Volume2 className="w-6 h-6" />
                    Putar Suara Lagi
                  </button>
                  <button
                    type="button"
                    onClick={() => speakJapanese(currentQ.card.audioText, 0.6)}
                    className="px-4 py-4 rounded-2xl bg-sky-50 border border-sky-200 hover:bg-sky-100 text-sky-700 font-bold text-sm transition-colors cursor-pointer tabular-nums"
                    title="Putar lambat (0.6x)"
                  >
                    0.6×
                  </button>
                </div>
                {qFeedback !== 'none' && (
                  <p className="font-jp text-3xl font-bold text-slate-900 mt-2">
                    {currentQ.card.front} ({currentQ.card.answer})
                  </p>
                )}
              </div>
            ) : (
              <div className="flex items-center justify-center gap-4">
                <span
                  className={`font-jp font-extrabold text-slate-900 leading-none ${
                    qFeedback === 'wrong' ? 'animate-shake text-rose-600' : ''
                  }`}
                  style={{ fontSize: currentQ.card.front.length > 3 ? '3rem' : currentQ.card.front.length > 1 ? '4rem' : '5.5rem' }}
                >
                  {currentQ.card.front}
                </span>
                <div className="flex flex-col gap-1.5">
                  <button
                    type="button"
                    onClick={() => speakJapanese(currentQ.card.audioText)}
                    aria-label="Putar audio"
                    className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-500 hover:text-sky-600 hover:border-sky-300 transition-colors cursor-pointer"
                  >
                    <Volume2 className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => speakJapanese(currentQ.card.audioText, 0.6)}
                    aria-label="Putar audio lambat"
                    className="px-2 py-1 rounded-lg bg-slate-50 border border-slate-200 text-[11px] font-semibold text-sky-700 hover:bg-sky-50 hover:border-sky-300 transition-colors cursor-pointer tabular-nums"
                  >
                    0.6×
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Answer Input Area */}
          {quizType === 'typing' ? (
            <form onSubmit={handleTypingSubmit} className="max-w-sm mx-auto space-y-3">
              <input
                type="text"
                value={typedAnswer}
                onChange={(e) => setTypedAnswer(e.target.value)}
                disabled={qFeedback !== 'none'}
                autoFocus
                placeholder="Ketik romaji (contoh: a, shi, neko)"
                autoCapitalize="none"
                autoCorrect="off"
                spellCheck={false}
                className="w-full px-4 py-3 text-center text-lg font-semibold border-2 border-slate-200 rounded-xl focus:outline-none focus:border-sky-500 disabled:bg-slate-50"
              />
              {qFeedback === 'none' && (
                <button
                  type="submit"
                  className="w-full py-3 text-sm font-semibold text-white bg-sky-600 hover:bg-sky-700 rounded-xl transition-colors cursor-pointer"
                >
                  Cek Jawaban
                </button>
              )}
            </form>
          ) : (
            <div className="grid grid-cols-2 gap-3 max-w-xl mx-auto">
              {currentQ.options.map((opt) => {
                const isSelected = selectedOptId === opt.id;
                const isCorrectOpt = opt.id === currentQ.card.id;
                let style = 'bg-white border-slate-200 hover:border-sky-400 text-slate-900';
                if (qFeedback !== 'none') {
                  if (isCorrectOpt) style = 'bg-emerald-50 border-emerald-400 text-emerald-800';
                  else if (isSelected) style = 'bg-rose-50 border-rose-400 text-rose-800';
                  else style = 'bg-slate-50 border-slate-200 text-slate-400';
                }
                return (
                  <button
                    key={opt.id}
                    type="button"
                    disabled={qFeedback !== 'none'}
                    onClick={() => {
                      setSelectedOptId(opt.id);
                      handleAnswerResult(isCorrectOpt);
                    }}
                    className={`p-4 rounded-xl border-2 text-center transition-all cursor-pointer disabled:cursor-default ${style}`}
                  >
                    <p className={quizType === 'listening' ? 'font-jp text-3xl font-bold' : 'text-lg sm:text-xl font-bold'}>
                      {quizType === 'listening' ? opt.front : opt.answer}
                    </p>
                    {quizType === 'choice' && opt.meaning && currentQ.card.isVocab && (
                      <p className="text-xs text-slate-500 mt-1">{opt.meaning}</p>
                    )}
                  </button>
                );
              })}
            </div>
          )}

          {/* Instant Feedback & Next */}
          {qFeedback !== 'none' && (
            <div
              className={`rounded-xl p-4 flex flex-wrap items-center justify-between gap-4 animate-pop-in ${
                qFeedback === 'correct'
                  ? 'bg-emerald-50 border border-emerald-200'
                  : 'bg-rose-50 border border-rose-200'
              }`}
            >
              <div className="space-y-0.5">
                <p
                  className={`flex items-center gap-1.5 text-sm font-bold ${
                    qFeedback === 'correct' ? 'text-emerald-800' : 'text-rose-800'
                  }`}
                >
                  {qFeedback === 'correct' ? (
                    <>
                      <CheckCircle2 className="w-4 h-4" />
                      Mantap, benar!
                    </>
                  ) : (
                    <>
                      <XCircle className="w-4 h-4" />
                      Jawaban benar: {currentQ.card.answer}
                    </>
                  )}
                </p>
                <p className="text-xs text-slate-600">{currentQ.card.hint}</p>
              </div>
              <button
                type="button"
                onClick={handleNextQuestion}
                className="px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {qIndex + 1 >= quizQuestions.length ? 'Lihat Hasil' : 'Soal Berikutnya →'}
              </button>
            </div>
          )}
        </div>
      )}

      {/* QUIZ SUMMARY */}
      {mode === 'quiz' && quizFinished && (
        <div className="bg-white border border-slate-200 rounded-2xl p-8 sm:p-12 text-center space-y-6 animate-pop-in">
          <div className="w-16 h-16 mx-auto rounded-2xl bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-600">
            <Trophy className="w-8 h-8" />
          </div>
          <div className="space-y-1.5">
            <h2 className="font-display text-3xl font-extrabold text-slate-900">
              {qScore >= 8 ? 'Sugoi! Hebat Banget!' : qScore >= 5 ? 'Bagus! Terus Berlatih!' : 'Awal yang Bagus!'}
            </h2>
            <p className="text-sm text-slate-600">
              Kamu menjawab benar <strong className="text-slate-900">{qScore}</strong> dari{' '}
              <strong className="text-slate-900">{quizQuestions.length}</strong> soal.
            </p>
          </div>
          <div className="grid grid-cols-3 gap-3 max-w-md mx-auto">
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
              <p className="text-xs text-slate-500">Akurasi</p>
              <p className="font-display text-xl font-bold text-slate-900 tabular-nums">
                {Math.round((qScore / quizQuestions.length) * 100)}%
              </p>
            </div>
            <div className="p-3 rounded-xl bg-sky-50 border border-sky-200">
              <p className="text-xs text-sky-700">Total XP</p>
              <p className="font-display text-xl font-bold text-sky-800 tabular-nums">+{qXp}</p>
            </div>
            <div className="p-3 rounded-xl bg-amber-50 border border-amber-200">
              <p className="text-xs text-amber-700">Combo Terbaik</p>
              <p className="font-display text-xl font-bold text-amber-800 tabular-nums">{qBestCombo}x</p>
            </div>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={startQuiz}
              className="px-5 py-2.5 text-sm font-semibold text-white bg-sky-600 hover:bg-sky-700 rounded-xl transition-colors cursor-pointer"
            >
              Main Kuis Lagi
            </button>
            <button
              type="button"
              onClick={() => setQuizActive(false)}
              className="px-5 py-2.5 text-sm font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors cursor-pointer"
            >
              Ganti Mode Kuis
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
