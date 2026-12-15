import React from 'react';
import { BookOpen, CheckCircle2, Star } from 'lucide-react';
import { CHAPTERS, PUZZLE_BY_ID, SKILL_META } from '../data/puzzles';
import { getLessonById } from '../utils/scoring';
import type { Lang, UserProgress } from '../types/game';
import { formatNumber, t } from '../utils/format';

interface JourneyViewProps {
  progress: UserProgress;
  lang: Lang;
  onOpenLesson: (lessonId: string) => void;
  onOpenPuzzle: (puzzleId: string) => void;
}

export const JourneyView: React.FC<JourneyViewProps> = ({
  progress,
  lang,
  onOpenLesson,
  onOpenPuzzle,
}) => {
  return (
    <div className="space-y-4 pb-6 animate-pop">
      <div className="px-1">
        <h2 className="text-xl font-black text-[#1E1B18]">
          {lang === 'fa' ? 'مسیر ۶ مرحله‌ای هوش بابا' : '6-Level Puzzle Journey'}
        </h2>
        <p className="text-xs sm:text-sm font-semibold text-[#6F665B] mt-0.5">
          {lang === 'fa'
            ? 'از آسان شروع کن و کم‌کم به معماهای استادی برس! هر مرحله آموزش کوتاه خودش را دارد.'
            : 'Start gentle and climb to Grandmaster! Each level begins with a quick trick lesson.'}
        </p>
      </div>

      {CHAPTERS.map((ch) => {
        const solvedInChapter = ch.puzzleIds.filter((id) => Boolean(progress.completedPuzzles[id])).length;
        const pct = Math.round((solvedInChapter / ch.puzzleIds.length) * 100);

        return (
          <div
            key={ch.id}
            className="rounded-3xl bg-white border border-[#E7DEC9] p-4 shadow-2xs space-y-3"
          >
            {/* Chapter header */}
            <div className="flex items-start justify-between gap-2">
              <div>
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-[#E6F2F0] text-[#0F5C5C] text-[11px] font-extrabold">
                    {t(ch.badge, lang)}
                  </span>
                  <span className="text-xs font-extrabold text-[#6F665B]">
                    {formatNumber(solvedInChapter, lang)} / {formatNumber(ch.puzzleIds.length, lang)}
                  </span>
                </div>
                <h3 className="text-base font-black text-[#1E1B18] mt-1">
                  {t(ch.title, lang)}
                </h3>
                <p className="text-xs font-semibold text-[#6F665B]">{t(ch.subtitle, lang)}</p>
              </div>
              {solvedInChapter === ch.puzzleIds.length && (
                <div className="w-9 h-9 rounded-full bg-[#FDF3E1] text-[#D98A1C] flex items-center justify-center shrink-0">
                  <Star className="w-5 h-5 fill-[#F4B942]" />
                </div>
              )}
            </div>

            {/* Progress bar */}
            <div className="h-2 rounded-full bg-[#EFE8DA] overflow-hidden">
              <div
                className="h-full rounded-full bg-[#0F5C5C] transition-all duration-300"
                style={{ width: `${pct}%` }}
              />
            </div>

            {/* Teach-first mini-lesson buttons */}
            <div className="space-y-1.5">
              {ch.lessonIds.map((lid) => {
                const lesson = getLessonById(lid);
                if (!lesson) return null;
                const learned = progress.completedLessons.includes(lid);
                return (
                  <button
                    key={lid}
                    onClick={() => onOpenLesson(lid)}
                    className={`w-full flex items-center justify-between gap-2 px-3 py-2.5 rounded-2xl border text-start transition active:scale-[0.98] ${
                      learned
                        ? 'bg-[#E8F6EE]/70 border-[#B7E1C8] text-[#145A32]'
                        : 'bg-[#FDF5E6] border-[#EBC687] text-[#8A5007]'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      {learned ? (
                        <CheckCircle2 className="w-4.5 h-4.5 text-[#1E8449] shrink-0" />
                      ) : (
                        <BookOpen className="w-4.5 h-4.5 text-[#D98A1C] shrink-0" />
                      )}
                      <div>
                        <div className="text-xs font-extrabold">
                          {learned
                            ? lang === 'fa'
                              ? 'آموزش یاد گرفته شد'
                              : 'Lesson completed'
                            : lang === 'fa'
                              ? 'اول این ترفند را ببین!'
                              : 'Learn this trick first!'}
                        </div>
                        <div className="text-sm font-black">{t(lesson.title, lang)}</div>
                      </div>
                    </div>
                    <span className="text-[11px] font-bold opacity-80 shrink-0">
                      {t(lesson.duration, lang)}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* 8 Puzzle grid tiles */}
            <div className="grid grid-cols-4 gap-2 pt-0.5">
              {ch.puzzleIds.map((pid, idx) => {
                const puzzle = PUZZLE_BY_ID[pid];
                const result = progress.completedPuzzles[pid];
                const skillColor = puzzle ? SKILL_META[puzzle.skill].color : '#0F5C5C';

                return (
                  <button
                    key={pid}
                    onClick={() => onOpenPuzzle(pid)}
                    className={`relative rounded-2xl py-2.5 px-1.5 border-2 flex flex-col items-center justify-center gap-1 transition active:scale-95 ${
                      result
                        ? 'bg-[#E8F6EE] border-[#7BC49B] text-[#145A32]'
                        : 'bg-[#FAF6EE]/80 border-[#E5DAC6] text-[#1E1B18] hover:border-[#0F5C5C]'
                    }`}
                  >
                    <span className="text-base font-black leading-none">
                      {formatNumber(idx + 1, lang)}
                    </span>
                    <span
                      className="w-2 h-2 rounded-full"
                      style={{ backgroundColor: result ? '#1E8449' : skillColor }}
                    />
                    {result?.firstTry && (
                      <Star className="w-3 h-3 fill-[#F4B942] text-[#D98A1C] absolute top-1 right-1" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
};
