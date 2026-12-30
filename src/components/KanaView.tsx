import React, { useMemo, useState } from 'react';
import { CheckCircle2, Layers, Volume2 } from 'lucide-react';
import {
  HIRAGANA_BASIC,
  HIRAGANA_COLUMNS,
  HIRAGANA_COMBOS,
  HIRAGANA_DAKUTEN,
  READING_DRILLS,
} from '../data/hiragana';
import {
  KATAKANA_BASIC,
  KATAKANA_COLUMNS,
  KATAKANA_COMBOS,
  KATAKANA_DAKUTEN,
  KATAKANA_DRILLS,
} from '../data/katakana';
import { HiraganaGroup, KanaChar, PracticeMode, ScriptType, UserProgress } from '../types';
import { speakJapanese } from '../utils/audio';
import { ColumnDrillPanel } from './ColumnDrillPanel';

interface KanaViewProps {
  script: ScriptType;
  progress: UserProgress;
  selectedColumn?: HiraganaGroup;
  onChangeColumn?: (col: HiraganaGroup) => void;
  onSelectKana: (kana: KanaChar, list: KanaChar[]) => void;
  onCompleteDrill: (drillKey: string, xpBonus: number) => void;
  onOpenPractice: (mode: PracticeMode, deck: string, columns?: HiraganaGroup[]) => void;
}

type SubTab = 'basic' | 'dakuten' | 'combo' | 'sokuon';

export const KanaView: React.FC<KanaViewProps> = ({
  script,
  progress,
  selectedColumn = 'a',
  onChangeColumn,
  onSelectKana,
  onCompleteDrill,
  onOpenPractice,
}) => {
  const [subTab, setSubTab] = useState<SubTab>('basic');
  const [showPair, setShowPair] = useState(false);

  const basicList = script === 'hiragana' ? HIRAGANA_BASIC : KATAKANA_BASIC;
  const dakutenList = script === 'hiragana' ? HIRAGANA_DAKUTEN : KATAKANA_DAKUTEN;
  const comboList = script === 'hiragana' ? HIRAGANA_COMBOS : KATAKANA_COMBOS;
  const columnList = script === 'hiragana' ? HIRAGANA_COLUMNS : KATAKANA_COLUMNS;
  const allDrills = script === 'hiragana' ? READING_DRILLS : KATAKANA_DRILLS;

  const activeList = useMemo(() => {
    if (subTab === 'dakuten') return dakutenList;
    if (subTab === 'combo') return comboList;
    return basicList;
  }, [subTab, basicList, dakutenList, comboList]);

  const masteredInBasic = basicList.filter((k) => progress.masteredKana.includes(k.id)).length;

  // Build standard 10-column x 5-row Gojuon grid for Overview
  const vowels: Array<'a' | 'i' | 'u' | 'e' | 'o'> = ['a', 'i', 'u', 'e', 'o'];
  const colOrder: HiraganaGroup[] = ['a', 'k', 's', 't', 'n', 'h', 'm', 'y', 'r', 'w'];

  const getCellKana = (col: HiraganaGroup, vowel: string): KanaChar | undefined => {
    if (col === 'y') {
      if (vowel === 'a') return basicList.find((k) => k.row === 'y' && k.vowel === 'ya');
      if (vowel === 'u') return basicList.find((k) => k.row === 'y' && k.vowel === 'yu');
      if (vowel === 'o') return basicList.find((k) => k.row === 'y' && k.vowel === 'yo');
      return undefined;
    }
    if (col === 'w' && vowel === 'e') {
      return basicList.find((k) => k.row === 'w' && k.vowel === 'n');
    }
    return basicList.find((k) => k.row === col && k.vowel === vowel);
  };

  const drillWords = useMemo(() => {
    if (subTab === 'sokuon') return allDrills.filter((d) => d.row === 'sokuon');
    return allDrills.filter((d) => d.row === selectedColumn);
  }, [allDrills, subTab, selectedColumn]);

  const currentColInfo = columnList.find((c) => c.id === selectedColumn) ?? columnList[0];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-8 pb-16">
      {/* Page Header */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-1.5">
          <p className="text-xs font-semibold text-sky-700 tabular-nums">
            {script === 'hiragana' ? 'Tahap 1 & 2' : 'Tahap 3'} · {masteredInBasic}/{basicList.length} huruf dasar dikuasai
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            {script === 'hiragana' ? 'Belajar Hiragana (ひらがな)' : 'Belajar Katakana (カタカナ)'}
          </h1>
          <p className="text-sm sm:text-base text-slate-600 max-w-2xl">
            {script === 'hiragana'
              ? 'Klik huruf mana saja untuk membuka mnemonic, audio pelafalan, dan papan latihan menulis.'
              : 'Katakana punya bunyi yang sama persis dengan Hiragana, namun berbentuk tegas untuk menulis kata serapan & nama asing.'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => onOpenPractice('flashcard', script === 'hiragana' ? 'hiragana-basic' : 'katakana-basic')}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-sky-600 hover:bg-sky-700 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Layers className="w-4 h-4" />
            Flashcard {script === 'hiragana' ? 'Hiragana' : 'Katakana'}
          </button>
        </div>
      </div>

      {/* Sub-navigation Segmented Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex flex-wrap items-center gap-1 p-1 bg-slate-200/70 rounded-xl">
          <button
            type="button"
            onClick={() => setSubTab('basic')}
            className={`px-3.5 py-1.5 text-xs sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              subTab === 'basic' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Dasar ({basicList.length})
          </button>
          <button
            type="button"
            onClick={() => setSubTab('dakuten')}
            className={`px-3.5 py-1.5 text-xs sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              subTab === 'dakuten' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Dakuten & Handakuten
          </button>
          <button
            type="button"
            onClick={() => setSubTab('combo')}
            className={`px-3.5 py-1.5 text-xs sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              subTab === 'combo' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {script === 'hiragana' ? 'Kombinasi (ゃゅょ)' : 'Kombinasi (ャュョ)'}
          </button>
          <button
            type="button"
            onClick={() => setSubTab('sokuon')}
            className={`px-3.5 py-1.5 text-xs sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              subTab === 'sokuon' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {script === 'hiragana' ? 'Jeda Kecil (っ)' : 'Jeda (ッ) & Panjang (ー)'}
          </button>
        </div>

        {subTab !== 'sokuon' && (
          <button
            type="button"
            onClick={() => setShowPair((p) => !p)}
            className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              showPair
                ? 'bg-sky-50 border-sky-300 text-sky-700'
                : 'bg-white border-slate-200 text-slate-600 hover:text-slate-900'
            }`}
          >
            {showPair
              ? `Sembunyikan ${script === 'hiragana' ? 'Katakana' : 'Hiragana'}`
              : `Tampilkan Pasangan ${script === 'hiragana' ? 'Katakana' : 'Hiragana'}`}
          </button>
        )}
      </div>

      {/* TAB: Basic 10-column Gojuon Overview + Focused Column Study */}
      {subTab === 'basic' && (
        <div className="space-y-8">
          {/* Interactive Gojuon Chart */}
          <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-6 overflow-x-auto">
            <div className="min-w-[680px]">
              <div className="grid grid-cols-11 gap-2 mb-2 text-center text-xs font-semibold text-sky-700">
                <div className="py-1 text-slate-400">Vokal</div>
                {colOrder.map((col) => {
                  const isSelected = selectedColumn === col;
                  return (
                    <button
                      key={col}
                      type="button"
                      onClick={() => onChangeColumn?.(col)}
                      className={`py-1.5 rounded-lg uppercase tracking-wide transition-colors cursor-pointer ${
                        isSelected
                          ? 'bg-sky-600 text-white'
                          : 'bg-sky-50 text-sky-700 hover:bg-sky-100'
                      }`}
                    >
                      {col === 'a' ? '∅' : col}
                    </button>
                  );
                })}
              </div>

              <div className="space-y-2">
                {vowels.map((vowel) => (
                  <div key={vowel} className="grid grid-cols-11 gap-2 items-stretch">
                    <div className="flex items-center justify-center rounded-lg bg-slate-50 text-xs font-bold uppercase text-slate-500">
                      {vowel}
                    </div>
                    {colOrder.map((col) => {
                      const kana = getCellKana(col, vowel);
                      if (!kana) {
                        return <div key={`${col}-${vowel}`} className="rounded-xl bg-slate-50/50" />;
                      }
                      const mastered = progress.masteredKana.includes(kana.id);
                      const isColHighlight = selectedColumn === col;
                      return (
                        <button
                          key={kana.id}
                          type="button"
                          onClick={() => {
                            onSelectKana(kana, basicList);
                            onChangeColumn?.(col);
                          }}
                          className={`group relative rounded-xl border py-2.5 px-1 flex flex-col items-center justify-center transition-all cursor-pointer ${
                            mastered
                              ? 'bg-emerald-50/70 border-emerald-200 hover:border-emerald-400'
                              : isColHighlight
                                ? 'bg-sky-50/70 border-sky-300 hover:border-sky-500'
                                : 'bg-white border-slate-200 hover:border-sky-400 hover:bg-sky-50/40'
                          }`}
                        >
                          {mastered && (
                            <CheckCircle2
                              className="w-3.5 h-3.5 text-emerald-600 absolute top-1.5 right-1.5"
                              aria-label="Sudah dikuasai"
                            />
                          )}
                          <span className="font-jp text-2xl font-bold text-slate-900 group-hover:text-sky-700 leading-none">
                            {kana.char}
                          </span>
                          <span className="text-[11px] font-semibold text-slate-500 mt-1">
                            {kana.romaji}
                          </span>
                          {showPair && kana.pairChar && (
                            <span className="font-jp text-[11px] text-sky-600 font-medium leading-none mt-0.5">
                              {kana.pairChar}
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                ))}
              </div>
              <p className="text-xs text-slate-500 mt-4">
                Tip: Kotak hijau menandakan huruf sudah kamu kuasai. Klik huruf apa saja untuk belajar cara menulis dan mendengar suaranya.
              </p>
            </div>
          </div>

          {/* Focused Column Lesson Cards + Reading Drill (Both Hiragana & Katakana) */}
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900">
                  {currentColInfo.title}
                </h2>
                <p className="text-sm text-slate-600">{currentColInfo.description}</p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <div className="flex items-center gap-1 overflow-x-auto pb-1">
                  {columnList.map((col) => (
                    <button
                      key={col.id}
                      type="button"
                      onClick={() => onChangeColumn?.(col.id)}
                      className={`px-2.5 py-1 text-xs font-semibold rounded-md whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                        selectedColumn === col.id
                          ? 'bg-sky-600 text-white'
                          : 'bg-white border border-slate-200 text-slate-600 hover:border-sky-300'
                      }`}
                    >
                      {col.id.toUpperCase()}
                    </button>
                  ))}
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() =>
                      onOpenPractice(
                        'quiz',
                        script === 'hiragana' ? 'hiragana-basic' : 'katakana-basic',
                        [selectedColumn],
                      )
                    }
                    className="px-3 py-1.5 text-xs font-semibold text-sky-700 bg-sky-50 border border-sky-200 hover:bg-sky-100 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Kuis Kolom Ini
                  </button>
                  {colOrder.indexOf(selectedColumn) > 0 && (
                    <button
                      type="button"
                      onClick={() =>
                        onOpenPractice(
                          'quiz',
                          script === 'hiragana' ? 'hiragana-basic' : 'katakana-basic',
                          colOrder.slice(0, colOrder.indexOf(selectedColumn) + 1),
                        )
                      }
                      className="px-3 py-1.5 text-xs font-semibold text-slate-700 bg-white border border-slate-200 hover:border-sky-300 hover:text-sky-700 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Kuis s/d {selectedColumn.toUpperCase()}
                    </button>
                  )}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
              {basicList.filter((k) => k.row === selectedColumn).map((kana) => {
                const mastered = progress.masteredKana.includes(kana.id);
                return (
                  <div
                    key={kana.id}
                    onClick={() => onSelectKana(kana, basicList)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        onSelectKana(kana, basicList);
                      }
                    }}
                    className={`rounded-2xl border p-4 flex flex-col justify-between gap-3 transition-all cursor-pointer ${
                      mastered
                        ? 'bg-emerald-50/40 border-emerald-200 hover:border-emerald-400'
                        : 'bg-white border-slate-200 hover:border-sky-400'
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <span className="font-jp text-5xl font-extrabold text-sky-600 leading-none">
                        {kana.char}
                      </span>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          speakJapanese(kana.char);
                        }}
                        className="p-1.5 text-slate-400 hover:text-sky-600 hover:bg-sky-50 rounded-lg transition-colors cursor-pointer"
                        aria-label={`Dengar ${kana.char}`}
                      >
                        <Volume2 className="w-4 h-4" />
                      </button>
                    </div>
                    <div className="space-y-1">
                      <p className="text-sm font-bold text-slate-900">
                        {kana.romaji} · <span className="font-medium text-slate-600">{kana.mnemonicTitle}</span>
                      </p>
                      <p className="text-xs text-slate-500 line-clamp-2">{kana.mnemonic}</p>
                    </div>
                    <div className="text-[11px] font-semibold text-sky-700">
                      {mastered ? '✓ Sudah dikuasai' : 'Buka & latihan menulis →'}
                    </div>
                  </div>
                );
              })}
            </div>

            {drillWords.length > 0 && (
              <ColumnDrillPanel
                title={`Ayo Latihan Membaca! (Kolom ${currentColInfo.id.toUpperCase()})`}
                subtitle={
                  script === 'hiragana'
                    ? 'Ketik romaji dari kata-kata bahasa Jepang asli di bawah ini untuk menguji ingatanmu.'
                    : 'Ketik romaji dari kata serapan dan kosakata Katakana di bawah ini!'
                }
                words={drillWords}
                drillKey={`drill-${script}-${selectedColumn}`}
                isCompleted={progress.completedDrills.includes(`drill-${script}-${selectedColumn}`)}
                onComplete={onCompleteDrill}
              />
            )}
          </div>

          {/* Katakana tip note */}
          {script === 'katakana' && (
            <div className="bg-sky-50/60 border border-sky-200/70 rounded-2xl p-5 space-y-2">
              <h2 className="font-display text-lg font-bold text-slate-900">
                Tips Cepat Membedakan Katakana Mirip
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-slate-700">
                <p>
                  <strong className="font-jp text-sky-800 text-base">シ (shi) vs ツ (tsu):</strong> Pada{' '}
                  <strong>シ</strong>, dua coretan kecil bertumpuk vertikal dan garis panjang ditarik{' '}
                  <em>naik dari bawah</em>. Pada <strong>ツ</strong>, dua coretan berdiri bersebelahan dan garis panjang ditarik <em>turun dari atas</em>.
                </p>
                <p>
                  <strong className="font-jp text-sky-800 text-base">ン (n) vs ソ (so):</strong> Sama seperti aturan di atas!{' '}
                  <strong>ン</strong> punya coretan mendatar & garis naik dari bawah (senyum mendongak), sedangkan <strong>ソ</strong> punya garis turun dari atas ke bawah.
                </p>
              </div>
            </div>
          )}
        </div>
      )}

      {/* TAB: Dakuten & Handakuten */}
      {subTab === 'dakuten' && (
        <div className="space-y-6">
          <div className="bg-white border border-slate-200 rounded-2xl p-5 grid grid-cols-2 sm:grid-cols-5 gap-3 text-xs sm:text-sm">
            <div><strong className="text-sky-700">K → G</strong><p className="text-slate-600">か/カ → が/ガ</p></div>
            <div><strong className="text-sky-700">S → Z</strong><p className="text-slate-600">さ/サ → ざ/ザ</p></div>
            <div><strong className="text-sky-700">T → D</strong><p className="text-slate-600">た/タ → だ/ダ</p></div>
            <div><strong className="text-sky-700">H → B</strong><p className="text-slate-600">は/ハ → ば/バ</p></div>
            <div><strong className="text-amber-700">H → P (゜)</strong><p className="text-slate-600">は/ハ → ぱ/パ</p></div>
          </div>

          <div className="grid grid-cols-3 sm:grid-cols-5 gap-3">
            {dakutenList.map((kana) => {
              const mastered = progress.masteredKana.includes(kana.id);
              return (
                <button
                  key={kana.id}
                  type="button"
                  onClick={() => onSelectKana(kana, activeList)}
                  className={`relative rounded-xl border p-4 flex flex-col items-center justify-center gap-1 transition-all cursor-pointer ${
                    mastered
                      ? 'bg-emerald-50/60 border-emerald-200 hover:border-emerald-400'
                      : 'bg-white border-slate-200 hover:border-sky-400'
                  }`}
                >
                  {mastered && <CheckCircle2 className="w-4 h-4 text-emerald-600 absolute top-2 right-2" />}
                  <span className="font-jp text-3xl sm:text-4xl font-bold text-slate-900">{kana.char}</span>
                  <span className="text-xs font-semibold text-sky-700">{kana.romaji}</span>
                  {showPair && kana.pairChar && (
                    <span className="font-jp text-xs text-slate-500">{kana.pairChar}</span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB: Combo Yoon (Hiragana & Katakana) */}
      {subTab === 'combo' && (
        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3 bg-white border border-slate-200 rounded-xl p-4">
            <p className="text-sm text-slate-600 max-w-2xl">
              {script === 'hiragana' ? (
                <>
                  Kombinasi terbentuk dari huruf berakhiran bunyi <strong>“i”</strong> (き, し, ち, に, ひ, み, り, ぎ, じ, び, ぴ) ditambah versi kecil <strong>ゃ (ya) · ゅ (yu) · ょ (yo)</strong>. Ucapkan dalam satu ketukan cepat!
                </>
              ) : (
                <>
                  Kombinasi Katakana terbentuk dari huruf berakhiran bunyi <strong>“i”</strong> (キ, シ, チ, ニ, ヒ, ミ, リ, ギ, ジ, ビ, ピ) ditambah versi kecil <strong>ャ (ya) · ュ (yu) · ョ (yo)</strong>. Sangat sering dipakai di kata serapan!
                </>
              )}
            </p>
            <button
              type="button"
              onClick={() => onOpenPractice('flashcard', script === 'hiragana' ? 'hiragana-var' : 'katakana-var')}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-sky-700 bg-sky-50 hover:bg-sky-100 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Layers className="w-3.5 h-3.5" />
              Latih Variasi
            </button>
          </div>
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
            {comboList.map((kana) => {
              const mastered = progress.masteredKana.includes(kana.id);
              return (
                <button
                  key={kana.id}
                  type="button"
                  onClick={() => onSelectKana(kana, comboList)}
                  className={`relative rounded-xl border p-4 flex flex-col items-center justify-center gap-1 transition-all cursor-pointer ${
                    mastered
                      ? 'bg-emerald-50/60 border-emerald-200 hover:border-emerald-400'
                      : 'bg-white border-slate-200 hover:border-sky-400'
                  }`}
                >
                  {mastered && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 absolute top-2 right-2" />}
                  <span className="font-jp text-2xl sm:text-3xl font-bold text-slate-900">{kana.char}</span>
                  <span className="text-xs font-semibold text-sky-700">{kana.romaji}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB: Small tsu / Sokuon (+ Long vowel dash for Katakana) */}
      {subTab === 'sokuon' && (
        <div className="space-y-6">
          <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-3">
            <h2 className="font-display text-xl font-bold text-slate-900">
              {script === 'hiragana'
                ? 'Rahasia つ Kecil (っ) — Jeda Cepat!'
                : 'Rahasia ツ Kecil (ッ) & Tanda Panjang (ー)'}
            </h2>
            {script === 'hiragana' ? (
              <>
                <p className="text-sm text-slate-600 leading-relaxed max-w-3xl">
                  Huruf <strong>っ</strong> kecil tidak punya bunyi sendiri—ia menambahkan <strong>jeda singkat satu ketukan</strong> sebelum konsonan berikutnya. Dalam romaji, cukup gandakan huruf konsonan setelah <strong>っ</strong>!
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 text-sm">
                  <div className="p-3 bg-sky-50/70 rounded-xl border border-sky-100">
                    <p className="font-jp text-xl font-bold text-sky-800">いっしょ</p>
                    <p className="text-slate-600">is<strong>sh</strong>o · bersama</p>
                  </div>
                  <div className="p-3 bg-sky-50/70 rounded-xl border border-sky-100">
                    <p className="font-jp text-xl font-bold text-sky-800">かっこ</p>
                    <p className="text-slate-600">ka<strong>kk</strong>o · tanda kurung</p>
                  </div>
                  <div className="p-3 bg-sky-50/70 rounded-xl border border-sky-100">
                    <p className="font-jp text-xl font-bold text-sky-800">いった</p>
                    <p className="text-slate-600">i<strong>tt</strong>a · pergi / berkata</p>
                  </div>
                </div>
              </>
            ) : (
              <>
                <p className="text-sm text-slate-600 leading-relaxed max-w-3xl">
                  Sama seperti Hiragana, <strong>ッ kecil</strong> menggandakan konsonan berikutnya untuk jeda singkat. Sedangkan <strong>garis panjang (ー)</strong> memperpanjang huruf vokal sebelumnya (ditulis vokal ganda dalam romaji)!
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 text-sm">
                  <div className="p-3 bg-sky-50/70 rounded-xl border border-sky-100">
                    <p className="font-jp text-xl font-bold text-sky-800">サッカー</p>
                    <p className="text-slate-600">sa<strong>kk</strong>a<strong>a</strong> · sepak bola</p>
                  </div>
                  <div className="p-3 bg-sky-50/70 rounded-xl border border-sky-100">
                    <p className="font-jp text-xl font-bold text-sky-800">コーヒー</p>
                    <p className="text-slate-600">k<strong>oo</strong>h<strong>ii</strong> · kopi</p>
                  </div>
                  <div className="p-3 bg-sky-50/70 rounded-xl border border-sky-100">
                    <p className="font-jp text-xl font-bold text-sky-800">ベッド</p>
                    <p className="text-slate-600">be<strong>dd</strong>o · kasur</p>
                  </div>
                </div>
              </>
            )}
          </div>

          <ColumnDrillPanel
            title={
              script === 'hiragana'
                ? 'Latihan Baca Kata dengan っ Kecil'
                : 'Latihan Baca Kata dengan ッ Kecil & Vokal Panjang (ー)'
            }
            subtitle={
              script === 'hiragana'
                ? 'Ketik romaji dengan konsonan ganda untuk setiap kata di bawah ini.'
                : 'Ketik romaji dengan konsonan ganda untuk ッ dan vokal ganda untuk tanda ー.'
            }
            words={allDrills.filter((d) => d.row === 'sokuon')}
            drillKey={script === 'hiragana' ? 'drill-sokuon' : 'drill-katakana-sokuon'}
            isCompleted={progress.completedDrills.includes(
              script === 'hiragana' ? 'drill-sokuon' : 'drill-katakana-sokuon',
            )}
            onComplete={onCompleteDrill}
          />
        </div>
      )}
    </div>
  );
};
