import React from 'react';
import { Award, CheckCircle2, Sparkles, Star } from 'lucide-react';
import type { Lang } from '../types/game';
import { formatNumber, t } from '../utils/format';
import { getRankForScore } from '../utils/scoring';

interface SessionSummaryModalProps {
  lang: Lang;
  title: string;
  subtitle: string;
  puzzlesSolved: number;
  firstTryCount: number;
  pointsEarned: number;
  totalScore: number;
  onViewReport: () => void;
  onContinue: () => void;
}

export const SessionSummaryModal: React.FC<SessionSummaryModalProps> = ({
  lang,
  title,
  subtitle,
  puzzlesSolved,
  firstTryCount,
  pointsEarned,
  totalScore,
  onViewReport,
  onContinue,
}) => {
  const rank = getRankForScore(totalScore);
  const accuracy = puzzlesSolved > 0 ? Math.round((firstTryCount / puzzlesSolved) * 100) : 100;
  const sessionStars = accuracy >= 80 ? 3 : accuracy >= 50 ? 2 : 1;

  return (
    <div className="fixed inset-0 z-50 bg-[#1E1B18]/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="w-full max-w-[400px] rounded-3xl bg-white border-2 border-[#D98A1C] p-5 shadow-xl space-y-4 text-center animate-pop">
        <div className="flex justify-center">
          <img
            src="./amir/coach-celebrate.jpg"
            alt="Amir Celebrates"
            className="w-24 h-24 rounded-3xl object-cover border-3 border-[#F4B942] shadow-md"
          />
        </div>

        <div className="flex items-center justify-center gap-1.5">
          {[0, 1, 2].map((i) => (
            <Star
              key={i}
              className={`w-8 h-8 ${
                i < sessionStars ? 'fill-[#F4B942] text-[#D98A1C]' : 'text-[#E5DAC6]'
              }`}
            />
          ))}
        </div>

        <div className="space-y-1">
          <h2 className="text-xl font-black text-[#1E1B18]">{title}</h2>
          <p className="text-sm font-semibold text-[#5F584F] leading-6">{subtitle}</p>
        </div>

        <div className="grid grid-cols-3 gap-2">
          <div className="rounded-2xl bg-[#FDF3E1] p-2.5">
            <Sparkles className="w-4 h-4 text-[#D98A1C] mx-auto mb-0.5" />
            <div className="text-base font-black text-[#8A5007]">
              +{formatNumber(pointsEarned, lang)}
            </div>
            <div className="text-[11px] font-bold text-[#9A5B09]">
              {lang === 'fa' ? 'امتیاز' : 'Points'}
            </div>
          </div>
          <div className="rounded-2xl bg-[#E8F6EE] p-2.5">
            <CheckCircle2 className="w-4 h-4 text-[#1E8449] mx-auto mb-0.5" />
            <div className="text-base font-black text-[#145A32]">
              {formatNumber(accuracy, lang)}٪
            </div>
            <div className="text-[11px] font-bold text-[#1E8449]">
              {lang === 'fa' ? 'دقت' : 'Accuracy'}
            </div>
          </div>
          <div className="rounded-2xl bg-[#E6F2F0] p-2.5">
            <Award className="w-4 h-4 text-[#0F5C5C] mx-auto mb-0.5" />
            <div className="text-xs font-black text-[#0F5C5C] leading-tight mt-1">
              {t(rank.title, lang)}
            </div>
          </div>
        </div>

        <div className="space-y-2 pt-1">
          <button
            onClick={onContinue}
            className="w-full py-3.5 rounded-2xl bg-[#0F5C5C] text-white font-black text-base active:scale-95 transition"
          >
            {lang === 'fa' ? 'ادامه بازی' : 'Keep Playing'}
          </button>
          <button
            onClick={onViewReport}
            className="w-full py-3 rounded-2xl bg-[#FAF6EE] border border-[#DDD3C0] text-[#0F5C5C] font-extrabold text-sm active:scale-95 transition"
          >
            {lang === 'fa' ? 'دیدن کارنامه کامل هوش' : 'View Full Skill Report'}
          </button>
        </div>
      </div>
    </div>
  );
};
