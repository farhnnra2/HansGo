export type ScriptType = 'hiragana' | 'katakana';

export type HiraganaGroup =
  | 'a'
  | 'k'
  | 's'
  | 't'
  | 'n'
  | 'h'
  | 'm'
  | 'y'
  | 'r'
  | 'w';

export type KanaCategory = 'basic' | 'dakuten' | 'combo';

export interface KanaChar {
  id: string;
  char: string;
  romaji: string;
  altRomaji?: string[];
  script: ScriptType;
  row: HiraganaGroup | 'dakuten' | 'handakuten' | 'combo';
  vowel: 'a' | 'i' | 'u' | 'e' | 'o' | 'n' | 'ya' | 'yu' | 'yo';
  category: KanaCategory;
  pronunciation: string;
  mnemonicTitle: string;
  mnemonic: string;
  strokes: number;
  strokeTips: string[];
  similarNote?: string;
  isException?: boolean;
  note?: string;
  pairChar?: string; // Corresponding Katakana or Hiragana
  exampleWord?: {
    jp: string;
    romaji: string;
    meaning: string;
  };
}

export interface ReadingDrillWord {
  id: string;
  jp: string;
  romaji: string;
  altRomaji?: string[];
  meaning: string;
  row: HiraganaGroup | 'dakuten' | 'combo' | 'sokuon' | 'final';
}

export type VocabCategory =
  | 'sapaan'
  | 'makanan'
  | 'tempat'
  | 'waktu'
  | 'orang'
  | 'aktivitas'
  | 'alam';

export interface VocabItem {
  id: string;
  jp: string;
  kana: string;
  romaji: string;
  meaning: string;
  category: VocabCategory;
  note: string;
  exampleJp: string;
  exampleRomaji: string;
  exampleId: string;
}

export interface ColumnInfo {
  id: HiraganaGroup;
  label: string;
  title: string;
  subtitle: string;
  description: string;
}

export interface ConfusableGroup {
  id: string;
  script: ScriptType;
  title: string;
  items: Array<{
    char: string;
    romaji: string;
    clue: string;
  }>;
  tip: string;
}

export interface ParticleLesson {
  id: string;
  particle: string;
  reading: string;
  functionTitle: string;
  explanation: string;
  exampleJp: string;
  exampleRomaji: string;
  exampleId: string;
}

export interface SentencePattern {
  id: string;
  pattern: string;
  romaji: string;
  meaning: string;
  note: string;
  exampleJp: string;
  exampleRomaji: string;
  exampleId: string;
}

export interface SentenceBuilderExercise {
  id: string;
  promptId: string;
  hint: string;
  tokens: string[]; // Correct ordered Japanese chunks
  distractors: string[]; // Extra wrong tokens
  romaji: string;
}

export interface SrsEntry {
  intervalDays: number;
  nextReview: number; // Unix timestamp ms
  reps: number;
}

export interface TranslationToken {
  jp: string;
  kana: string;
  romaji: string;
  meaning: string;
  role: string;
}

export interface TranslationResult {
  sourceText: string;
  direction: 'id-ja' | 'ja-id';
  tone: 'polite' | 'casual';
  translatedText: string;
  kanaReading: string;
  romaji: string;
  politeness: string;
  breakdown: TranslationToken[];
  grammarNote: string;
  createdAt?: number;
}

export type NavTab = 'roadmap' | 'hiragana' | 'katakana' | 'vocab' | 'sentences' | 'translate' | 'practice';

export type PracticeMode = 'flashcard' | 'quiz' | 'confusable';

export type QuizType = 'choice' | 'typing' | 'listening';

export interface BadgeDef {
  id: string;
  title: string;
  description: string;
  xpBonus: number;
}

export interface UserProgress {
  xp: number;
  streak: number;
  lastStudyDate: string; // YYYY-MM-DD
  masteredKana: string[]; // kana ids
  reviewKana: string[]; // kana ids marked "ulangi lagi"
  masteredVocab: string[]; // vocab ids
  reviewVocab: string[];
  completedDrills: string[]; // drill row ids
  completedSentences: string[]; // sentence builder exercise ids
  srsSchedule: Record<string, SrsEntry>; // item id -> next review schedule
  quizzesCompleted: number;
  bestCombo: number;
  dailyDate: string; // YYYY-MM-DD
  dailyKanaLearned: number;
  dailyFlashcardsReviewed: number;
  dailyQuizzesDone: number;
  claimedQuests: string[];
  unlockedBadges: string[];
}
