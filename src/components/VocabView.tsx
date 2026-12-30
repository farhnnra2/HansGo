import React, { useMemo, useState } from 'react';
import { CheckCircle2, Eye, EyeOff, Layers, Search, Volume2 } from 'lucide-react';
import { READING_DRILLS } from '../data/hiragana';
import { VOCAB_CATEGORIES, VOCABULARY_ITEMS } from '../data/vocabulary';
import { PracticeMode, UserProgress, VocabCategory, VocabItem } from '../types';
import { speakJapanese } from '../utils/audio';
import { ColumnDrillPanel } from './ColumnDrillPanel';

interface VocabViewProps {
  progress: UserProgress;
  onToggleMasterVocab: (item: VocabItem) => void;
  onCompleteDrill: (drillKey: string, xpBonus: number) => void;
  onOpenPractice: (mode: PracticeMode, deck: string) => void;
}

export const VocabView: React.FC<VocabViewProps> = ({
  progress,
  onToggleMasterVocab,
  onCompleteDrill,
  onOpenPractice,
}) => {
  const [category, setCategory] = useState<VocabCategory | 'all'>('all');
  const [search, setSearch] = useState('');
  const [showRomaji, setShowRomaji] = useState(true);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return VOCABULARY_ITEMS.filter((item) => {
      if (category !== 'all' && item.category !== category) return false;
      if (!q) return true;
      return (
        item.jp.includes(q) ||
        item.romaji.toLowerCase().includes(q) ||
        item.meaning.toLowerCase().includes(q)
      );
    });
  }, [category, search]);

  const masteredCount = VOCABULARY_ITEMS.filter((v) => progress.masteredVocab.includes(v.id)).length;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-8 pb-16">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-1.5">
          <p className="text-xs font-semibold text-sky-700 tabular-nums">
            Tahap 4 · {masteredCount}/{VOCABULARY_ITEMS.length} kosakata dikuasai
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Kosakata Sehari-hari
          </h1>
          <p className="text-sm sm:text-base text-slate-600 max-w-2xl">
            Mulai pakai Hiragana & Katakana yang sudah kamu pelajari lewat kata-kata yang paling sering diucapkan setiap hari di Jepang.
          </p>
        </div>

        <button
          type="button"
          onClick={() => onOpenPractice('flashcard', 'vocab-all')}
          className="inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-sky-600 hover:bg-sky-700 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Layers className="w-4 h-4" />
          Flashcard Kosakata
        </button>
      </div>

      {/* Controls Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="flex items-center gap-1 p-1 bg-slate-200/70 rounded-xl overflow-x-auto">
          {VOCAB_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setCategory(cat.id)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                category === cat.id
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <div className="relative flex-1 md:w-52">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Cari kata..."
              className="w-full pl-9 pr-3 py-1.5 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500"
            />
          </div>
          <button
            type="button"
            onClick={() => setShowRomaji((v) => !v)}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              showRomaji
                ? 'bg-white border-slate-200 text-slate-700 hover:border-sky-300'
                : 'bg-sky-50 border-sky-300 text-sky-700'
            }`}
          >
            {showRomaji ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
            {showRomaji ? 'Romaji Tampil' : 'Tantang Baca!'}
          </button>
        </div>
      </div>

      {/* Vocabulary Grid */}
      {filtered.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-2xl p-10 text-center text-sm text-slate-500">
          Tidak ada kosakata yang cocok dengan pencarianmu.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filtered.map((item) => {
            const mastered = progress.masteredVocab.includes(item.id);
            return (
              <article
                key={item.id}
                className={`rounded-2xl border p-5 flex flex-col justify-between gap-4 transition-colors ${
                  mastered
                    ? 'bg-emerald-50/40 border-emerald-200'
                    : 'bg-white border-slate-200 hover:border-sky-300'
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="space-y-1 min-w-0">
                    <p className="font-jp text-2xl sm:text-3xl font-bold text-slate-900 leading-tight">
                      {item.jp}
                    </p>
                    {showRomaji && (
                      <p className="text-sm font-semibold text-sky-700">{item.romaji}</p>
                    )}
                    <p className="text-base font-medium text-slate-800">{item.meaning}</p>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => speakJapanese(item.jp)}
                      aria-label={`Dengarkan ${item.jp}`}
                      title="Kecepatan normal"
                      className="p-2 text-slate-500 hover:text-sky-600 bg-slate-50 hover:bg-sky-50 border border-slate-200 rounded-lg transition-colors cursor-pointer"
                    >
                      <Volume2 className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => speakJapanese(item.jp, 0.6)}
                      aria-label={`Dengarkan ${item.jp} lambat`}
                      title="Putar lambat (0.6x)"
                      className="px-2 py-2 text-[11px] font-semibold text-sky-700 bg-slate-50 hover:bg-sky-50 border border-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer tabular-nums"
                    >
                      0.6×
                    </button>
                    <button
                      type="button"
                      onClick={() => onToggleMasterVocab(item)}
                      aria-label={mastered ? 'Batal tandai hafal' : 'Tandai sudah hafal'}
                      className={`inline-flex items-center gap-1 px-2.5 py-2 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        mastered
                          ? 'bg-emerald-100 border-emerald-300 text-emerald-800'
                          : 'bg-white border-slate-200 text-slate-600 hover:border-sky-300 hover:text-sky-700'
                      }`}
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      {mastered ? 'Hafal' : 'Tandai'}
                    </button>
                  </div>
                </div>

                {/* Example & fun note */}
                <div className="pt-3 border-t border-slate-100 space-y-2 text-xs sm:text-sm">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-jp text-slate-800 font-medium">{item.exampleJp}</p>
                      {showRomaji && (
                        <p className="text-xs text-slate-500">{item.exampleRomaji}</p>
                      )}
                      <p className="text-xs text-slate-600 mt-0.5">{item.exampleId}</p>
                    </div>
                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        type="button"
                        onClick={() => speakJapanese(item.exampleJp)}
                        className="p-1.5 text-slate-400 hover:text-sky-600 transition-colors cursor-pointer shrink-0"
                        aria-label="Dengarkan contoh kalimat"
                        title="Kecepatan normal"
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => speakJapanese(item.exampleJp, 0.6)}
                        className="px-1.5 py-0.5 text-[10px] font-semibold text-slate-500 hover:text-sky-700 hover:bg-sky-50 rounded transition-colors cursor-pointer shrink-0 tabular-nums"
                        aria-label="Dengarkan contoh kalimat lambat"
                        title="Putar lambat (0.6x)"
                      >
                        0.6×
                      </button>
                    </div>
                  </div>
                  <p className="text-xs text-slate-500">{item.note}</p>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Final Reading Challenge */}
      <ColumnDrillPanel
        title="Tantangan Baca Campuran"
        subtitle="Uji kemampuan membaca Hiragana dasar, dakuten, kombinasi, dan っ kecil lewat 8 kosakata pilihan."
        words={READING_DRILLS.filter((d) => d.row === 'final').slice(0, 8)}
        drillKey="drill-final-mix"
        isCompleted={progress.completedDrills.includes('drill-final-mix')}
        onComplete={onCompleteDrill}
      />
    </div>
  );
};
