import { BadgeDef, SrsEntry, UserProgress } from '../types';

const STORAGE_KEY = 'hansgo_progress_v1';

export function getTodayStr(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function getYesterdayStr(): string {
  const now = new Date();
  now.setDate(now.getDate() - 1);
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export const INITIAL_PROGRESS: UserProgress = {
  xp: 0,
  streak: 1,
  lastStudyDate: getTodayStr(),
  masteredKana: [],
  reviewKana: [],
  masteredVocab: [],
  reviewVocab: [],
  completedDrills: [],
  completedSentences: [],
  srsSchedule: {},
  quizzesCompleted: 0,
  bestCombo: 0,
  dailyDate: getTodayStr(),
  dailyKanaLearned: 0,
  dailyFlashcardsReviewed: 0,
  dailyQuizzesDone: 0,
  claimedQuests: [],
  unlockedBadges: [],
};

export function loadProgress(): UserProgress {
  if (typeof window === 'undefined') return INITIAL_PROGRESS;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<UserProgress>;
    const today = getTodayStr();
    const yesterday = getYesterdayStr();

    let streak = parsed.streak ?? 1;
    if (parsed.lastStudyDate === today) {
      // Keep streak
    } else if (parsed.lastStudyDate === yesterday) {
      streak = streak + 1;
    } else if (parsed.lastStudyDate) {
      streak = 1;
    }

    const isSameDay = parsed.dailyDate === today;

    return {
      ...INITIAL_PROGRESS,
      ...parsed,
      completedSentences: parsed.completedSentences ?? [],
      srsSchedule: parsed.srsSchedule ?? {},
      streak,
      lastStudyDate: today,
      dailyDate: today,
      dailyKanaLearned: isSameDay ? (parsed.dailyKanaLearned ?? 0) : 0,
      dailyFlashcardsReviewed: isSameDay ? (parsed.dailyFlashcardsReviewed ?? 0) : 0,
      dailyQuizzesDone: isSameDay ? (parsed.dailyQuizzesDone ?? 0) : 0,
      claimedQuests: isSameDay ? (parsed.claimedQuests ?? []) : [],
    };
  } catch {
    return INITIAL_PROGRESS;
  }
}

export function saveProgress(progress: UserProgress): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Ignore storage quota errors
  }
}

// SM-2-lite Spaced Repetition scheduler
export function computeNextSrs(
  prev: SrsEntry | undefined,
  rating: 'again' | 'good' | 'easy',
  now: number = Date.now(),
): SrsEntry {
  const DAY = 24 * 60 * 60 * 1000;
  if (rating === 'again') {
    return {
      intervalDays: 0,
      nextReview: now + 10 * 60 * 1000, // 10 minutes
      reps: 0,
    };
  }

  const prevReps = prev?.reps ?? 0;
  if (rating === 'good') {
    const schedule = [1, 3, 7, 14, 30];
    const intervalDays = schedule[Math.min(prevReps, schedule.length - 1)];
    return {
      intervalDays,
      nextReview: now + intervalDays * DAY,
      reps: prevReps + 1,
    };
  }

  // easy
  const easySchedule = [3, 7, 16, 30, 60];
  const intervalDays = easySchedule[Math.min(prevReps, easySchedule.length - 1)];
  return {
    intervalDays,
    nextReview: now + intervalDays * DAY,
    reps: prevReps + 1,
  };
}

export function previewIntervalLabel(prev: SrsEntry | undefined, rating: 'again' | 'good' | 'easy'): string {
  if (rating === 'again') return '10 mnt';
  const entry = computeNextSrs(prev, rating);
  return `${entry.intervalDays} hr`;
}

export function getDueSrsIds(progress: UserProgress, now: number = Date.now()): string[] {
  const due = new Set<string>([...progress.reviewKana, ...progress.reviewVocab]);
  for (const [id, entry] of Object.entries(progress.srsSchedule)) {
    if (entry.nextReview <= now) {
      due.add(id);
    }
  }
  return Array.from(due);
}

export function getLevelInfo(xp: number): {
  level: number;
  title: string;
  currentLevelXp: number;
  nextLevelXp: number;
  progressPct: number;
} {
  const titles = [
    'Pemula Penasaran',
    'Penjelajah Vokal',
    'Pemburu Hiragana',
    'Petualang Katakana',
    'Pembaca Jalanan',
    'Jagoan Kosakata',
    'Pendekar Kana',
    'Sensei Muda',
  ];

  // Smooth curve: 100, 220, 360, 520, 700...
  let level = 1;
  let threshold = 0;
  let step = 100;

  while (xp >= threshold + step) {
    threshold += step;
    level += 1;
    step += 30;
  }

  const currentLevelXp = xp - threshold;
  const progressPct = Math.min(100, Math.round((currentLevelXp / step) * 100));
  const title = titles[Math.min(level - 1, titles.length - 1)];

  return { level, title, currentLevelXp, nextLevelXp: step, progressPct };
}

export interface DailyQuest {
  id: string;
  title: string;
  goal: number;
  current: (p: UserProgress) => number;
  xpReward: number;
}

export const DAILY_QUESTS: DailyQuest[] = [
  {
    id: 'quest-kana',
    title: 'Kuasai 5 huruf baru',
    goal: 5,
    current: (p) => p.dailyKanaLearned,
    xpReward: 40,
  },
  {
    id: 'quest-flash',
    title: 'Ulas 8 flashcard',
    goal: 8,
    current: (p) => p.dailyFlashcardsReviewed,
    xpReward: 35,
  },
  {
    id: 'quest-quiz',
    title: 'Selesaikan 1 kuis',
    goal: 1,
    current: (p) => p.dailyQuizzesDone,
    xpReward: 50,
  },
];

export const BADGES: BadgeDef[] = [
  { id: 'first-kana', title: 'Langkah Pertama', description: 'Kuasai huruf Jepang pertamamu.', xpBonus: 20 },
  { id: 'vowel-master', title: 'Penguasa Vokal', description: 'Kuasai semua huruf kolom あ (A-I-U-E-O).', xpBonus: 30 },
  { id: 'hiragana-20', title: 'Separuh Jalan', description: 'Kuasai 20 huruf atau lebih.', xpBonus: 50 },
  { id: 'quiz-starter', title: 'Penantang Kuis', description: 'Selesaikan kuis pertamamu.', xpBonus: 30 },
  { id: 'combo-5', title: 'Combo Api', description: 'Raih combo 5 jawaban benar beruntun.', xpBonus: 40 },
  { id: 'vocab-10', title: 'Kolektor Kata', description: 'Kuasai 10 kosakata sehari-hari.', xpBonus: 45 },
  { id: 'sentence-builder', title: 'Perangkai Kalimat', description: 'Selesaikan 3 latihan susun kalimat.', xpBonus: 50 },
];
