import React from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  Flame,
  Play,
  Sparkles,
  Star,
  Zap,
} from 'lucide-react';
import { PUZZLES, PUZZLE_BY_ID } from '../data/puzzles';
import { LESSONS } from '../data/lessons';
import type { Lang, UserProgress } from '../types/game';
import { formatNumber, t, todayKey } from '../utils/format';
import {
  computeOverallBrainIndex,
  getLessonById,
  getRankForScore,
  getRecommendedStep,
} from '../utils/scoring';

interface HomeViewProps {
  progress: UserProgress;
  lang: Lang;
  onStartRecommended: () => void;
  onStartDailyWorkout: () => void;
  onOpenJourney: () => void;
  onOpenReport: () => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  progress,
  lang,
  onStartRecommended,
  onStartDailyWorkout,
  onOpenJourney,
  onOpenReport,
}) => {
  const solvedCount = Object.keys(progress.completedPuzzles).length;
  const totalCount = PUZZLES.length;
  const rank = getRankForScore(progress.totalScore);
  const brainIndex = computeOverallBrainIndex(progress);
  const nextStep = getRecommendedStep(progress);
  const dailyDoneToday = progress.dailyCompletedDates.includes(todayKey());
  const ArrowIcon = lang === 'fa' ? ArrowLeft : ArrowRight;

  const nextStepLabel =
    nextStep.kind === 'lesson'
      ? getLessonById(nextStep.id)?.title
      : PUZZLE_BY_ID[nextStep.id]?.title;

  return (
    <div className="space-y-4 pb-6 animate-pop">
      {/* Personal Welcome Card with Amir's Custom Mascot */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#0F5C5C] to-[#0A3E3E] text-white p-4 shadow-md">
        <div className="flex items-center gap-3.5">
          <div className="relative shrink-0">
            <img
              src={solvedCount >= 8 ? './amir/coach-celebrate.jpg' : './amir/coach-welcome.jpg'}
              alt="Amir"
              className="w-20 h-20 rounded-2xl object-cover border-2 border-[#F4B942] shadow-md bg-[#FAF6EE]"
            />
            <span className="absolute -bottom-1.5 -right-1.5 px-2 py-0.5 rounded-full bg-[#D98A1C] text-white text-[10px] font-black shadow-xs">
              {lang === 'fa' ? 'امیر' : 'Amir'}
            </span>
          </div>
          <div className="flex-1 space-y-1">
            <div className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-white/15 text-[#FDE68A] text-xs font-extrabold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{lang === 'fa' ? 'هدیه به بابا جان' : 'Made for Dad'}</span>
            </div>
            <h2 className="text-lg font-black leading-snug">
              {solvedCount === 0
                ? lang === 'fa'
                  ? 'سلام بابا جان! آماده‌ای شروع کنیم؟'
                  : 'Hi Dad! Ready for some fun puzzles?'
                : lang === 'fa'
                  ? 'خوش برگشتی بابا جان!'
                  : 'Welcome back, Dad!'}
            </h2>
            <p className="text-xs sm:text-sm text-white/85 font-medium leading-6">
              {solvedCount === 0
                ? lang === 'fa'
                  ? 'معماهای تصویری و منطقیِ شیرین؛ اول ترفندش را یاد می‌گیریم، بعد حل می‌کنیم!'
                  : "Fun picture & logic puzzles — first I'll show a quick trick, then you solve!"
                : t(rank.message, lang)}
            </p>
          </div>
        </div>
      </div>

      {/* Main Recommended Action Card (Teaches first when a new chapter starts!) */}
      <button
        onClick={onStartRecommended}
        className="w-full text-start rounded-3xl bg-white border-2 border-[#D98A1C]/70 p-4 shadow-xs active:scale-[0.98] transition group"
      >
        <div className="flex items-center justify-between gap-3">
          <div className="space-y-1 flex-1">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#FDF3E1] text-[#9A5B09] text-xs font-extrabold">
              {nextStep.kind === 'lesson' ? (
                <>
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>
                    {lang === 'fa'
                      ? `مرحله ${formatNumber(nextStep.tier, lang)} • اول آموزش کوتاه!`
                      : `Level ${nextStep.tier} • Quick Lesson First!`}
                  </span>
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5" />
                  <span>
                    {lang === 'fa'
                      ? `مرحله ${formatNumber(nextStep.tier, lang)} • ادامه مسیر`
                      : `Level ${nextStep.tier} • Continue Journey`}
                  </span>
                </>
              )}
            </div>
            <div className="text-lg font-black text-[#1E1B18]">
              {nextStepLabel ? t(nextStepLabel, lang) : lang === 'fa' ? 'شروع معما' : 'Start Puzzle'}
            </div>
            <p className="text-xs font-semibold text-[#6F665B]">
              {nextStep.kind === 'lesson'
                ? lang === 'fa'
                  ? '۱ دقیقه آموزش تصویری با امیر، بعد می‌ریم سراغ معماها'
                  : '1-minute visual trick with Amir, then jump into puzzles'
                : lang === 'fa'
                  ? 'معماها کم‌کم سخت‌تر و هیجان‌انگیزتر می‌شوند'
                  : 'Puzzles gradually get trickier as your skill grows'}
            </p>
          </div>
          <div className="w-13 h-13 rounded-2xl bg-[#D98A1C] text-white flex items-center justify-center shrink-0 shadow-sm">
            <ArrowIcon className="w-6 h-6" />
          </div>
        </div>
      </button>

      {/* Adaptive 5-Puzzle Daily Brain Mix */}
      <button
        onClick={onStartDailyWorkout}
        className="w-full text-start rounded-3xl bg-[#E6F2F0] border border-[#B5DAD3] p-4 active:scale-[0.98] transition"
      >
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-[#0F5C5C] text-white flex items-center justify-center shrink-0">
              <Zap className="w-6 h-6 text-[#FDE68A]" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-base font-black text-[#0B3F3F]">
                  {lang === 'fa' ? 'چالش ۵ معمایی روزانه' : 'Daily 5-Puzzle Mix'}
                </span>
                {dailyDoneToday && (
                  <span className="px-2 py-0.5 rounded-full bg-[#1E8449] text-white text-[10px] font-extrabold">
                    {lang === 'fa' ? 'انجام شد ✓' : 'Done ✓'}
                  </span>
                )}
              </div>
              <p className="text-xs font-semibold text-[#2A5E5E] mt-0.5">
                {lang === 'fa'
                  ? '۵ معمای متنوع متناسب با سطح هوش امروزت + کارنامه فوری!'
                  : '5 mixed puzzles matched to your level + instant rating!'}
              </p>
            </div>
          </div>
          <ArrowIcon className="w-5 h-5 text-[#0F5C5C] shrink-0" />
        </div>
      </button>

      {/* Quick Stats Row */}
      <div className="grid grid-cols-3 gap-2.5">
        <button
          onClick={onOpenReport}
          className="rounded-2xl bg-white border border-[#E7DEC9] p-3 text-center active:scale-95 transition"
        >
          <div className="inline-flex items-center justify-center w-8 h-8 rounded-xl bg-[#FDF3E1] text-[#D98A1C] mb-1">
            <Award className="w-4.5 h-4.5" />
          </div>
          <div className="text-lg font-black text-[#1E1B18]">
            {formatNumber(progress.totalScore, lang)}
          </div>
          <div className="text-[11px] font-bold text-[#6F665B]">
            {lang === 'fa' ? 'امتیاز کل' : 'Score'}
          </div>
        </button>

        <button
          onClick={onOpenJourney}
          className="rounded-2xl bg-white border border-[#E7DEC9] p-3 text-center active:scale-95 transition"
        >
          <div className="inline-flex items-center justify-center w-8 h-8 rounded-xl bg-[#E6F2F0] text-[#0F5C5C] mb-1">
            <Sparkles className="w-4.5 h-4.5" />
          </div>
          <div className="text-lg font-black text-[#1E1B18]">
            {formatNumber(solvedCount, lang)}/{formatNumber(totalCount, lang)}
          </div>
          <div className="text-[11px] font-bold text-[#6F665B]">
            {lang === 'fa' ? 'معمای حل‌شده' : 'Solved'}
          </div>
        </button>

        <button
          onClick={onOpenReport}
          className="rounded-2xl bg-white border border-[#E7DEC9] p-3 text-center active:scale-95 transition"
        >
          <div className="inline-flex items-center justify-center w-8 h-8 rounded-xl bg-[#FCECE8] text-[#C84B31] mb-1">
            <Flame className="w-4.5 h-4.5" />
          </div>
          <div className="text-lg font-black text-[#1E1B18]">
            {formatNumber(progress.bestStreak, lang)}
          </div>
          <div className="text-[11px] font-bold text-[#6F665B]">
            {lang === 'fa' ? 'بهترین زنجیره' : 'Best Streak'}
          </div>
        </button>
      </div>

      {/* Rank Preview Banner */}
      <button
        onClick={onOpenReport}
        className="w-full rounded-3xl bg-white border border-[#E7DEC9] p-4 flex items-center justify-between gap-3 active:scale-[0.98] transition"
      >
        <div className="space-y-1 text-start">
          <div className="flex items-center gap-1">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                className={`w-4 h-4 ${
                  i < rank.stars ? 'fill-[#F4B942] text-[#D98A1C]' : 'text-[#DDD3C0]'
                }`}
              />
            ))}
          </div>
          <div className="text-base font-black text-[#1E1B18]">
            {lang === 'fa' ? `رتبه فعلی: ${t(rank.title, lang)}` : `Rank: ${t(rank.title, lang)}`}
          </div>
          <div className="text-xs font-semibold text-[#6F665B]">
            {lang === 'fa'
              ? `شاخص مهارت: ${formatNumber(brainIndex, lang)} از ۱۰۰ • ${formatNumber(progress.completedLessons.length, lang)}/${formatNumber(LESSONS.length, lang)} آموزش`
              : `Skill Index: ${brainIndex}/100 • ${progress.completedLessons.length}/${LESSONS.length} lessons`}
          </div>
        </div>
        <span className="px-3 py-1.5 rounded-xl bg-[#FAF6EE] border border-[#E2D8C5] text-xs font-extrabold text-[#0F5C5C] shrink-0">
          {lang === 'fa' ? 'کارنامه' : 'Report'}
        </span>
      </button>
    </div>
  );
};
