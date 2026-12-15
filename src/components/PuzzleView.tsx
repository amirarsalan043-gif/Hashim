import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Flame,
  Lightbulb,
  Sparkles,
} from 'lucide-react';
import { SKILL_META } from '../data/puzzles';
import type { Lang, Puzzle } from '../types/game';
import { formatNumber, t } from '../utils/format';
import { calculatePuzzleScore } from '../utils/scoring';
import { playSuccessSound, playWrongSound } from '../utils/sound';
import { VisualRenderer } from './visuals/VisualRenderer';

interface PuzzleViewProps {
  puzzle: Puzzle;
  lang: Lang;
  soundEnabled: boolean;
  currentStreak: number;
  sessionLabel?: string;
  sessionProgress?: { current: number; total: number };
  alreadySolved?: boolean;
  onSolved: (payload: {
    puzzleId: string;
    attempts: number;
    hintsUsed: number;
    scoreEarned: number;
    firstTry: boolean;
  }) => void;
  onNext: () => void;
  onBack: () => void;
  onOpenLesson?: (lessonId: string) => void;
}

export const PuzzleView: React.FC<PuzzleViewProps> = ({
  puzzle,
  lang,
  soundEnabled,
  currentStreak,
  sessionLabel,
  sessionProgress,
  alreadySolved,
  onSolved,
  onNext,
  onBack,
  onOpenLesson,
}) => {
  const [attempts, setAttempts] = useState(0);
  const [wrongPicks, setWrongPicks] = useState<number[]>([]);
  const [hintsShown, setHintsShown] = useState(0);
  const [solved, setSolved] = useState(false);
  const [earnedBreakdown, setEarnedBreakdown] = useState<ReturnType<typeof calculatePuzzleScore> | null>(null);
  const [shakeOpt, setShakeOpt] = useState<number | null>(null);

  useEffect(() => {
    setAttempts(0);
    setWrongPicks([]);
    setHintsShown(0);
    setSolved(false);
    setEarnedBreakdown(null);
    setShakeOpt(null);
  }, [puzzle.id]);

  const skillMeta = SKILL_META[puzzle.skill];
  const BackIcon = lang === 'fa' ? ArrowRight : ArrowLeft;
  const NextIcon = lang === 'fa' ? ArrowLeft : ArrowRight;

  const handlePick = (opt: number) => {
    if (solved || wrongPicks.includes(opt)) return;
    const nextAttempts = attempts + 1;
    setAttempts(nextAttempts);

    if (opt === puzzle.answer) {
      const breakdown = calculatePuzzleScore(puzzle.tier, nextAttempts, hintsShown, currentStreak);
      setSolved(true);
      setEarnedBreakdown(breakdown);
      playSuccessSound(soundEnabled);
      onSolved({
        puzzleId: puzzle.id,
        attempts: nextAttempts,
        hintsUsed: hintsShown,
        scoreEarned: breakdown.total,
        firstTry: nextAttempts === 1,
      });
    } else {
      setWrongPicks((prev) => [...prev, opt]);
      setShakeOpt(opt);
      playWrongSound(soundEnabled);
      setTimeout(() => setShakeOpt(null), 400);
    }
  };

  const revealHint = () => {
    if (hintsShown < 2) {
      setHintsShown((h) => h + 1);
    }
  };

  return (
    <div className="space-y-3.5 pb-10 animate-pop">
      {/* Header Controls */}
      <div className="flex items-center justify-between gap-2">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white border border-[#E5DAC6] text-sm font-bold text-[#1E1B18] active:scale-95 transition"
        >
          <BackIcon className="w-4 h-4" />
          <span>{lang === 'fa' ? 'بازگشت' : 'Back'}</span>
        </button>

        <div className="flex items-center gap-1.5">
          {sessionLabel && (
            <span className="px-2.5 py-1 rounded-full bg-[#FAF0DC] text-[#8C5A08] text-xs font-extrabold">
              {sessionLabel}
            </span>
          )}
          <span
            className="px-2.5 py-1 rounded-full text-xs font-extrabold"
            style={{ backgroundColor: skillMeta.bg, color: skillMeta.color }}
          >
            {t(skillMeta.short, lang)}
          </span>
          <span className="px-2.5 py-1 rounded-full bg-[#0F5C5C]/10 text-[#0F5C5C] text-xs font-extrabold">
            {lang === 'fa' ? `سطح ${formatNumber(puzzle.tier, lang)}` : `Tier ${puzzle.tier}`}
          </span>
        </div>
      </div>

      {/* Optional Session Bar */}
      {sessionProgress && (
        <div className="flex items-center gap-2">
          <div className="flex-1 h-2 bg-[#E8DFCE] rounded-full overflow-hidden">
            <div
              className="h-full bg-[#0F5C5C] rounded-full transition-all duration-300"
              style={{ width: `${(sessionProgress.current / sessionProgress.total) * 100}%` }}
            />
          </div>
          <span className="text-xs font-extrabold text-[#5F584F]">
            {formatNumber(sessionProgress.current, lang)} / {formatNumber(sessionProgress.total, lang)}
          </span>
        </div>
      )}

      {/* Main Puzzle Card */}
      <div className="rounded-3xl bg-white border border-[#E7DEC9] p-4 shadow-xs space-y-3.5">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h2 className="text-lg font-black text-[#1E1B18] leading-snug">
              {t(puzzle.title, lang)}
            </h2>
            <p className="text-sm sm:text-base font-bold text-[#3C362F] mt-1 leading-7">
              {t(puzzle.prompt, lang)}
            </p>
          </div>
          {puzzle.lessonId && onOpenLesson && !solved && (
            <button
              onClick={() => onOpenLesson(puzzle.lessonId!)}
              className="shrink-0 inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-[#FDF3E1] border border-[#EBC687] text-[#9A5B09] text-xs font-extrabold active:scale-95 transition"
              title={lang === 'fa' ? 'مرور ترفند' : 'Review trick'}
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>{lang === 'fa' ? 'ترفند' : 'Trick'}</span>
            </button>
          )}
        </div>

        {/* Visual Artwork */}
        <VisualRenderer visual={puzzle.visual} lang={lang} />

        {/* Answer Options */}
        <div className="grid grid-cols-2 gap-2.5 pt-1">
          {puzzle.options.map((opt) => {
            const isWrong = wrongPicks.includes(opt);
            const isCorrect = solved && opt === puzzle.answer;

            return (
              <button
                key={opt}
                disabled={solved || isWrong}
                onClick={() => handlePick(opt)}
                className={`min-h-[60px] px-3 py-2 rounded-2xl border-2 font-black transition flex flex-col items-center justify-center ${
                  shakeOpt === opt ? 'animate-shake' : ''
                } ${
                  isCorrect
                    ? 'bg-[#1E8449] border-[#145A32] text-white shadow-sm scale-[1.02]'
                    : isWrong
                      ? 'bg-[#F8ECE8] border-[#E2B5A9] text-[#A95645] line-through opacity-70'
                      : 'bg-[#FAF6EE]/60 border-[#DED4C0] text-[#1E1B18] hover:border-[#0F5C5C] active:scale-95'
                }`}
              >
                <span className="text-2xl leading-none">{formatNumber(opt, lang)}</span>
                {puzzle.unit && (
                  <span
                    className={`text-xs font-bold mt-1 ${
                      isCorrect ? 'text-white/90' : 'text-[#6F665B]'
                    }`}
                  >
                    {t(puzzle.unit, lang)}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Gentle Try-Again Nudge */}
        {wrongPicks.length > 0 && !solved && (
          <div className="flex items-center justify-between gap-2 rounded-2xl bg-[#FDF3E1] border border-[#EBC687] px-3.5 py-2.5 animate-pop">
            <p className="text-xs sm:text-sm font-bold text-[#8C5208]">
              {lang === 'fa'
                ? 'اشکال ندارد بابا جان! یک بار دیگر نگاه کن یا از امیر راهنمایی بگیر.'
                : 'No worries, Dad! Take another look or ask Amir for a hint.'}
            </p>
          </div>
        )}

        {/* Hint Controls (before solved) */}
        {!solved && (
          <div className="space-y-2.5">
            {hintsShown > 0 && (
              <div className="rounded-2xl bg-[#E6F2F0] border border-[#B5DAD3] p-3.5 space-y-2 animate-pop">
                <div className="flex items-start gap-3">
                  <img
                    src="./amir/coach-hint.jpg"
                    alt="Amir Hint"
                    className="w-13 h-13 rounded-2xl object-cover border-2 border-[#0F5C5C]/40 shrink-0"
                  />
                  <div className="space-y-1.5 flex-1">
                    <div className="text-xs font-extrabold text-[#0F5C5C]">
                      {lang === 'fa' ? 'راهنمایی امیر:' : "Amir's Hint:"}
                    </div>
                    <p className="text-sm font-bold text-[#154444] leading-6">
                      {t(puzzle.hints[0], lang)}
                    </p>
                    {hintsShown >= 2 && (
                      <p className="text-sm font-bold text-[#0C3636] leading-6 pt-1.5 border-t border-[#B5DAD3]">
                        {t(puzzle.hints[1], lang)}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            )}

            {hintsShown < 2 && (
              <button
                onClick={revealHint}
                className="w-full py-2.5 px-4 rounded-2xl bg-[#FAF6EE] border border-[#DDD3C0] text-[#5C5349] font-bold text-sm hover:border-[#0F5C5C] active:scale-[0.98] transition flex items-center justify-center gap-2"
              >
                <Lightbulb className="w-4 h-4 text-[#D98A1C]" />
                <span>
                  {hintsShown === 0
                    ? lang === 'fa'
                      ? 'راهنمایی امیر را ببین'
                      : "See Amir's Hint"
                    : lang === 'fa'
                      ? 'یک راهنمایی بیشتر بده'
                      : 'Give Me One More Hint'}
                </span>
              </button>
            )}
          </div>
        )}
      </div>

      {/* Solved Celebration & Explanation Card */}
      {solved && earnedBreakdown && (
        <div className="rounded-3xl bg-white border-2 border-[#1E8449]/40 p-4 shadow-sm space-y-3.5 animate-pop">
          <div className="flex items-center gap-3">
            <img
              src="./amir/coach-celebrate.jpg"
              alt="Amir Celebrating"
              className="w-16 h-16 rounded-2xl object-cover border-2 border-[#D98A1C] shrink-0"
            />
            <div className="flex-1">
              <div className="flex items-center gap-1.5 text-[#1E8449] font-black text-lg">
                <CheckCircle2 className="w-5 h-5" />
                <span>
                  {attempts === 1
                    ? lang === 'fa'
                      ? 'آفرین بابا جان! درجا حل کردی!'
                      : 'Bravo Dad! First-try mastery!'
                    : lang === 'fa'
                      ? 'عالی بود! بالاخره مچش را گرفتی!'
                      : 'Awesome! You cracked it!'}
                </span>
              </div>
              {!alreadySolved ? (
                <div className="flex flex-wrap items-center gap-1.5 mt-1.5">
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#FDF3E1] text-[#9A5B09] text-xs font-extrabold">
                    <Sparkles className="w-3 h-3" />
                    +{formatNumber(earnedBreakdown.total, lang)} {lang === 'fa' ? 'امتیاز' : 'pts'}
                  </span>
                  {earnedBreakdown.firstTryBonus > 0 && (
                    <span className="px-2 py-0.5 rounded-full bg-[#E8F6EE] text-[#1E8449] text-[11px] font-bold">
                      {lang === 'fa' ? 'پاداش اولین تلاش' : 'First-Try Bonus'}
                    </span>
                  )}
                  {earnedBreakdown.streakBonus > 0 && (
                    <span className="inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full bg-[#FCECE8] text-[#C84B31] text-[11px] font-bold">
                      <Flame className="w-3 h-3" />
                      +{formatNumber(earnedBreakdown.streakBonus, lang)}
                    </span>
                  )}
                </div>
              ) : (
                <p className="text-xs font-bold text-[#6F665B] mt-1">
                  {lang === 'fa' ? 'مرور عالی بود! (قبلاً امتیازش ثبت شده)' : 'Great refresher! (Already scored earlier)'}
                </p>
              )}
            </div>
          </div>

          <div className="rounded-2xl bg-[#FAF6EE] border border-[#EAE2D3] p-3.5">
            <div className="text-xs font-extrabold text-[#0F5C5C] mb-1">
              {lang === 'fa' ? 'چرا این جواب درست است؟' : 'Why it works:'}
            </div>
            <p className="text-sm font-semibold text-[#2A2520] leading-7">
              {t(puzzle.explanation, lang)}
            </p>
          </div>

          <button
            onClick={onNext}
            className="w-full py-4 px-5 rounded-2xl bg-[#0F5C5C] text-white font-black text-base shadow-sm active:scale-[0.98] transition flex items-center justify-center gap-2"
          >
            <span>{lang === 'fa' ? 'معمای بعدی' : 'Next Puzzle'}</span>
            <NextIcon className="w-5 h-5" />
          </button>
        </div>
      )}
    </div>
  );
};
