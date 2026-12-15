import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, Lightbulb, Sparkles } from 'lucide-react';
import type { Lang, MiniLesson } from '../types/game';
import { formatNumber, t } from '../utils/format';
import { playCelebrationSound, playWrongSound } from '../utils/sound';
import { VisualRenderer } from './visuals/VisualRenderer';

interface LessonViewProps {
  lesson: MiniLesson;
  lang: Lang;
  soundEnabled: boolean;
  onComplete: (lessonId: string) => void;
  onBack: () => void;
}

export const LessonView: React.FC<LessonViewProps> = ({
  lesson,
  lang,
  soundEnabled,
  onComplete,
  onBack,
}) => {
  const [stepIdx, setStepIdx] = useState(0);
  const [selectedPractice, setSelectedPractice] = useState<number | null>(null);
  const [practiceSolved, setPracticeSolved] = useState(false);
  const [shakeOpt, setShakeOpt] = useState<number | null>(null);

  const totalSlides = lesson.steps.length + 1; // steps + practice
  const isPractice = stepIdx === lesson.steps.length;
  const currentStep = !isPractice ? lesson.steps[stepIdx] : null;
  const BackIcon = lang === 'fa' ? ArrowRight : ArrowLeft;
  const NextIcon = lang === 'fa' ? ArrowLeft : ArrowRight;

  const handlePracticePick = (opt: number) => {
    if (practiceSolved) return;
    setSelectedPractice(opt);
    if (opt === lesson.practice.answer) {
      setPracticeSolved(true);
      playCelebrationSound(soundEnabled);
    } else {
      playWrongSound(soundEnabled);
      setShakeOpt(opt);
      setTimeout(() => setShakeOpt(null), 400);
    }
  };

  return (
    <div className="space-y-4 pb-8 animate-pop">
      {/* Top bar */}
      <div className="flex items-center justify-between gap-2">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white border border-[#E5DAC6] text-sm font-bold text-[#1E1B18] active:scale-95 transition"
        >
          <BackIcon className="w-4 h-4" />
          <span>{lang === 'fa' ? 'بازگشت' : 'Back'}</span>
        </button>
        <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#FDF3E1] border border-[#EBC687] text-[#9A5B09] text-xs font-extrabold">
          <Lightbulb className="w-3.5 h-3.5" />
          <span>{lang === 'fa' ? 'آموزش کوتاه امیر' : "Amir's Quick Lesson"}</span>
        </div>
      </div>

      {/* Progress Dots */}
      <div className="flex items-center gap-1.5">
        {Array.from({ length: totalSlides }).map((_, idx) => (
          <div
            key={idx}
            className={`h-2 flex-1 rounded-full transition-all ${
              idx <= stepIdx ? 'bg-[#0F5C5C]' : 'bg-[#E5DAC6]'
            }`}
          />
        ))}
      </div>

      {/* Coach intro card */}
      <div className="rounded-3xl bg-white border border-[#E7DEC9] p-4 shadow-xs space-y-4">
        <div className="flex items-center gap-3">
          <img
            src={practiceSolved ? './amir/coach-celebrate.jpg' : './amir/coach-welcome.jpg'}
            alt="Amir"
            className="w-14 h-14 rounded-2xl object-cover border-2 border-[#D98A1C] shrink-0"
          />
          <div>
            <h2 className="text-lg font-black text-[#1E1B18] leading-snug">
              {t(lesson.title, lang)}
            </h2>
            <p className="text-xs font-semibold text-[#6F665B] mt-0.5">
              {t(lesson.subtitle, lang)}
            </p>
          </div>
        </div>

        {currentStep && (
          <div className="space-y-3.5 animate-pop" key={stepIdx}>
            <div className="rounded-2xl bg-[#FAF6EE] border border-[#EAE2D3] p-3.5 space-y-1.5">
              <h3 className="text-base font-extrabold text-[#0F5C5C]">
                {t(currentStep.heading, lang)}
              </h3>
              <p className="text-sm font-medium leading-7 text-[#2C2722]">
                {t(currentStep.body, lang)}
              </p>
            </div>

            <VisualRenderer visual={currentStep.visual} lang={lang} />

            {currentStep.tip && (
              <div className="flex items-start gap-2.5 rounded-2xl bg-[#E6F2F0] border border-[#B9DDD6] p-3">
                <Sparkles className="w-5 h-5 text-[#0F5C5C] shrink-0 mt-0.5" />
                <p className="text-xs sm:text-sm font-bold text-[#0C4A4A] leading-6">
                  {t(currentStep.tip, lang)}
                </p>
              </div>
            )}

            <button
              onClick={() => setStepIdx((s) => s + 1)}
              className="w-full py-3.5 px-5 rounded-2xl bg-[#0F5C5C] text-white font-extrabold text-base shadow-sm active:scale-[0.98] transition flex items-center justify-center gap-2"
            >
              <span>
                {stepIdx === lesson.steps.length - 1
                  ? lang === 'fa'
                    ? 'حالا امتحانش کن!'
                    : 'Now Try One!'
                  : lang === 'fa'
                    ? 'مرحله بعدی آموزش'
                    : 'Next Step'}
              </span>
              <NextIcon className="w-5 h-5" />
            </button>
          </div>
        )}

        {isPractice && (
          <div className="space-y-4 animate-pop">
            <div className="rounded-2xl bg-[#FDF5E6] border border-[#EBC687] p-3.5">
              <div className="text-xs font-extrabold text-[#B4690E] mb-1">
                {lang === 'fa' ? 'تمرین بدون امتیاز (فقط برای یادگیری)' : 'Warm-up Practice (No Pressure!)'}
              </div>
              <p className="text-base font-extrabold text-[#1E1B18] leading-7">
                {t(lesson.practice.prompt, lang)}
              </p>
            </div>

            <VisualRenderer visual={lesson.practice.visual} lang={lang} />

            <div className="grid grid-cols-2 gap-2.5">
              {lesson.practice.options.map((opt) => {
                const isSelected = selectedPractice === opt;
                const isCorrect = practiceSolved && opt === lesson.practice.answer;
                const isWrong = isSelected && !practiceSolved && opt !== lesson.practice.answer;

                return (
                  <button
                    key={opt}
                    onClick={() => handlePracticePick(opt)}
                    className={`min-h-[56px] rounded-2xl border-2 text-xl font-black transition active:scale-95 ${
                      shakeOpt === opt ? 'animate-shake' : ''
                    } ${
                      isCorrect
                        ? 'bg-[#1E8449] border-[#145A32] text-white shadow-sm'
                        : isWrong
                          ? 'bg-[#FCECE8] border-[#C84B31] text-[#9E2E17]'
                          : 'bg-white border-[#DDD3C0] text-[#1E1B18] hover:border-[#0F5C5C]'
                    }`}
                  >
                    {formatNumber(opt, lang)}
                  </button>
                );
              })}
            </div>

            {selectedPractice !== null && !practiceSolved && (
              <div className="flex items-center gap-3 rounded-2xl bg-[#E6F2F0] border border-[#B9DDD6] p-3 animate-pop">
                <img
                  src="./amir/coach-hint.jpg"
                  alt="Amir Hint"
                  className="w-12 h-12 rounded-xl object-cover shrink-0 border border-[#0F5C5C]/30"
                />
                <p className="text-sm font-bold text-[#0C4A4A] leading-6">
                  {t(lesson.practice.tryAgainText, lang)}
                </p>
              </div>
            )}

            {practiceSolved && (
              <div className="space-y-3 animate-pop">
                <div className="flex items-center gap-3 rounded-2xl bg-[#E8F6EE] border border-[#A9DFBF] p-3.5">
                  <CheckCircle2 className="w-7 h-7 text-[#1E8449] shrink-0" />
                  <p className="text-sm font-extrabold text-[#145A32] leading-6">
                    {t(lesson.practice.successText, lang)}
                  </p>
                </div>

                <button
                  onClick={() => onComplete(lesson.id)}
                  className="w-full py-4 px-5 rounded-2xl bg-[#D98A1C] text-white font-black text-base shadow-sm active:scale-[0.98] transition flex items-center justify-center gap-2"
                >
                  <span>{lang === 'fa' ? 'عالی! بزن بریم سراغ معماها' : 'Awesome! Start Solving Puzzles'}</span>
                  <NextIcon className="w-5 h-5" />
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
