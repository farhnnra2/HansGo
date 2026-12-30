import React, { useEffect } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Lightbulb,
  Volume2,
  X,
} from 'lucide-react';
import { KanaChar } from '../types';
import { speakJapanese } from '../utils/audio';
import { WritingCanvas } from './WritingCanvas';

interface KanaLessonModalProps {
  kana: KanaChar;
  isMastered: boolean;
  onToggleMaster: (kana: KanaChar) => void;
  onClose: () => void;
  onPrev?: () => void;
  onNext?: () => void;
}

export const KanaLessonModal: React.FC<KanaLessonModalProps> = ({
  kana,
  isMastered,
  onToggleMaster,
  onClose,
  onPrev,
  onNext,
}) => {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft' && onPrev) onPrev();
      if (e.key === 'ArrowRight' && onNext) onNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose, onPrev, onNext]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-900/50 backdrop-blur-xs overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="kana-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl bg-white rounded-2xl border border-slate-200 overflow-hidden animate-pop-in my-auto max-h-[92vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Top Bar */}
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-200 bg-slate-50/70">
          <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-600">
            <span className="font-semibold text-slate-900 capitalize">{kana.script}</span>
            <span aria-hidden="true">·</span>
            <span>Romaji: <strong className="text-sky-700 font-semibold">{kana.romaji}</strong></span>
            {kana.pairChar && (
              <>
                <span aria-hidden="true">·</span>
                <span>
                  Pasangan {kana.script === 'hiragana' ? 'Katakana' : 'Hiragana'}:{' '}
                  <strong className="font-jp text-slate-900">{kana.pairChar}</strong>
                </span>
              </>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup jendela"
            className="p-1.5 text-slate-500 hover:text-slate-900 hover:bg-slate-200/60 rounded-lg transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Two-Zone Interactive Lesson Stage */}
        <div className="overflow-y-auto p-5 sm:p-8 grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8">
          {/* Left Zone: Big Character + Audio + Writing Canvas */}
          <div className="md:col-span-5 flex flex-col items-center justify-between gap-6">
            <div className="w-full bg-sky-50/70 border border-sky-100 rounded-xl p-5 flex items-center justify-between gap-4">
              <div>
                <h2
                  id="kana-modal-title"
                  className="font-jp font-extrabold text-sky-600 leading-none select-all"
                  style={{ fontSize: kana.char.length > 1 ? '4.5rem' : '5.5rem' }}
                >
                  {kana.char}
                </h2>
                <p className="text-sm font-semibold text-slate-700 mt-1">
                  Dibaca “{kana.romaji}”
                  {kana.altRomaji && (
                    <span className="text-slate-500 font-normal"> / {kana.altRomaji.join(', ')}</span>
                  )}
                </p>
              </div>
              <div className="flex flex-col items-end gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => speakJapanese(kana.char)}
                  className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-white border border-sky-200 text-sky-600 hover:bg-sky-600 hover:text-white transition-colors shrink-0 cursor-pointer"
                  aria-label={`Dengarkan pelafalan ${kana.char}`}
                  title="Dengarkan kecepatan normal"
                >
                  <Volume2 className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={() => speakJapanese(kana.char, 0.6)}
                  className="px-2 py-0.5 text-[11px] font-semibold text-sky-700 bg-white border border-sky-200 hover:bg-sky-100 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer tabular-nums"
                  aria-label={`Dengarkan pelafalan ${kana.char} lambat`}
                  title="Dengarkan lebih lambat (0.6x)"
                >
                  0.6×
                </button>
              </div>
            </div>

            <div className="w-full">
              <WritingCanvas
                char={kana.char}
                strokes={kana.strokes}
                strokeTips={kana.strokeTips}
              />
            </div>
          </div>

          {/* Right Zone: Pronunciation, Mnemonic, Example & Notes */}
          <div className="md:col-span-7 flex flex-col justify-between gap-6">
            <div className="space-y-5">
              {/* How to Pronounce */}
              <section className="pb-4 border-b border-slate-100">
                <h3 className="text-xs font-semibold text-slate-500 tracking-wide mb-1.5">
                  Cara Mengucapkan {kana.char}
                </h3>
                <p className="text-sm sm:text-base text-slate-800 leading-relaxed">
                  {kana.pronunciation}
                </p>
              </section>

              {/* How to Remember (Mnemonic) */}
              <section className="bg-amber-50/70 border border-amber-200/70 rounded-xl p-4 sm:p-5">
                <div className="flex items-center gap-2 text-amber-800 font-display font-bold text-sm mb-1.5">
                  <Lightbulb className="w-4 h-4 text-amber-600 shrink-0" />
                  <span>Cara Mengingat: {kana.mnemonicTitle}</span>
                </div>
                <p className="text-sm text-slate-700 leading-relaxed">{kana.mnemonic}</p>
              </section>

              {/* Exception or Similar warning */}
              {(kana.isException || kana.similarNote || kana.note) && (
                <section className="bg-rose-50/60 border border-rose-200/70 rounded-xl p-4 space-y-2">
                  <div className="flex items-center gap-2 text-rose-700 font-semibold text-xs">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{kana.isException ? 'Perhatikan Pengecualian!' : 'Catatan Penting'}</span>
                  </div>
                  {kana.note && <p className="text-xs sm:text-sm text-slate-700">{kana.note}</p>}
                  {kana.similarNote && <p className="text-xs sm:text-sm text-slate-700">{kana.similarNote}</p>}
                </section>
              )}

              {/* Example Word */}
              {kana.exampleWord && (
                <section className="flex items-center justify-between gap-4 p-4 bg-slate-50 border border-slate-200/80 rounded-xl">
                  <div>
                    <p className="text-xs text-slate-500 mb-0.5">Contoh Kata</p>
                    <p className="font-jp text-xl font-bold text-slate-900">
                      {kana.exampleWord.jp}{' '}
                      {kana.exampleWord.romaji && (
                        <span className="font-sans text-sm font-medium text-sky-700">
                          ({kana.exampleWord.romaji})
                        </span>
                      )}
                    </p>
                    <p className="text-sm text-slate-600">Arti: {kana.exampleWord.meaning}</p>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => speakJapanese(kana.exampleWord!.jp)}
                      className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-200 hover:border-sky-300 hover:text-sky-700 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <Volume2 className="w-4 h-4" />
                      Dengar
                    </button>
                    <button
                      type="button"
                      onClick={() => speakJapanese(kana.exampleWord!.jp, 0.6)}
                      className="px-2.5 py-2 text-xs font-semibold text-sky-700 bg-white border border-slate-200 hover:border-sky-300 hover:bg-sky-50 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer tabular-nums"
                      title="Dengarkan lebih lambat (0.6x)"
                    >
                      0.6×
                    </button>
                  </div>
                </section>
              )}
            </div>

            {/* Bottom Controls */}
            <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={onPrev}
                  disabled={!onPrev}
                  className="inline-flex items-center gap-1 px-3 py-2 text-xs sm:text-sm font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 disabled:opacity-40 disabled:cursor-not-allowed rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                  Sebelumnya
                </button>
                <button
                  type="button"
                  onClick={onNext}
                  disabled={!onNext}
                  className="inline-flex items-center gap-1 px-3 py-2 text-xs sm:text-sm font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 disabled:opacity-40 disabled:cursor-not-allowed rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Berikutnya
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => onToggleMaster(kana)}
                className={`inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                  isMastered
                    ? 'bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-100'
                    : 'bg-sky-600 text-white hover:bg-sky-700'
                }`}
              >
                <CheckCircle2 className="w-4 h-4" />
                {isMastered ? 'Sudah Dikuasai' : 'Tandai Dikuasai (+15 XP)'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
