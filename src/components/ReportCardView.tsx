import React, { useState } from 'react';
import { Award, Flame, RotateCcw, Sparkles, Star, Trophy } from 'lucide-react';
import { PUZZLES, SKILL_META } from '../data/puzzles';
import type { Lang, SkillCategory, UserProgress } from '../types/game';
import { formatNumber, t } from '../utils/format';
import {
  computeOverallBrainIndex,
  computeSkillStats,
  getRankForScore,
} from '../utils/scoring';

interface ReportCardViewProps {
  progress: UserProgress;
  lang: Lang;
  onPracticeSkill: (skill: SkillCategory) => void;
  onResetProgress: () => void;
}

export const ReportCardView: React.FC<ReportCardViewProps> = ({
  progress,
  lang,
  onPracticeSkill,
  onResetProgress,
}) => {
  const [confirmReset, setConfirmReset] = useState(false);

  const brainIndex = computeOverallBrainIndex(progress);
  const rank = getRankForScore(progress.totalScore);
  const skillStats = computeSkillStats(progress.completedPuzzles);
  const solvedList = Object.values(progress.completedPuzzles);
  const totalSolved = solvedList.length;
  const firstTryCount = solvedList.filter((r) => r.firstTry).length;
  const firstTryPct = totalSolved > 0 ? Math.round((firstTryCount / totalSolved) * 100) : 0;

  const strongest = [...skillStats].sort((a, b) => b.rating - a.rating)[0];
  const ringCircumference = 2 * Math.PI * 44;
  const ringOffset = ringCircumference - (brainIndex / 100) * ringCircumference;

  return (
    <div className="space-y-4 pb-8 animate-pop">
      {/* Official Dad Brain Rating Hero */}
      <div className="rounded-3xl bg-gradient-to-br from-[#0F5C5C] to-[#0A3B3B] text-white p-5 shadow-md space-y-4">
        <div className="flex items-center gap-4">
          {/* Circular Brain Rating Gauge */}
          <div className="relative w-26 h-26 shrink-0 flex items-center justify-center">
            <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
              <circle
                cx="50"
                cy="50"
                r="44"
                fill="none"
                stroke="rgba(255,255,255,0.16)"
                strokeWidth="8"
              />
              <circle
                cx="50"
                cy="50"
                r="44"
                fill="none"
                stroke="#F4B942"
                strokeWidth="8"
                strokeLinecap="round"
                strokeDasharray={ringCircumference}
                strokeDashoffset={ringOffset}
                className="transition-all duration-700"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-2xl font-black leading-none">
                {formatNumber(brainIndex, lang)}
              </span>
              <span className="text-[10px] font-bold text-white/80 mt-0.5">
                {lang === 'fa' ? 'از ۱۰۰' : 'of 100'}
              </span>
            </div>
          </div>

          <div className="flex-1 space-y-1.5">
            <div className="flex items-center gap-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className={`w-4.5 h-4.5 ${
                    i < rank.stars ? 'fill-[#F4B942] text-[#F4B942]' : 'text-white/25'
                  }`}
                />
              ))}
            </div>
            <h2 className="text-xl font-black leading-snug">{t(rank.title, lang)}</h2>
            <p className="text-xs text-white/85 font-semibold leading-5">
              {rank.nextScore
                ? lang === 'fa'
                  ? `تا رتبه بعدی: ${formatNumber(Math.max(0, rank.nextScore - progress.totalScore), lang)} امتیاز`
                  : `${Math.max(0, rank.nextScore - progress.totalScore)} pts to next rank`
                : lang === 'fa'
                  ? 'به بالاترین درجه هوش رسیدی!'
                  : 'Highest Grandmaster rank unlocked!'}
            </p>
          </div>
        </div>

        {/* Cheer from Amir */}
        <div className="rounded-2xl bg-white/10 p-3 flex items-center gap-3">
          <img
            src="./amir/coach-celebrate.jpg"
            alt="Amir Cheer"
            className="w-13 h-13 rounded-xl object-cover border-2 border-[#F4B942] shrink-0"
          />
          <p className="text-xs sm:text-sm font-semibold text-white/95 leading-6">
            {totalSolved === 0
              ? lang === 'fa'
                ? 'چند معما حل کن تا کارنامه هوش و مهارت‌هایت اینجا کامل شود بابا جان!'
                : 'Solve a few puzzles to light up your personal skill report card, Dad!'
              : strongest && strongest.solved > 0
                ? lang === 'fa'
                  ? `بابا جان! قوی‌ترین مهارتت تا الان «${t(SKILL_META[strongest.skill].label, lang)}» بوده! آفرین!`
                  : `Dad, your strongest superpower so far is "${t(SKILL_META[strongest.skill].label, lang)}"! Amazing!`
                : t(rank.message, lang)}
          </p>
        </div>
      </div>

      {/* Summary metrics */}
      <div className="grid grid-cols-3 gap-2.5">
        <div className="rounded-2xl bg-white border border-[#E7DEC9] p-3 text-center">
          <Trophy className="w-5 h-5 text-[#D98A1C] mx-auto mb-1" />
          <div className="text-lg font-black text-[#1E1B18]">
            {formatNumber(progress.totalScore, lang)}
          </div>
          <div className="text-[11px] font-bold text-[#6F665B]">
            {lang === 'fa' ? 'امتیاز کل' : 'Total Score'}
          </div>
        </div>

        <div className="rounded-2xl bg-white border border-[#E7DEC9] p-3 text-center">
          <Sparkles className="w-5 h-5 text-[#0F5C5C] mx-auto mb-1" />
          <div className="text-lg font-black text-[#1E1B18]">
            {formatNumber(firstTryPct, lang)}٪
          </div>
          <div className="text-[11px] font-bold text-[#6F665B]">
            {lang === 'fa' ? 'دقت اولین تلاش' : 'First-Try'}
          </div>
        </div>

        <div className="rounded-2xl bg-white border border-[#E7DEC9] p-3 text-center">
          <Flame className="w-5 h-5 text-[#C84B31] mx-auto mb-1" />
          <div className="text-lg font-black text-[#1E1B18]">
            {formatNumber(totalSolved, lang)}/{formatNumber(PUZZLES.length, lang)}
          </div>
          <div className="text-[11px] font-bold text-[#6F665B]">
            {lang === 'fa' ? 'حل‌شده' : 'Solved'}
          </div>
        </div>
      </div>

      {/* 5 Skill Ratings Breakdown */}
      <div className="rounded-3xl bg-white border border-[#E7DEC9] p-4 shadow-2xs space-y-3.5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Award className="w-5 h-5 text-[#0F5C5C]" />
            <h3 className="text-base font-black text-[#1E1B18]">
              {lang === 'fa' ? 'امتیاز ۵ مهارت هوشی' : '5 Core Skill Ratings'}
            </h3>
          </div>
          <span className="text-xs font-bold text-[#6F665B]">
            {lang === 'fa' ? 'برای تمرین ضربه بزن' : 'Tap to practice'}
          </span>
        </div>

        <div className="space-y-3">
          {skillStats.map((st) => {
            const meta = SKILL_META[st.skill];
            return (
              <button
                key={st.skill}
                onClick={() => onPracticeSkill(st.skill)}
                className="w-full text-start rounded-2xl bg-[#FAF6EE]/80 border border-[#EAE2D3] p-3 active:scale-[0.98] transition"
              >
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <span className="text-sm font-black text-[#1E1B18]">
                    {t(meta.label, lang)}
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-[#6F665B]">
                      {formatNumber(st.solved, lang)}/{formatNumber(st.total, lang)}
                    </span>
                    <span
                      className="px-2 py-0.5 rounded-full text-xs font-black"
                      style={{ backgroundColor: meta.bg, color: meta.color }}
                    >
                      {formatNumber(st.rating, lang)}٪
                    </span>
                  </div>
                </div>
                <div className="h-2.5 rounded-full bg-[#E8DFCE] overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{
                      width: `${Math.max(st.rating, st.solved > 0 ? 8 : 0)}%`,
                      backgroundColor: meta.color,
                    }}
                  />
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Gentle Reset Section */}
      <div className="rounded-3xl bg-white/70 border border-[#EAE2D3] p-3.5 text-center">
        {!confirmReset ? (
          <button
            onClick={() => setConfirmReset(true)}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#7A7166] hover:text-[#C84B31] transition"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>{lang === 'fa' ? 'شروع دوباره از صفر' : 'Reset all progress'}</span>
          </button>
        ) : (
          <div className="space-y-2">
            <p className="text-xs font-bold text-[#C84B31]">
              {lang === 'fa'
                ? 'مطمئنی همه امتیازها پاک شود و از اول شروع شود؟'
                : 'Reset all scores and start fresh?'}
            </p>
            <div className="flex items-center justify-center gap-2">
              <button
                onClick={() => {
                  onResetProgress();
                  setConfirmReset(false);
                }}
                className="px-4 py-1.5 rounded-xl bg-[#C84B31] text-white text-xs font-extrabold"
              >
                {lang === 'fa' ? 'بله، از اول' : 'Yes, Reset'}
              </button>
              <button
                onClick={() => setConfirmReset(false)}
                className="px-4 py-1.5 rounded-xl bg-[#EFE8DA] text-[#1E1B18] text-xs font-extrabold"
              >
                {lang === 'fa' ? 'انصراف' : 'Cancel'}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
