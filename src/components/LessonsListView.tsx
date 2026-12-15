import React from 'react';
import { BookOpen, CheckCircle2, Clock } from 'lucide-react';
import { LESSONS } from '../data/lessons';
import { SKILL_META } from '../data/puzzles';
import type { Lang, UserProgress } from '../types/game';
import { formatNumber, t } from '../utils/format';

interface LessonsListViewProps {
  progress: UserProgress;
  lang: Lang;
  onOpenLesson: (lessonId: string) => void;
}

export const LessonsListView: React.FC<LessonsListViewProps> = ({
  progress,
  lang,
  onOpenLesson,
}) => {
  return (
    <div className="space-y-4 pb-6 animate-pop">
      <div className="rounded-3xl bg-white border border-[#E7DEC9] p-4 flex items-center gap-3.5 shadow-2xs">
        <img
          src="./amir/coach-welcome.jpg"
          alt="Amir"
          className="w-16 h-16 rounded-2xl object-cover border-2 border-[#0F5C5C]/40 shrink-0"
        />
        <div>
          <h2 className="text-lg font-black text-[#1E1B18]">
            {lang === 'fa' ? 'کلاس ترفندهای امیر' : "Amir's Quick Tricks"}
          </h2>
          <p className="text-xs sm:text-sm font-semibold text-[#6F665B] leading-6 mt-0.5">
            {lang === 'fa'
              ? 'هر ترفند فقط ۱ دقیقه است و بدون فرمول ریاضی، راز حل معماها را بهت نشان می‌دهد!'
              : 'Each trick takes just 1 minute — visual shortcuts with zero school math!'}
          </p>
        </div>
      </div>

      <div className="space-y-2.5">
        {LESSONS.map((lesson, idx) => {
          const done = progress.completedLessons.includes(lesson.id);
          const meta = SKILL_META[lesson.skill];
          return (
            <button
              key={lesson.id}
              onClick={() => onOpenLesson(lesson.id)}
              className="w-full text-start rounded-3xl bg-white border border-[#E7DEC9] p-4 shadow-2xs active:scale-[0.98] transition flex items-center gap-3"
            >
              <div
                className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 font-black text-lg ${
                  done ? 'bg-[#E8F6EE] text-[#1E8449]' : 'bg-[#FDF3E1] text-[#B4690E]'
                }`}
              >
                {done ? <CheckCircle2 className="w-6 h-6" /> : formatNumber(idx + 1, lang)}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1.5 mb-0.5">
                  <span
                    className="px-2 py-0.5 rounded-full text-[10px] font-extrabold"
                    style={{ backgroundColor: meta.bg, color: meta.color }}
                  >
                    {t(meta.short, lang)}
                  </span>
                  <span className="inline-flex items-center gap-0.5 text-[11px] font-bold text-[#7A7166]">
                    <Clock className="w-3 h-3" />
                    {t(lesson.duration, lang)}
                  </span>
                </div>
                <div className="text-base font-black text-[#1E1B18] leading-snug">
                  {t(lesson.title, lang)}
                </div>
                <p className="text-xs font-semibold text-[#6F665B] mt-0.5 line-clamp-2">
                  {t(lesson.subtitle, lang)}
                </p>
              </div>
              <BookOpen className="w-5 h-5 text-[#0F5C5C] shrink-0" />
            </button>
          );
        })}
      </div>
    </div>
  );
};
