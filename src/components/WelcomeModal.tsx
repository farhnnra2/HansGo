import React, { useEffect, useState } from 'react';
import { X } from 'lucide-react';

interface WelcomeModalProps {
  onClose: (dontShowAgain: boolean) => void;
}

export const WelcomeModal: React.FC<WelcomeModalProps> = ({ onClose }) => {
  const [dontShowAgain, setDontShowAgain] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose(dontShowAgain);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose, dontShowAgain]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="welcome-modal-title"
      onClick={() => onClose(dontShowAgain)}
    >
      <div
        className="relative w-full max-w-sm bg-white border border-slate-200 rounded-2xl p-6 shadow-xl animate-pop-in space-y-5"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          type="button"
          onClick={() => onClose(dontShowAgain)}
          aria-label="Tutup sambutan"
          className="absolute top-4 right-4 p-1.5 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Header */}
        <div className="space-y-2 pr-6">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-sky-50 border border-sky-200 text-sky-600 font-jp text-2xl font-extrabold select-none">
            語
          </div>
          <p className="text-xs font-semibold text-sky-700 pt-1">
            <span className="font-jp">ようこそ</span> · Web Demo
          </p>
          <h2
            id="welcome-modal-title"
            className="font-display text-2xl font-extrabold text-slate-900 tracking-tight leading-tight"
          >
            Hai! Selamat datang di HansGo
          </h2>
        </div>

        {/* Body copy */}
        <div className="space-y-2.5 text-sm text-slate-600 leading-relaxed">
          <p>
            Ini adalah web demo belajar bahasa Jepang dari nol yang dikerjakan sendiri oleh{' '}
            <strong className="font-semibold text-slate-900">Hans</strong> sebagai proyek solo developer.
          </p>
          <p>
            Fitur dan materinya masih terus dirapikan — selamat eksplorasi, main kuis, dan semoga belajar bahasa Jepang terasa lebih ringan!
          </p>
        </div>

        {/* Action & preference */}
        <div className="space-y-3 pt-1">
          <button
            type="button"
            onClick={() => onClose(dontShowAgain)}
            className="w-full py-2.5 px-4 text-sm font-semibold text-white bg-sky-600 hover:bg-sky-700 active:scale-[0.99] rounded-xl transition-all cursor-pointer"
          >
            Mulai Belajar!
          </button>

          <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
            <label className="inline-flex items-center gap-2 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={dontShowAgain}
                onChange={(e) => setDontShowAgain(e.target.checked)}
                className="w-3.5 h-3.5 rounded border-slate-300 text-sky-600 focus:ring-sky-500 cursor-pointer"
              />
              <span>Jangan tampilkan lagi</span>
            </label>
            <span className="text-slate-400">oleh Hans</span>
          </div>
        </div>
      </div>
    </div>
  );
};
