import React, { useState } from 'react';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Clock,
  Flame,
  Layers,
  Play,
  Shuffle,
  Trophy,
  Zap,
} from 'lucide-react';
import { ALL_HIRAGANA, HIRAGANA_BASIC, HIRAGANA_COLUMNS, HIRAGANA_COMBOS, HIRAGANA_DAKUTEN } from '../data/hiragana';
import { ALL_KATAKANA, KATAKANA_BASIC, KATAKANA_COLUMNS, KATAKANA_COMBOS, KATAKANA_DAKUTEN } from '../data/katakana';
import { SENTENCE_EXERCISES } from '../data/sentences';
import { VOCABULARY_ITEMS } from '../data/vocabulary';
import { HiraganaGroup, NavTab, PracticeMode, UserProgress } from '../types';
import { BADGES, DAILY_QUESTS, getDueSrsIds, getLevelInfo } from '../utils/storage';

interface RoadmapViewProps {
  progress: UserProgress;
  onNavigate: (tab: NavTab) => void;
  onOpenHiraganaColumn: (col: HiraganaGroup) => void;
  onOpenKatakanaColumn: (col: HiraganaGroup) => void;
  onOpenPractice: (mode: PracticeMode, deck?: string) => void;
  onClaimQuest: (questId: string, xpReward: number) => void;
}

export const RoadmapView: React.FC<RoadmapViewProps> = ({
  progress,
  onNavigate,
  onOpenHiraganaColumn,
  onOpenKatakanaColumn,
  onOpenPractice,
  onClaimQuest,
}) => {
  const [mapScript, setMapScript] = useState<'hiragana' | 'katakana'>('hiragana');
  const levelInfo = getLevelInfo(progress.xp);

  const hiraBasicDone = HIRAGANA_BASIC.filter((k) => progress.masteredKana.includes(k.id)).length;
  const hiraVarDone = [...HIRAGANA_DAKUTEN, ...HIRAGANA_COMBOS].filter((k) =>
    progress.masteredKana.includes(k.id),
  ).length;
  const kataBasicDone = KATAKANA_BASIC.filter((k) => progress.masteredKana.includes(k.id)).length;
  const kataAllDone = ALL_KATAKANA.filter((k) => progress.masteredKana.includes(k.id)).length;
  const vocabDone = VOCABULARY_ITEMS.filter((v) => progress.masteredVocab.includes(v.id)).length;
  const sentencesDone = progress.completedSentences.length;
  const dueCount = getDueSrsIds(progress).length;
  const totalKanaDone = progress.masteredKana.length;

  // Determine the next recommended column to learn
  const nextColumn =
    HIRAGANA_COLUMNS.find((col) => {
      const colChars = HIRAGANA_BASIC.filter((k) => k.row === col.id);
      return colChars.some((k) => !progress.masteredKana.includes(k.id));
    }) ?? HIRAGANA_COLUMNS[0];

  const phases = [
    {
      step: '01',
      title: 'Hiragana Dasar',
      desc: '46 huruf utama dalam 10 kolom, lengkap dengan mnemonic mudah diingat dan papan latihan menulis.',
      done: hiraBasicDone,
      total: HIRAGANA_BASIC.length,
      actionLabel: hiraBasicDone === HIRAGANA_BASIC.length ? 'Ulang Hiragana' : `Lanjut: ${nextColumn.title.split(' ')[0]} ${nextColumn.label.split(' ')[0]}`,
      onClick: () => onOpenHiraganaColumn(nextColumn.id),
    },
    {
      step: '02',
      title: 'Variasi Hiragana (Dakuten & っ)',
      desc: 'Kuasai tanda getar (゛/゜), bunyi gabungan seperti きゃ/しゃ, dan jeda cepat っ untuk membaca kata asli Jepang.',
      done: hiraVarDone,
      total: HIRAGANA_DAKUTEN.length + HIRAGANA_COMBOS.length,
      actionLabel: 'Buka Variasi',
      onClick: () => onNavigate('hiragana'),
    },
    {
      step: '03',
      title: 'Katakana Dasar & Variasi',
      desc: '46 huruf dasar, dakuten, kombinasi ャュョ, jeda kecil ッ, serta vokal panjang (ー) lengkap dengan latihan baca kata serapan.',
      done: kataAllDone,
      total: KATAKANA_BASIC.length + KATAKANA_DAKUTEN.length + KATAKANA_COMBOS.length,
      actionLabel: 'Belajar Katakana',
      onClick: () => onNavigate('katakana'),
    },
    {
      step: '04',
      title: 'Kosakata Sehari-hari',
      desc: 'Sapaan, makanan, tempat, waktu, dan frasa emas sehari-hari lengkap dengan audio pelafalan dan contoh kalimat.',
      done: vocabDone,
      total: VOCABULARY_ITEMS.length,
      actionLabel: 'Buka Kosakata',
      onClick: () => onNavigate('vocab'),
    },
    {
      step: '05',
      title: 'Partikel & Kalimat Pertama',
      desc: 'Pahami partikel penting (は, を, の, に, で, か), pola kalimat sopan, dan latihan interaktif menyusun kalimat Jepang pertamamu.',
      done: sentencesDone,
      total: SENTENCE_EXERCISES.length,
      actionLabel: 'Susun Kalimat',
      onClick: () => onNavigate('sentences'),
    },
  ];

  return (
    <div className="space-y-10 pb-16">
      {/* Hero Section with crisp wave-paper aesthetic */}
      <section className="bg-wave-paper border-b border-slate-200/80">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-10 pb-8 sm:pt-14 sm:pb-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Left Copy */}
            <div className="lg:col-span-7 flex flex-col justify-center space-y-5">
              <p className="text-xs sm:text-sm font-semibold text-sky-700">
                Panduan Bahasa Jepang dari Nol · <span className="font-jp">ゼロからはじめる</span>
              </p>
              <h1
                className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 leading-[1.12]"
                style={{ textWrap: 'balance' }}
              >
                Bingung mulai dari mana? Ikuti jalur seru di HansGo.
              </h1>
              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                Belajar Hiragana, Katakana, sampai kosakata harian satu langkah kecil setiap hari—lengkap dengan mnemonic mudah diingat, papan tulis interaktif, flashcard, dan kuis berhadiah XP.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => onOpenHiraganaColumn(nextColumn.id)}
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-sky-600 hover:bg-sky-700 rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Play className="w-4 h-4 fill-current" />
                  {hiraBasicDone === 0 ? 'Mulai dari Kolom あ' : `Lanjut Belajar (${nextColumn.label})`}
                </button>
                <button
                  type="button"
                  onClick={() => onOpenPractice('flashcard', 'hiragana-basic')}
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-slate-700 bg-white border border-slate-200 hover:border-sky-300 hover:text-sky-700 rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Layers className="w-4 h-4" />
                  Main Flashcard
                </button>
              </div>
            </div>

            {/* Right Clean Typographic Showcase Card */}
            <div className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-6 flex flex-col justify-between gap-6">
              <div className="flex items-center justify-between text-xs text-slate-500">
                <span className="font-semibold text-slate-700">Kartu Huruf Hari Ini</span>
                <span>Tahap 1 · Kolom {nextColumn.label}</span>
              </div>

              <div className="grid grid-cols-5 gap-2 py-2">
                {HIRAGANA_BASIC.filter((k) => k.row === nextColumn.id).map((k) => {
                  const done = progress.masteredKana.includes(k.id);
                  return (
                    <button
                      key={k.id}
                      type="button"
                      onClick={() => onOpenHiraganaColumn(nextColumn.id)}
                      className={`aspect-square rounded-xl border flex flex-col items-center justify-center transition-all cursor-pointer ${
                        done
                          ? 'bg-emerald-50 border-emerald-200 text-emerald-700'
                          : 'bg-sky-50/70 border-sky-100 text-sky-600 hover:bg-sky-100 hover:border-sky-300'
                      }`}
                    >
                      <span className="font-jp text-2xl sm:text-3xl font-bold leading-none">{k.char}</span>
                      <span className="text-[11px] font-semibold mt-1 opacity-80">{k.romaji}</span>
                    </button>
                  );
                })}
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-4 text-xs sm:text-sm">
                <span className="text-slate-600">{nextColumn.description}</span>
              </div>
            </div>
          </div>

          {/* 4-Column Horizontal Metric Strip */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mt-8">
            <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-2">
              <div className="flex items-center justify-between text-xs text-slate-500">
                <span>Level {levelInfo.level} · {levelInfo.title}</span>
                <Zap className="w-4 h-4 text-sky-600" />
              </div>
              <p className="font-display text-2xl font-bold text-slate-900 tabular-nums">
                {progress.xp} <span className="text-sm font-medium text-slate-500">XP</span>
              </p>
              <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-sky-600 transition-all duration-300"
                  style={{ width: `${levelInfo.progressPct}%` }}
                />
              </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-2">
              <div className="flex items-center justify-between text-xs text-slate-500">
                <span>Streak Belajar</span>
                <Flame className="w-4 h-4 text-amber-500" />
              </div>
              <p className="font-display text-2xl font-bold text-slate-900 tabular-nums">
                {progress.streak} <span className="text-sm font-medium text-slate-500">hari</span>
              </p>
              <p className="text-xs text-slate-500">Combo terbaik: {progress.bestCombo}x</p>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-2">
              <div className="flex items-center justify-between text-xs text-slate-500">
                <span>Huruf Dikuasai</span>
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              </div>
              <p className="font-display text-2xl font-bold text-slate-900 tabular-nums">
                {totalKanaDone} <span className="text-sm font-medium text-slate-500">/ {ALL_HIRAGANA.length + ALL_KATAKANA.length}</span>
              </p>
              <p className="text-xs text-slate-500 tabular-nums">
                Hira: {hiraBasicDone}/46 · Kata: {kataBasicDone}/46
              </p>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-2">
              <div className="flex items-center justify-between text-xs text-slate-500">
                <span>Kosakata Dikuasai</span>
                <Trophy className="w-4 h-4 text-sky-600" />
              </div>
              <p className="font-display text-2xl font-bold text-slate-900 tabular-nums">
                {vocabDone} <span className="text-sm font-medium text-slate-500">/ {VOCABULARY_ITEMS.length}</span>
              </p>
              <p className="text-xs text-slate-500 tabular-nums">
                Kuis selesai: {progress.quizzesCompleted} kali
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Container */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-12">
        {/* SRS Due Review & Confusable Quick Strip */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <button
            type="button"
            onClick={() => onOpenPractice('flashcard', dueCount > 0 ? 'review' : 'hiragana-basic')}
            className={`text-left rounded-2xl border p-5 flex items-center justify-between gap-4 transition-colors cursor-pointer ${
              dueCount > 0
                ? 'bg-sky-50/80 border-sky-300 hover:bg-sky-100/70'
                : 'bg-white border-slate-200 hover:border-sky-300'
            }`}
          >
            <div className="flex items-start gap-3.5">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${dueCount > 0 ? 'bg-sky-600 text-white' : 'bg-slate-100 text-slate-600'}`}>
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <p className="font-display text-base font-bold text-slate-900 tabular-nums">
                  {dueCount > 0 ? `${dueCount} kartu siap diulas hari ini` : 'Jadwal ulasan SRS aman!'}
                </p>
                <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
                  {dueCount > 0
                    ? 'Sistem pengulangan berkala menandai kartu ini agar makin menempel di ingatan.'
                    : 'Buka flashcard untuk terus menambah kartu ke jadwal ulasan otomatis.'}
                </p>
              </div>
            </div>
            <ArrowRight className="w-5 h-5 text-sky-700 shrink-0" />
          </button>

          <button
            type="button"
            onClick={() => onOpenPractice('confusable')}
            className="text-left bg-white border border-slate-200 hover:border-sky-300 rounded-2xl p-5 flex items-center justify-between gap-4 transition-colors cursor-pointer"
          >
            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 border border-amber-200/70 flex items-center justify-center shrink-0">
                <Shuffle className="w-5 h-5" />
              </div>
              <div>
                <p className="font-display text-base font-bold text-slate-900">
                  Latihan Khusus Huruf Mirip
                </p>
                <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
                  Bedakan cepat pasangan jebakan seperti <span className="font-jp font-semibold">あ/お, ね/れ/わ, シ/ツ, ン/ソ</span>.
                </p>
              </div>
            </div>
            <ArrowRight className="w-5 h-5 text-slate-400 shrink-0" />
          </button>
        </section>

        {/* Structured 5-Stage Learning Roadmap */}
        <section className="space-y-5">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
                Urutan Belajar Terstruktur
              </h2>
              <p className="text-sm sm:text-base text-slate-600 mt-1">
                Ikuti nomor 01 sampai 05 agar kamu tidak bingung harus mulai dari huruf apa dulu.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {phases.map((phase, idx) => {
              const pct = phase.total > 0 ? Math.round((phase.done / phase.total) * 100) : 0;
              const isLastOdd = idx === phases.length - 1 && phases.length % 2 === 1;
              return (
                <article
                  key={phase.step}
                  className={`bg-white border border-slate-200 rounded-2xl p-6 flex flex-col justify-between gap-5 hover:border-sky-300 transition-colors ${
                    isLastOdd ? 'md:col-span-2' : ''
                  }`}
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between text-xs text-slate-500 tabular-nums">
                      <span className="font-semibold text-sky-700">Tahap {phase.step}</span>
                      <span>
                        {phase.done} / {phase.total} ({pct}%)
                      </span>
                    </div>
                    <h3 className="font-display text-xl font-bold text-slate-900">{phase.title}</h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{phase.desc}</p>
                  </div>

                  <div className="space-y-3">
                    <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className={`h-full transition-all duration-300 ${
                          pct === 100 ? 'bg-emerald-500' : 'bg-sky-500'
                        }`}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                    <button
                      type="button"
                      onClick={phase.onClick}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-700 hover:text-sky-800 group cursor-pointer"
                    >
                      <span>{phase.actionLabel}</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* 10-Column Kana Journey Strip */}
        <section className="space-y-4">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900">
                Peta 10 Kolom {mapScript === 'hiragana' ? 'Hiragana' : 'Katakana'}
              </h2>
              <p className="text-sm text-slate-600 mt-0.5">
                Klik salah satu kolom untuk langsung belajar hurufnya sekaligus latihan membaca.
              </p>
            </div>
            <div className="inline-flex items-center gap-1 p-1 bg-slate-200/70 rounded-lg">
              <button
                type="button"
                onClick={() => setMapScript('hiragana')}
                className={`px-3 py-1 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  mapScript === 'hiragana' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Hiragana
              </button>
              <button
                type="button"
                onClick={() => setMapScript('katakana')}
                className={`px-3 py-1 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  mapScript === 'katakana' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Katakana
              </button>
            </div>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-5 lg:grid-cols-10 gap-2.5">
            {(mapScript === 'hiragana' ? HIRAGANA_COLUMNS : KATAKANA_COLUMNS).map((col, idx) => {
              const sourceList = mapScript === 'hiragana' ? HIRAGANA_BASIC : KATAKANA_BASIC;
              const chars = sourceList.filter((k) => k.row === col.id);
              const doneCount = chars.filter((k) => progress.masteredKana.includes(k.id)).length;
              const isAllDone = doneCount === chars.length;
              const nextForScript =
                (mapScript === 'hiragana' ? HIRAGANA_COLUMNS : KATAKANA_COLUMNS).find((c) => {
                  const list = sourceList.filter((k) => k.row === c.id);
                  return list.some((k) => !progress.masteredKana.includes(k.id));
                }) ?? (mapScript === 'hiragana' ? HIRAGANA_COLUMNS[0] : KATAKANA_COLUMNS[0]);
              const isNext = col.id === nextForScript.id && !isAllDone;
              return (
                <button
                  key={`${mapScript}-${col.id}`}
                  type="button"
                  onClick={() =>
                    mapScript === 'hiragana'
                      ? onOpenHiraganaColumn(col.id)
                      : onOpenKatakanaColumn(col.id)
                  }
                  className={`p-3 rounded-xl border text-left transition-all cursor-pointer flex flex-col justify-between gap-2 ${
                    isAllDone
                      ? 'bg-emerald-50/70 border-emerald-200 hover:border-emerald-400'
                      : isNext
                        ? 'bg-sky-50 border-sky-400 ring-1 ring-sky-200'
                        : 'bg-white border-slate-200 hover:border-sky-300'
                  }`}
                >
                  <div className="flex items-center justify-between text-[11px] text-slate-500 tabular-nums">
                    <span>{idx + 1}</span>
                    {isAllDone && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />}
                  </div>
                  <p className="font-jp text-2xl font-bold text-slate-900 leading-none">
                    {chars[0].char}
                  </p>
                  <div className="text-[11px] font-medium text-slate-600 tabular-nums">
                    {col.id.toUpperCase()} · {doneCount}/{chars.length}
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Bottom Split: Misi Harian & Lencana Pencapaian */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Misi Harian */}
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-6 space-y-5">
            <div className="flex items-center justify-between gap-4">
              <div>
                <h2 className="font-display text-xl font-bold text-slate-900">Misi Harian</h2>
                <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
                  Selesaikan target ringan hari ini untuk bonus XP ekstra.
                </p>
              </div>
              <Zap className="w-5 h-5 text-amber-500 shrink-0" />
            </div>

            <div className="divide-y divide-slate-100">
              {DAILY_QUESTS.map((q) => {
                const current = Math.min(q.goal, q.current(progress));
                const reached = current >= q.goal;
                const claimed = progress.claimedQuests.includes(q.id);
                const pct = Math.round((current / q.goal) * 100);
                return (
                  <div key={q.id} className="py-4 first:pt-0 last:pb-0 flex flex-wrap items-center justify-between gap-4">
                    <div className="flex-1 min-w-[200px] space-y-1.5">
                      <div className="flex items-center justify-between text-sm">
                        <span className="font-semibold text-slate-900">{q.title}</span>
                        <span className="text-xs text-slate-500 tabular-nums">
                          {current}/{q.goal} · +{q.xpReward} XP
                        </span>
                      </div>
                      <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                        <div
                          className={`h-full transition-all duration-300 ${reached ? 'bg-emerald-500' : 'bg-sky-500'}`}
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                    <button
                      type="button"
                      disabled={!reached || claimed}
                      onClick={() => onClaimQuest(q.id, q.xpReward)}
                      className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                        claimed
                          ? 'bg-emerald-50 text-emerald-700 cursor-default'
                          : reached
                            ? 'bg-amber-500 hover:bg-amber-600 text-white cursor-pointer'
                            : 'bg-slate-100 text-slate-400 cursor-not-allowed'
                      }`}
                    >
                      {claimed ? 'Diklaim' : reached ? `Klaim +${q.xpReward} XP` : 'Belum Selesai'}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Lencana */}
          <div className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
            <div className="flex items-center justify-between gap-3">
              <div>
                <h2 className="font-display text-xl font-bold text-slate-900">Lencana</h2>
                <p className="text-xs sm:text-sm text-slate-500 mt-0.5 tabular-nums">
                  {progress.unlockedBadges.length} dari {BADGES.length} terbuka
                </p>
              </div>
              <Award className="w-5 h-5 text-sky-600 shrink-0" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {BADGES.map((badge) => {
                const unlocked = progress.unlockedBadges.includes(badge.id);
                return (
                  <div
                    key={badge.id}
                    className={`p-3.5 rounded-xl border transition-colors ${
                      unlocked
                        ? 'bg-sky-50/60 border-sky-200'
                        : 'bg-slate-50/60 border-slate-200/70 opacity-70'
                    }`}
                  >
                    <p className={`text-sm font-semibold ${unlocked ? 'text-sky-900' : 'text-slate-600'}`}>
                      {badge.title}
                    </p>
                    <p className="text-xs text-slate-500 mt-0.5 leading-snug">{badge.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
