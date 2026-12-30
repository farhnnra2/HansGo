import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Eye, EyeOff, Play, RotateCcw, Square } from 'lucide-react';

interface WritingCanvasProps {
  char: string;
  strokes: number;
  strokeTips: string[];
}

// Normalized [x, y] waypoints in 0..1 space for crisp stroke animation of core vowels
const STROKE_PATHS: Record<string, Array<Array<[number, number]>>> = {
  'あ': [
    [[0.26, 0.28], [0.70, 0.24]],
    [[0.49, 0.14], [0.46, 0.45], [0.48, 0.78]],
    [[0.65, 0.36], [0.56, 0.54], [0.42, 0.72], [0.27, 0.68], [0.29, 0.51], [0.49, 0.42], [0.70, 0.49], [0.74, 0.67], [0.58, 0.80]],
  ],
  'い': [
    [[0.28, 0.25], [0.29, 0.58], [0.36, 0.76], [0.45, 0.62]],
    [[0.64, 0.32], [0.74, 0.52], [0.76, 0.68]],
  ],
  'う': [
    [[0.38, 0.18], [0.60, 0.24]],
    [[0.30, 0.44], [0.52, 0.36], [0.68, 0.46], [0.64, 0.68], [0.44, 0.84]],
  ],
  'え': [
    [[0.38, 0.18], [0.58, 0.23]],
    [[0.28, 0.41], [0.64, 0.37], [0.27, 0.79], [0.49, 0.56], [0.54, 0.76], [0.76, 0.76]],
  ],
  'お': [
    [[0.23, 0.32], [0.56, 0.27]],
    [[0.41, 0.15], [0.41, 0.76], [0.29, 0.77], [0.26, 0.64], [0.45, 0.51], [0.68, 0.50], [0.75, 0.66], [0.63, 0.79], [0.52, 0.76]],
    [[0.68, 0.22], [0.78, 0.31]],
  ],
  'ア': [
    [[0.22, 0.24], [0.78, 0.22], [0.58, 0.48]],
    [[0.51, 0.38], [0.48, 0.60], [0.30, 0.80]],
  ],
  'イ': [
    [[0.70, 0.18], [0.50, 0.40], [0.22, 0.60]],
    [[0.54, 0.39], [0.54, 0.84]],
  ],
  'ウ': [
    [[0.50, 0.14], [0.50, 0.28]],
    [[0.24, 0.30], [0.24, 0.47]],
    [[0.24, 0.30], [0.76, 0.29], [0.66, 0.58], [0.38, 0.82]],
  ],
  'エ': [
    [[0.26, 0.26], [0.74, 0.26]],
    [[0.50, 0.26], [0.50, 0.75]],
    [[0.19, 0.76], [0.81, 0.76]],
  ],
  'オ': [
    [[0.20, 0.33], [0.80, 0.33]],
    [[0.58, 0.14], [0.58, 0.83], [0.44, 0.72]],
    [[0.56, 0.35], [0.39, 0.57], [0.20, 0.72]],
  ],
};

function drawPathSegment(
  ctx: CanvasRenderingContext2D,
  pts: Array<[number, number]> | undefined,
  progress: number,
  size: number,
  color: string,
  width: number,
) {
  if (!pts || pts.length < 2 || progress <= 0) return;
  const totalSegs = pts.length - 1;
  const exact = progress * totalSegs;
  const fullSegs = Math.floor(exact);
  const partial = exact - fullSegs;

  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(pts[0][0] * size, pts[0][1] * size);

  for (let i = 1; i <= Math.min(fullSegs, totalSegs); i++) {
    ctx.lineTo(pts[i][0] * size, pts[i][1] * size);
  }

  let tipX = pts[Math.min(fullSegs, totalSegs)][0] * size;
  let tipY = pts[Math.min(fullSegs, totalSegs)][1] * size;

  if (fullSegs < totalSegs && partial > 0) {
    const a = pts[fullSegs];
    const b = pts[fullSegs + 1];
    tipX = (a[0] + (b[0] - a[0]) * partial) * size;
    tipY = (a[1] + (b[1] - a[1]) * partial) * size;
    ctx.lineTo(tipX, tipY);
  }
  ctx.stroke();

  if (progress < 1) {
    ctx.fillStyle = '#E11D48';
    ctx.beginPath();
    ctx.arc(tipX, tipY, 7, 0, Math.PI * 2);
    ctx.fill();
  }
}

export const WritingCanvas: React.FC<WritingCanvasProps> = ({ char, strokes, strokeTips }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const animCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const isDrawingRef = useRef(false);
  const lastPointRef = useRef<{ x: number; y: number } | null>(null);
  const [showGuide, setShowGuide] = useState(true);
  const [inkColor, setInkColor] = useState<'#0284C7' | '#0F172A' | '#E11D48'>('#0284C7');
  const [hasDrawn, setHasDrawn] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const [activeStrokeIdx, setActiveStrokeIdx] = useState<number | null>(null);

  const stopAnimation = useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    const animCanvas = animCanvasRef.current;
    if (animCanvas) {
      const ctx = animCanvas.getContext('2d');
      ctx?.clearRect(0, 0, animCanvas.width, animCanvas.height);
    }
    setIsAnimating(false);
    setActiveStrokeIdx(null);
  }, []);

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    setHasDrawn(false);
  };

  // Clear canvas & stop animation whenever character changes
  useEffect(() => {
    clearCanvas();
    stopAnimation();
    return () => stopAnimation();
  }, [char, stopAnimation]);

  const startAnimation = () => {
    if (isAnimating) {
      stopAnimation();
      return;
    }
    const animCanvas = animCanvasRef.current;
    if (!animCanvas) return;
    const ctx = animCanvas.getContext('2d');
    if (!ctx) return;

    const size = animCanvas.width;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    const customPaths = STROKE_PATHS[char];
    const totalCount = customPaths ? customPaths.length : Math.max(1, strokes);
    const strokeDuration = prefersReduced ? 120 : 680;
    const gapDuration = prefersReduced ? 60 : 220;
    const totalDuration = totalCount * (strokeDuration + gapDuration);
    let startTime: number | null = null;

    setIsAnimating(true);

    const step = (now: number) => {
      if (startTime === null) {
        startTime = now;
      }
      const elapsed = Math.max(0, now - startTime);
      ctx.clearRect(0, 0, size, size);

      if (elapsed >= totalDuration) {
        stopAnimation();
        return;
      }

      const cycle = strokeDuration + gapDuration;
      const idx = Math.max(0, Math.min(totalCount - 1, Math.floor(elapsed / cycle)));
      const localElapsed = Math.max(0, elapsed - idx * cycle);
      const segProgress = Math.max(0, Math.min(1, localElapsed / strokeDuration));

      setActiveStrokeIdx(idx);

      if (customPaths && customPaths[idx]) {
        // Draw completed strokes softly
        for (let i = 0; i < idx; i++) {
          const pastPath = customPaths[i];
          if (!pastPath || pastPath.length === 0) continue;
          drawPathSegment(ctx, pastPath, 1, size, 'rgba(2, 132, 199, 0.35)', 14);
          const start = pastPath[0];
          ctx.fillStyle = '#E11D48';
          ctx.beginPath();
          ctx.arc(start[0] * size, start[1] * size, 11, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#FFFFFF';
          ctx.font = 'bold 12px sans-serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(String(i + 1), start[0] * size, start[1] * size + 0.5);
        }
        // Draw currently animating stroke
        const currPath = customPaths[idx];
        drawPathSegment(ctx, currPath, segProgress, size, '#0284C7', 16);
        const currStart = currPath[0];
        ctx.fillStyle = '#E11D48';
        ctx.beginPath();
        ctx.arc(currStart[0] * size, currStart[1] * size, 12, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 13px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(String(idx + 1), currStart[0] * size, currStart[1] * size + 0.5);
      } else {
        // Fallback directional sweep guided across the character box matching stroke count
        const rowY =
          totalCount === 1
            ? size * 0.5
            : size * (0.28 + (idx / Math.max(1, totalCount - 1)) * 0.44);
        const startX = size * 0.22;
        const endX = size * 0.78;
        const currentX = startX + (endX - startX) * segProgress;

        ctx.strokeStyle = 'rgba(2, 132, 199, 0.55)';
        ctx.lineWidth = 6;
        ctx.setLineDash([8, 8]);
        ctx.beginPath();
        ctx.moveTo(startX, rowY);
        ctx.lineTo(currentX, rowY);
        ctx.stroke();
        ctx.setLineDash([]);

        ctx.fillStyle = '#E11D48';
        ctx.beginPath();
        ctx.arc(currentX, rowY, 13, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 13px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(String(idx + 1), currentX, rowY + 0.5);
      }

      rafRef.current = requestAnimationFrame(step);
    };

    rafRef.current = requestAnimationFrame(step);
  };

  const getCoords = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    return {
      x: (e.clientX - rect.left) * scaleX,
      y: (e.clientY - rect.top) * scaleY,
    };
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (isAnimating) stopAnimation();
    e.currentTarget.setPointerCapture(e.pointerId);
    const point = getCoords(e);
    isDrawingRef.current = true;
    lastPointRef.current = point;
    setHasDrawn(true);

    const ctx = canvasRef.current?.getContext('2d');
    if (ctx) {
      ctx.fillStyle = inkColor;
      ctx.beginPath();
      ctx.arc(point.x, point.y, 7, 0, Math.PI * 2);
      ctx.fill();
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current || !lastPointRef.current) return;
    const ctx = canvasRef.current?.getContext('2d');
    if (!ctx) return;
    const point = getCoords(e);

    ctx.strokeStyle = inkColor;
    ctx.lineWidth = 14;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(lastPointRef.current.x, lastPointRef.current.y);
    ctx.lineTo(point.x, point.y);
    ctx.stroke();

    lastPointRef.current = point;
  };

  const handlePointerUp = () => {
    isDrawingRef.current = false;
    lastPointRef.current = null;
  };

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs font-semibold text-slate-700">
          Latihan Menulis <span className="text-slate-400 font-normal">· {strokes} goresan</span>
        </p>
        <div className="flex items-center gap-1.5">
          <div className="flex items-center gap-1 pr-2 border-r border-slate-200" role="group" aria-label="Warna tinta">
            {(['#0284C7', '#0F172A', '#E11D48'] as const).map((color) => (
              <button
                key={color}
                type="button"
                onClick={() => setInkColor(color)}
                aria-label={color === '#0284C7' ? 'Biru' : color === '#0F172A' ? 'Hitam' : 'Merah'}
                className={`w-4 h-4 rounded-full transition-transform cursor-pointer ${
                  inkColor === color ? 'ring-2 ring-offset-1 ring-slate-400 scale-110' : 'opacity-70 hover:opacity-100'
                }`}
                style={{ backgroundColor: color }}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={startAnimation}
            className={`inline-flex items-center gap-1 px-2.5 py-1 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              isAnimating
                ? 'bg-rose-50 text-rose-700 border border-rose-200 hover:bg-rose-100'
                : 'bg-sky-50 text-sky-700 border border-sky-200 hover:bg-sky-100'
            }`}
          >
            {isAnimating ? <Square className="w-3 h-3 fill-current" /> : <Play className="w-3 h-3 fill-current" />}
            {isAnimating ? 'Stop' : 'Animasi'}
          </button>
          <button
            type="button"
            onClick={() => setShowGuide((g) => !g)}
            aria-label={showGuide ? 'Sembunyikan panduan' : 'Tampilkan panduan'}
            title={showGuide ? 'Sembunyikan panduan' : 'Tampilkan panduan'}
            className="inline-flex items-center justify-center p-1.5 text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200/80 rounded-md transition-colors shrink-0 cursor-pointer"
          >
            {showGuide ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
          </button>
          <button
            type="button"
            onClick={clearCanvas}
            aria-label="Hapus coretan"
            title="Hapus coretan"
            className="inline-flex items-center justify-center p-1.5 text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200/80 rounded-md transition-colors shrink-0 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Genkouyoushi writing canvas */}
      <div className="relative w-full max-w-[300px] aspect-square mx-auto genkou-grid border-2 border-slate-300 rounded-xl overflow-hidden select-none touch-none">
        {showGuide && (
          <div
            className="absolute inset-0 flex items-center justify-center pointer-events-none select-none font-jp font-bold text-slate-200"
            style={{ fontSize: char.length > 1 ? '108px' : '168px', lineHeight: 1 }}
            aria-hidden="true"
          >
            {char}
          </div>
        )}
        <canvas
          ref={animCanvasRef}
          width={360}
          height={360}
          className="absolute inset-0 z-10 w-full h-full pointer-events-none"
          aria-hidden="true"
        />
        <canvas
          ref={canvasRef}
          width={360}
          height={360}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          onPointerLeave={handlePointerUp}
          className="relative z-20 w-full h-full cursor-crosshair"
        />
        {!hasDrawn && !isAnimating && (
          <span className="absolute bottom-2 inset-x-0 text-center text-[11px] text-slate-400 pointer-events-none">
            Tebalkan huruf atau tekan Animasi
          </span>
        )}
      </div>

      {/* Stroke tips */}
      {strokeTips.length > 0 && (
        <ol className="text-xs text-slate-600 space-y-1 pt-1">
          {strokeTips.map((tip, idx) => {
            const active = activeStrokeIdx === idx;
            return (
              <li
                key={idx}
                className={`flex items-start gap-2 rounded-md px-1.5 py-0.5 transition-colors ${
                  active ? 'bg-sky-50 text-sky-900 font-medium' : ''
                }`}
              >
                <span
                  className={`inline-flex items-center justify-center w-4 h-4 rounded-full font-semibold text-[10px] shrink-0 mt-0.5 tabular-nums transition-colors ${
                    active ? 'bg-sky-600 text-white' : 'bg-rose-50 text-rose-600'
                  }`}
                >
                  {idx + 1}
                </span>
                <span>{tip}</span>
              </li>
            );
          })}
        </ol>
      )}
    </div>
  );
};
