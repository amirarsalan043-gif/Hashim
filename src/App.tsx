import React, { useEffect, useState } from 'react';
import {
  Award,
  BookOpen,
  Compass,
  Home,
  Sparkles,
  Type,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { CHAPTERS, PUZZLES, PUZZLE_BY_ID, SKILL_META } from './data/puzzles';
import type { SkillCategory, UserProgress } from './types/game';
import { formatNumber, t, todayKey } from './utils/format';
import {
  buildAdaptiveWorkout,
  getLessonById,
  getNextAfterPuzzle,
  getRecommendedStep,
} from './utils/scoring';
import { playCelebrationSound } from './utils/sound';
import { DEFAULT_PROGRESS, loadProgress, saveProgress } from './utils/storage';
import { HomeView } from './components/HomeView';
import { JourneyView } from './components/JourneyView';
import { LessonsListView } from './components/LessonsListView';
import { ReportCardView } from './components/ReportCardView';
import { LessonView } from './components/LessonView';
import { PuzzleView } from './components/PuzzleView';
import { SessionSummaryModal } from './components/SessionSummaryModal';

type TabKey = 'home' | 'journey' | 'lessons' | 'report';

type ActiveMode =
  | { kind: 'tabs' }
  | { kind: 'lesson'; lessonId: string; returnToPuzzleId?: string }
  | { kind: 'journey-puzzle'; puzzleId: string; chapterStats: { solved: number; firstTry: number; points: number } }
  | {
      kind: 'queue';
      label: { fa: string; en: string };
      isDaily?: boolean;
      puzzleIds: string[];
      index: number;
      solved: number;
      firstTry: number;
      points: number;
    };

interface SummaryState {
  title: string;
  subtitle: string;
  puzzlesSolved: number;
  firstTryCount: number;
  pointsEarned: number;
}

export const App: React.FC = () => {
  const [progress, setProgress] = useState<UserProgress>(() => loadProgress());
  const [tab, setTab] = useState<TabKey>('home');
  const [mode, setMode] = useState<ActiveMode>({ kind: 'tabs' });
  const [summary, setSummary] = useState<SummaryState | null>(null);

  const lang = progress.lang;

  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'fa' ? 'rtl' : 'ltr';
    document.documentElement.classList.toggle('large-text', progress.largeText);
  }, [lang, progress.largeText]);

  const toggleLang = () => {
    setProgress((p) => ({ ...p, lang: p.lang === 'fa' ? 'en' : 'fa' }));
  };

  const toggleLargeText = () => {
    setProgress((p) => ({ ...p, largeText: !p.largeText }));
  };

  const toggleSound = () => {
    setProgress((p) => ({ ...p, soundEnabled: !p.soundEnabled }));
  };

  const openLesson = (lessonId: string, returnToPuzzleId?: string) => {
    setMode({ kind: 'lesson', lessonId, returnToPuzzleId });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openJourneyPuzzle = (puzzleId: string) => {
    setMode({
      kind: 'journey-puzzle',
      puzzleId,
      chapterStats: { solved: 0, firstTry: 0, points: 0 },
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const startRecommended = () => {
    const rec = getRecommendedStep(progress);
    if (rec.kind === 'lesson') {
      openLesson(rec.id);
    } else {
      openJourneyPuzzle(rec.id);
    }
  };

  const startDailyWorkout = () => {
    const workout = buildAdaptiveWorkout(progress, 5);
    setMode({
      kind: 'queue',
      label: { fa: 'چالش روزانه', en: 'Daily Mix' },
      isDaily: true,
      puzzleIds: workout.map((p) => p.id),
      index: 0,
      solved: 0,
      firstTry: 0,
      points: 0,
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const practiceSkill = (skill: SkillCategory) => {
    const skillPuzzles = PUZZLES.filter((p) => p.skill === skill);
    // Unsolved first, ordered from easier to harder
    const ordered = [
      ...skillPuzzles.filter((p) => !progress.completedPuzzles[p.id]),
      ...skillPuzzles.filter((p) => Boolean(progress.completedPuzzles[p.id])),
    ].slice(0, 5);

    setMode({
      kind: 'queue',
      label: SKILL_META[skill].short,
      puzzleIds: ordered.map((p) => p.id),
      index: 0,
      solved: 0,
      firstTry: 0,
      points: 0,
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLessonComplete = (lessonId: string) => {
    const updatedLessons = progress.completedLessons.includes(lessonId)
      ? progress.completedLessons
      : [...progress.completedLessons, lessonId];

    const updatedProgress: UserProgress = {
      ...progress,
      completedLessons: updatedLessons,
      totalScore: progress.completedLessons.includes(lessonId)
        ? progress.totalScore
        : progress.totalScore + 50,
    };
    setProgress(updatedProgress);

    if (mode.kind === 'lesson' && mode.returnToPuzzleId) {
      openJourneyPuzzle(mode.returnToPuzzleId);
      return;
    }

    // Move right into the first unsolved puzzle of this lesson's chapter!
    const lesson = getLessonById(lessonId);
    const chapter = CHAPTERS.find((c) => c.tier === lesson?.tier);
    if (chapter) {
      const nextUnlearnedLesson = chapter.lessonIds.find((id) => !updatedLessons.includes(id));
      if (nextUnlearnedLesson) {
        openLesson(nextUnlearnedLesson);
        return;
      }
      const nextPuzzleId =
        chapter.puzzleIds.find((id) => !updatedProgress.completedPuzzles[id]) ??
        chapter.puzzleIds[0];
      openJourneyPuzzle(nextPuzzleId);
      return;
    }

    setMode({ kind: 'tabs' });
  };

  const handlePuzzleSolved = (payload: {
    puzzleId: string;
    attempts: number;
    hintsUsed: number;
    scoreEarned: number;
    firstTry: boolean;
  }) => {
    const wasAlreadySolved = Boolean(progress.completedPuzzles[payload.puzzleId]);
    const nextStreak = payload.firstTry ? progress.currentStreak + 1 : 0;

    setProgress((prev) => {
      const existing = prev.completedPuzzles[payload.puzzleId];
      const bestScore = existing ? Math.max(existing.scoreEarned, payload.scoreEarned) : payload.scoreEarned;
      const addedScore = wasAlreadySolved ? 0 : payload.scoreEarned;

      return {
        ...prev,
        totalScore: prev.totalScore + addedScore,
        currentStreak: nextStreak,
        bestStreak: Math.max(prev.bestStreak, nextStreak),
        completedPuzzles: {
          ...prev.completedPuzzles,
          [payload.puzzleId]: {
            puzzleId: payload.puzzleId,
            attempts: existing ? Math.min(existing.attempts, payload.attempts) : payload.attempts,
            hintsUsed: existing ? Math.min(existing.hintsUsed, payload.hintsUsed) : payload.hintsUsed,
            scoreEarned: bestScore,
            firstTry: existing ? existing.firstTry || payload.firstTry : payload.firstTry,
            solvedAt: Date.now(),
          },
        },
      };
    });

    if (mode.kind === 'journey-puzzle') {
      setMode({
        ...mode,
        chapterStats: {
          solved: mode.chapterStats.solved + 1,
          firstTry: mode.chapterStats.firstTry + (payload.firstTry ? 1 : 0),
          points: mode.chapterStats.points + (wasAlreadySolved ? 0 : payload.scoreEarned),
        },
      });
    } else if (mode.kind === 'queue') {
      setMode({
        ...mode,
        solved: mode.solved + 1,
        firstTry: mode.firstTry + (payload.firstTry ? 1 : 0),
        points: mode.points + payload.scoreEarned,
      });
    }
  };

  const handleNextAfterPuzzle = () => {
    if (mode.kind === 'queue') {
      if (mode.index < mode.puzzleIds.length - 1) {
        setMode({ ...mode, index: mode.index + 1 });
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        if (mode.isDaily) {
          const today = todayKey();
          if (!progress.dailyCompletedDates.includes(today)) {
            setProgress((p) => ({
              ...p,
              dailyCompletedDates: [...p.dailyCompletedDates, today],
            }));
          }
        }
        playCelebrationSound(progress.soundEnabled);
        setSummary({
          title:
            lang === 'fa'
              ? 'آفرین بابا جان! تمرین امروز کامل شد!'
              : 'Bravo Dad! Workout Complete!',
          subtitle:
            lang === 'fa'
              ? 'ذهنت امروز عالی کار کرد! کارنامه هوش تو به‌روزرسانی شد.'
              : 'Your mind was sharp today! Your skill rating has been updated.',
          puzzlesSolved: mode.solved,
          firstTryCount: mode.firstTry,
          pointsEarned: mode.points,
        });
        setMode({ kind: 'tabs' });
      }
      return;
    }

    if (mode.kind === 'journey-puzzle') {
      const next = getNextAfterPuzzle(mode.puzzleId, progress);
      if (next.kind === 'lesson') {
        openLesson(next.id);
      } else if (next.kind === 'puzzle') {
        setMode({
          kind: 'journey-puzzle',
          puzzleId: next.id,
          chapterStats: mode.chapterStats,
        });
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        playCelebrationSound(progress.soundEnabled);
        setSummary({
          title:
            lang === 'fa'
              ? `مرحله ${formatNumber(next.tier, lang)} با افتخار تمام شد!`
              : `Level ${next.tier} Complete!`,
          subtitle:
            next.tier < 6
              ? lang === 'fa'
                ? `آماده‌ای برویم سراغ مرحله ${formatNumber(next.tier + 1, lang)}؟ معماهای جذاب‌تری منتظرند!`
                : `Ready for Level ${next.tier + 1}? Even cleverer puzzles await!`
              : lang === 'fa'
                ? 'ماشاالله! همه ۶ مرحله هوش بابا را فتح کردی!'
                : 'Incredible! You conquered all 6 levels of Baba’s Brain!',
          puzzlesSolved: Math.max(mode.chapterStats.solved, 1),
          firstTryCount: mode.chapterStats.firstTry,
          pointsEarned: mode.chapterStats.points,
        });
        setMode({ kind: 'tabs' });
      }
    }
  };

  const resetProgress = () => {
    setProgress((prev) => ({
      ...DEFAULT_PROGRESS,
      lang: prev.lang,
      largeText: prev.largeText,
      soundEnabled: prev.soundEnabled,
    }));
  };

  const activePuzzle =
    mode.kind === 'journey-puzzle'
      ? PUZZLE_BY_ID[mode.puzzleId]
      : mode.kind === 'queue'
        ? PUZZLE_BY_ID[mode.puzzleIds[mode.index]]
        : null;

  const activeLesson = mode.kind === 'lesson' ? getLessonById(mode.lessonId) : null;

  return (
    <div className="app-shell flex flex-col min-h-[100dvh]">
      {/* Sticky Top Header */}
      <header className="sticky top-0 z-30 safe-top bg-[#FAF6EE]/92 backdrop-blur-md border-b border-[#EAE2D3] px-4 pb-2.5">
        <div className="flex items-center justify-between gap-2">
          <button
            onClick={() => {
              setMode({ kind: 'tabs' });
              setTab('home');
            }}
            className="flex items-center gap-2.5 text-start"
          >
            <img
              src="./icons/icon-192.png"
              alt="Hosh Baba"
              className="w-9 h-9 rounded-xl shadow-xs border border-[#D98A1C]/50"
            />
            <div>
              <h1 className="text-base font-black text-[#0F5C5C] leading-none">
                {lang === 'fa' ? 'هوشِ بابا' : "Baba's Brain"}
              </h1>
              <div className="inline-flex items-center gap-1 text-[11px] font-extrabold text-[#9A5B09] mt-0.5">
                <Sparkles className="w-3 h-3 text-[#D98A1C]" />
                <span>{formatNumber(progress.totalScore, lang)}</span>
              </div>
            </div>
          </button>

          <div className="flex items-center gap-1.5">
            <button
              onClick={toggleLargeText}
              aria-label="Toggle text size"
              className={`h-9 px-2.5 rounded-xl border text-xs font-black transition active:scale-95 flex items-center gap-1 ${
                progress.largeText
                  ? 'bg-[#0F5C5C] border-[#0F5C5C] text-white'
                  : 'bg-white border-[#E2D8C5] text-[#5F584F]'
              }`}
              title={lang === 'fa' ? 'بزرگ‌نمایی متن' : 'Large text'}
            >
              <Type className="w-3.5 h-3.5" />
              <span>{progress.largeText ? '+' : ''}</span>
            </button>

            <button
              onClick={toggleSound}
              aria-label="Toggle sound"
              className="w-9 h-9 rounded-xl bg-white border border-[#E2D8C5] text-[#5F584F] flex items-center justify-center active:scale-95 transition"
              title={lang === 'fa' ? 'صدا' : 'Sound'}
            >
              {progress.soundEnabled ? <Volume2 className="w-4 h-4 text-[#0F5C5C]" /> : <VolumeX className="w-4 h-4" />}
            </button>

            <button
              onClick={toggleLang}
              className="h-9 px-2.5 rounded-xl bg-white border border-[#E2D8C5] text-xs font-black text-[#0F5C5C] active:scale-95 transition"
            >
              {lang === 'fa' ? 'EN' : 'فارسی'}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className={`flex-1 px-4 pt-4 ${mode.kind === 'tabs' ? 'pb-24' : 'pb-6'}`}>
        {mode.kind === 'lesson' && activeLesson && (
          <LessonView
            lesson={activeLesson}
            lang={lang}
            soundEnabled={progress.soundEnabled}
            onComplete={handleLessonComplete}
            onBack={() =>
              mode.returnToPuzzleId
                ? openJourneyPuzzle(mode.returnToPuzzleId)
                : setMode({ kind: 'tabs' })
            }
          />
        )}

        {(mode.kind === 'journey-puzzle' || mode.kind === 'queue') && activePuzzle && (
          <PuzzleView
            puzzle={activePuzzle}
            lang={lang}
            soundEnabled={progress.soundEnabled}
            currentStreak={progress.currentStreak}
            alreadySolved={Boolean(progress.completedPuzzles[activePuzzle.id])}
            sessionLabel={
              mode.kind === 'queue'
                ? t(mode.label, lang)
                : undefined
            }
            sessionProgress={
              mode.kind === 'queue'
                ? { current: mode.index + 1, total: mode.puzzleIds.length }
                : undefined
            }
            onSolved={handlePuzzleSolved}
            onNext={handleNextAfterPuzzle}
            onBack={() => setMode({ kind: 'tabs' })}
            onOpenLesson={
              mode.kind === 'journey-puzzle'
                ? (lid) => openLesson(lid, activePuzzle.id)
                : undefined
            }
          />
        )}

        {mode.kind === 'tabs' && tab === 'home' && (
          <HomeView
            progress={progress}
            lang={lang}
            onStartRecommended={startRecommended}
            onStartDailyWorkout={startDailyWorkout}
            onOpenJourney={() => setTab('journey')}
            onOpenReport={() => setTab('report')}
          />
        )}

        {mode.kind === 'tabs' && tab === 'journey' && (
          <JourneyView
            progress={progress}
            lang={lang}
            onOpenLesson={(lid) => openLesson(lid)}
            onOpenPuzzle={openJourneyPuzzle}
          />
        )}

        {mode.kind === 'tabs' && tab === 'lessons' && (
          <LessonsListView
            progress={progress}
            lang={lang}
            onOpenLesson={(lid) => openLesson(lid)}
          />
        )}

        {mode.kind === 'tabs' && tab === 'report' && (
          <ReportCardView
            progress={progress}
            lang={lang}
            onPracticeSkill={practiceSkill}
            onResetProgress={resetProgress}
          />
        )}
      </main>

      {/* Bottom Tab Navigation */}
      {mode.kind === 'tabs' && (
        <nav className="fixed bottom-0 inset-x-0 z-30 bg-white/95 backdrop-blur-md border-t border-[#E7DEC9] safe-bottom">
          <div className="max-w-[480px] mx-auto grid grid-cols-4 px-2 pt-1.5">
            {[
              { key: 'home' as const, icon: Home, fa: 'خانه', en: 'Home' },
              { key: 'journey' as const, icon: Compass, fa: 'مسیر', en: 'Levels' },
              { key: 'lessons' as const, icon: BookOpen, fa: 'آموزش', en: 'Tricks' },
              { key: 'report' as const, icon: Award, fa: 'کارنامه', en: 'Rating' },
            ].map((item) => {
              const Icon = item.icon;
              const active = tab === item.key;
              return (
                <button
                  key={item.key}
                  onClick={() => {
                    setTab(item.key);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className={`flex flex-col items-center justify-center py-1.5 rounded-2xl transition ${
                    active ? 'text-[#0F5C5C]' : 'text-[#8C8275]'
                  }`}
                >
                  <div
                    className={`px-3.5 py-1 rounded-full transition ${
                      active ? 'bg-[#E6F2F0]' : ''
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className={`text-[11px] mt-0.5 ${active ? 'font-black' : 'font-bold'}`}>
                    {lang === 'fa' ? item.fa : item.en}
                  </span>
                </button>
              );
            })}
          </div>
        </nav>
      )}

      {/* Session / Chapter Celebration Modal */}
      {summary && (
        <SessionSummaryModal
          lang={lang}
          title={summary.title}
          subtitle={summary.subtitle}
          puzzlesSolved={summary.puzzlesSolved}
          firstTryCount={summary.firstTryCount}
          pointsEarned={summary.pointsEarned}
          totalScore={progress.totalScore}
          onViewReport={() => {
            setSummary(null);
            setTab('report');
          }}
          onContinue={() => {
            setSummary(null);
            startRecommended();
          }}
        />
      )}
    </div>
  );
};

export default App;
