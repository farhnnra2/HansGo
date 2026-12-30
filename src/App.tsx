import React, { useEffect, useState } from 'react';
import { Header } from './components/Header';
import { KalimatView } from './components/KalimatView';
import { KanaLessonModal } from './components/KanaLessonModal';
import { KanaView } from './components/KanaView';
import { PracticeView } from './components/PracticeView';
import { RoadmapView } from './components/RoadmapView';
import { TranslateView } from './components/TranslateView';
import { VocabView } from './components/VocabView';
import { WelcomeModal } from './components/WelcomeModal';
import { HIRAGANA_BASIC } from './data/hiragana';
import { HiraganaGroup, KanaChar, NavTab, PracticeMode, UserProgress, VocabItem } from './types';
import { playChime } from './utils/audio';
import { BADGES, computeNextSrs, loadProgress, saveProgress } from './utils/storage';

function evaluateNewBadges(next: UserProgress): { updated: UserProgress; newlyUnlocked: string[] } {
  const vowelIds = HIRAGANA_BASIC.filter((k) => k.row === 'a').map((k) => k.id);
  const newlyUnlocked: string[] = [];

  const check = (id: string, condition: boolean) => {
    if (condition && !next.unlockedBadges.includes(id)) {
      newlyUnlocked.push(id);
    }
  };

  check('first-kana', next.masteredKana.length >= 1);
  check('vowel-master', vowelIds.every((id) => next.masteredKana.includes(id)));
  check('hiragana-20', next.masteredKana.length >= 20);
  check('quiz-starter', next.quizzesCompleted >= 1);
  check('combo-5', next.bestCombo >= 5);
  check('vocab-10', next.masteredVocab.length >= 10);
  check('sentence-builder', next.completedSentences.length >= 3);

  if (newlyUnlocked.length === 0) {
    return { updated: next, newlyUnlocked };
  }

  const bonusXp = newlyUnlocked.reduce((sum, bid) => {
    const def = BADGES.find((b) => b.id === bid);
    return sum + (def?.xpBonus ?? 0);
  }, 0);

  return {
    updated: {
      ...next,
      xp: next.xp + bonusXp,
      unlockedBadges: [...next.unlockedBadges, ...newlyUnlocked],
    },
    newlyUnlocked,
  };
}

export default function App() {
  const [progress, setProgress] = useState<UserProgress>(() => loadProgress());
  const [activeTab, setActiveTab] = useState<NavTab>('roadmap');
  const [hiraganaColumn, setHiraganaColumn] = useState<HiraganaGroup>('a');
  const [katakanaColumn, setKatakanaColumn] = useState<HiraganaGroup>('a');

  // Lesson modal state
  const [selectedKana, setSelectedKana] = useState<KanaChar | null>(null);
  const [kanaNavList, setKanaNavList] = useState<KanaChar[]>([]);

  // Practice shortcuts
  const [practiceMode, setPracticeMode] = useState<PracticeMode>('flashcard');
  const [practiceDeck, setPracticeDeck] = useState<string>('hiragana-basic');
  const [practiceColumns, setPracticeColumns] = useState<HiraganaGroup[] | undefined>(undefined);

  // Subtle toast notification for XP / badge unlock
  const [toast, setToast] = useState<string | null>(null);

  // Welcome demo popup (remembered via localStorage if permanently dismissed, or sessionStorage per tab)
  const [showWelcome, setShowWelcome] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    try {
      if (window.localStorage.getItem('hansgo_welcome_dismissed_v1') === '1') return false;
      if (window.sessionStorage.getItem('hansgo_welcome_seen_v1') === '1') return false;
      return true;
    } catch {
      return true;
    }
  });

  const handleCloseWelcome = (dontShowAgain: boolean) => {
    setShowWelcome(false);
    try {
      window.sessionStorage.setItem('hansgo_welcome_seen_v1', '1');
      if (dontShowAgain) {
        window.localStorage.setItem('hansgo_welcome_dismissed_v1', '1');
      }
    } catch {
      // Ignore storage errors
    }
  };

  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev));
    }, 2800);
  };

  const updateProgressWithBadges = (updater: (prev: UserProgress) => UserProgress, baseMsg?: string) => {
    setProgress((prev) => {
      const draft = updater(prev);
      const { updated, newlyUnlocked } = evaluateNewBadges(draft);
      if (newlyUnlocked.length > 0) {
        const badgeTitle = BADGES.find((b) => b.id === newlyUnlocked[0])?.title ?? 'Lencana Baru';
        playChime('levelup');
        showToast(`Lencana terbuka: ${badgeTitle}!`);
      } else if (baseMsg) {
        showToast(baseMsg);
      }
      return updated;
    });
  };

  const handleToggleMasterKana = (kana: KanaChar) => {
    const already = progress.masteredKana.includes(kana.id);
    if (!already) playChime('correct');
    updateProgressWithBadges(
      (prev) => {
        if (prev.masteredKana.includes(kana.id)) {
          return {
            ...prev,
            masteredKana: prev.masteredKana.filter((id) => id !== kana.id),
          };
        }
        return {
          ...prev,
          xp: prev.xp + 15,
          masteredKana: [...prev.masteredKana, kana.id],
          reviewKana: prev.reviewKana.filter((id) => id !== kana.id),
          dailyKanaLearned: prev.dailyKanaLearned + 1,
        };
      },
      already ? undefined : `+15 XP · ${kana.char} ditandai dikuasai!`,
    );
  };

  const handleToggleMasterVocab = (item: VocabItem) => {
    const already = progress.masteredVocab.includes(item.id);
    if (!already) playChime('correct');
    updateProgressWithBadges(
      (prev) => {
        if (prev.masteredVocab.includes(item.id)) {
          return {
            ...prev,
            masteredVocab: prev.masteredVocab.filter((id) => id !== item.id),
          };
        }
        return {
          ...prev,
          xp: prev.xp + 15,
          masteredVocab: [...prev.masteredVocab, item.id],
          reviewVocab: prev.reviewVocab.filter((id) => id !== item.id),
        };
      },
      already ? undefined : `+15 XP · ${item.jp} masuk daftar hafal!`,
    );
  };

  const handleCompleteDrill = (drillKey: string, xpBonus: number) => {
    updateProgressWithBadges(
      (prev) => {
        if (prev.completedDrills.includes(drillKey)) return prev;
        return {
          ...prev,
          xp: prev.xp + xpBonus,
          completedDrills: [...prev.completedDrills, drillKey],
        };
      },
      `+${xpBonus} XP · Latihan baca selesai!`,
    );
  };

  const handleCompleteSentence = (exerciseId: string, xpBonus: number) => {
    updateProgressWithBadges(
      (prev) => {
        if (prev.completedSentences.includes(exerciseId)) return prev;
        return {
          ...prev,
          xp: prev.xp + xpBonus,
          completedSentences: [...prev.completedSentences, exerciseId],
        };
      },
      `+${xpBonus} XP · Kalimat tersusun benar!`,
    );
  };

  const handleRecordFlashcard = (itemId: string, isVocab: boolean, status: 'again' | 'good' | 'easy') => {
    updateProgressWithBadges((prev) => {
      const xpAdd = status === 'easy' ? 10 : status === 'good' ? 5 : 0;
      let reviewKana = prev.reviewKana;
      let reviewVocab = prev.reviewVocab;
      let masteredKana = prev.masteredKana;
      let masteredVocab = prev.masteredVocab;

      if (isVocab) {
        if (status === 'again') {
          reviewVocab = Array.from(new Set([...reviewVocab, itemId]));
        } else if (status === 'easy') {
          reviewVocab = reviewVocab.filter((id) => id !== itemId);
          masteredVocab = Array.from(new Set([...masteredVocab, itemId]));
        } else {
          reviewVocab = reviewVocab.filter((id) => id !== itemId);
        }
      } else {
        if (status === 'again') {
          reviewKana = Array.from(new Set([...reviewKana, itemId]));
        } else if (status === 'easy') {
          reviewKana = reviewKana.filter((id) => id !== itemId);
          masteredKana = Array.from(new Set([...masteredKana, itemId]));
        } else {
          reviewKana = reviewKana.filter((id) => id !== itemId);
        }
      }

      return {
        ...prev,
        xp: prev.xp + xpAdd,
        dailyFlashcardsReviewed: prev.dailyFlashcardsReviewed + 1,
        reviewKana,
        reviewVocab,
        masteredKana,
        masteredVocab,
        srsSchedule: {
          ...prev.srsSchedule,
          [itemId]: computeNextSrs(prev.srsSchedule[itemId], status),
        },
      };
    });
  };

  const handleRecordQuizComplete = (_score: number, _total: number, bestCombo: number, xpEarned: number) => {
    updateProgressWithBadges(
      (prev) => ({
        ...prev,
        xp: prev.xp + xpEarned,
        quizzesCompleted: prev.quizzesCompleted + 1,
        dailyQuizzesDone: prev.dailyQuizzesDone + 1,
        bestCombo: Math.max(prev.bestCombo, bestCombo),
      }),
      `+${xpEarned} XP dari sesi kuis!`,
    );
  };

  const handleClaimQuest = (questId: string, xpReward: number) => {
    playChime('levelup');
    updateProgressWithBadges(
      (prev) => {
        if (prev.claimedQuests.includes(questId)) return prev;
        return {
          ...prev,
          xp: prev.xp + xpReward,
          claimedQuests: [...prev.claimedQuests, questId],
        };
      },
      `Misi harian diklaim: +${xpReward} XP!`,
    );
  };

  const handleOpenPractice = (mode: PracticeMode, deck?: string, columns?: HiraganaGroup[]) => {
    setPracticeMode(mode);
    if (deck) setPracticeDeck(deck);
    setPracticeColumns(columns);
    setActiveTab('practice');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectKana = (kana: KanaChar, list: KanaChar[]) => {
    setSelectedKana(kana);
    setKanaNavList(list);
  };

  const currentIdx = selectedKana ? kanaNavList.findIndex((k) => k.id === selectedKana.id) : -1;

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F9FC] text-[#0F172A]">
      <Header
        activeTab={activeTab}
        onSelectTab={(tab) => {
          setActiveTab(tab);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onStartQuiz={() => handleOpenPractice('quiz')}
      />

      <main className="flex-1">
        {activeTab === 'roadmap' && (
          <RoadmapView
            progress={progress}
            onNavigate={(tab) => {
              setActiveTab(tab);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onOpenHiraganaColumn={(col) => {
              setHiraganaColumn(col);
              setActiveTab('hiragana');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onOpenKatakanaColumn={(col) => {
              setKatakanaColumn(col);
              setActiveTab('katakana');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onOpenPractice={handleOpenPractice}
            onClaimQuest={handleClaimQuest}
          />
        )}

        {activeTab === 'hiragana' && (
          <KanaView
            script="hiragana"
            progress={progress}
            selectedColumn={hiraganaColumn}
            onChangeColumn={setHiraganaColumn}
            onSelectKana={handleSelectKana}
            onCompleteDrill={handleCompleteDrill}
            onOpenPractice={handleOpenPractice}
          />
        )}

        {activeTab === 'katakana' && (
          <KanaView
            script="katakana"
            progress={progress}
            selectedColumn={katakanaColumn}
            onChangeColumn={setKatakanaColumn}
            onSelectKana={handleSelectKana}
            onCompleteDrill={handleCompleteDrill}
            onOpenPractice={handleOpenPractice}
          />
        )}

        {activeTab === 'vocab' && (
          <VocabView
            progress={progress}
            onToggleMasterVocab={handleToggleMasterVocab}
            onCompleteDrill={handleCompleteDrill}
            onOpenPractice={handleOpenPractice}
          />
        )}

        {activeTab === 'sentences' && (
          <KalimatView
            progress={progress}
            onCompleteSentence={handleCompleteSentence}
          />
        )}

        {activeTab === 'translate' && <TranslateView />}

        {activeTab === 'practice' && (
          <PracticeView
            initialMode={practiceMode}
            initialDeck={practiceDeck}
            initialColumns={practiceColumns}
            progress={progress}
            onRecordFlashcard={handleRecordFlashcard}
            onRecordQuizComplete={handleRecordQuizComplete}
          />
        )}
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="border-t border-slate-200 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-500">
          <p>
            <strong className="font-display font-bold text-slate-700">HansGo ハンズ語</strong> · Belajar bahasa Jepang santai dari nol. Progres tersimpan otomatis di browser ini.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <a
              href="https://hans-es.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-500 hover:text-sky-700 font-medium transition-colors"
            >
              Belajar Spanyol di HansEs →
            </a>
            <button
              type="button"
              onClick={() => setShowWelcome(true)}
              className="text-slate-500 hover:text-sky-700 font-medium cursor-pointer"
            >
              Tentang
            </button>
            <button
              type="button"
              onClick={() => handleOpenPractice('quiz')}
              className="text-sky-700 hover:underline font-medium cursor-pointer"
            >
              Latihan Kuis Cepat
            </button>
          </div>
        </div>
      </footer>

      {/* Solo Developer Demo Welcome Popup */}
      {showWelcome && <WelcomeModal onClose={handleCloseWelcome} />}

      {/* Kana Lesson Stage Modal */}
      {selectedKana && (
        <KanaLessonModal
          kana={selectedKana}
          isMastered={progress.masteredKana.includes(selectedKana.id)}
          onToggleMaster={handleToggleMasterKana}
          onClose={() => setSelectedKana(null)}
          onPrev={
            currentIdx > 0
              ? () => setSelectedKana(kanaNavList[currentIdx - 1])
              : undefined
          }
          onNext={
            currentIdx >= 0 && currentIdx < kanaNavList.length - 1
              ? () => setSelectedKana(kanaNavList[currentIdx + 1])
              : undefined
          }
        />
      )}

      {/* Floating XP / Badge Toast */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-xl bg-slate-900 text-white text-xs sm:text-sm font-semibold shadow-lg animate-pop-in whitespace-nowrap"
        >
          {toast}
        </div>
      )}
    </div>
  );
}
