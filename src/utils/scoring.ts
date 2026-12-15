import { CHAPTERS, PUZZLES, PUZZLE_BY_ID } from '../data/puzzles';
import { LESSONS } from '../data/lessons';
import type { BilingualText, Puzzle, PuzzleResult, SkillCategory, UserProgress } from '../types/game';

export interface RankInfo {
  stars: number;
  title: BilingualText;
  message: BilingualText;
  minScore: number;
  nextScore: number | null;
}

export const RANKS: RankInfo[] = [
  {
    stars: 1,
    minScore: 0,
    nextScore: 500,
    title: { fa: 'کنجکاو باهوش', en: 'Curious Thinker' },
    message: {
      fa: 'شروع فوق‌العاده‌ای کردی بابا جان! هر روز چند معما ذهنت را تیزتر می‌کند.',
      en: 'What a warm start, Dad! A few puzzles a day keeps the mind razor sharp.',
    },
  },
  {
    stars: 2,
    minScore: 500,
    nextScore: 1400,
    title: { fa: 'حل‌کننده تیزبین', en: 'Sharp Solver' },
    message: {
      fa: 'عالی پیش می‌روی! چشم‌هایت در پیدا کردن الگوها و معادله‌ها خیلی تیز شده.',
      en: 'You are cruising! Your eyes are already spotting patterns and equations fast.',
    },
  },
  {
    stars: 3,
    minScore: 1400,
    nextScore: 2800,
    title: { fa: 'ذهن خلاق', en: 'Clever Mind' },
    message: {
      fa: 'آفرین بابا! ترازوها و ترفندهای معماهای تصویری را عالی یاد گرفتی!',
      en: 'Bravo, Dad! You have mastered scales and clever picture puzzle tricks!',
    },
  },
  {
    stars: 4,
    minScore: 2800,
    nextScore: 4600,
    title: { fa: 'استاد معما', en: 'Puzzle Master' },
    message: {
      fa: 'ماشاالله! معماهای سخت چشم‌تیزبین و هرم‌ها هم حریفت نمی‌شوند!',
      en: 'Impressive! Even the tricky eagle-eye and pyramid puzzles cannot stump you!',
    },
  },
  {
    stars: 5,
    minScore: 4600,
    nextScore: null,
    title: { fa: 'نابغه خانواده', en: 'Family Grandmaster' },
    message: {
      fa: 'به افتخار تو بابا جان! رسماً نابغه و قهرمان معماهای خانواده‌ای!',
      en: 'Hats off, Dad! You are officially the Family Puzzle Grandmaster!',
    },
  },
];

const TIER_BASE_POINTS: Record<number, number> = {
  1: 80,
  2: 100,
  3: 125,
  4: 155,
  5: 185,
  6: 220,
};

export function calculatePuzzleScore(
  tier: number,
  attempts: number,
  hintsUsed: number,
  currentStreak: number,
): { total: number; base: number; firstTryBonus: number; noHintBonus: number; streakBonus: number } {
  const base = TIER_BASE_POINTS[tier] ?? 100;
  const firstTryBonus = attempts === 1 ? 40 : 0;
  const noHintBonus = hintsUsed === 0 ? 25 : 0;
  const streakBonus = Math.min(currentStreak, 6) * 10;
  const attemptPenalty = Math.max(0, attempts - 1) * 15;
  const hintPenalty = hintsUsed * 15;

  const total = Math.max(40, base + firstTryBonus + noHintBonus + streakBonus - attemptPenalty - hintPenalty);
  return { total, base, firstTryBonus, noHintBonus, streakBonus };
}

export function getRankForScore(totalScore: number): RankInfo {
  let current = RANKS[0];
  for (const r of RANKS) {
    if (totalScore >= r.minScore) current = r;
  }
  return current;
}

export interface SkillStat {
  skill: SkillCategory;
  solved: number;
  total: number;
  accuracy: number; // 0..100
  rating: number; // 0..100 combined progress & precision
}

export function computeSkillStats(completedPuzzles: Record<string, PuzzleResult>): SkillStat[] {
  const skills: SkillCategory[] = ['picture_eq', 'balance', 'patterns', 'eagle_eye', 'everyday'];

  return skills.map((skill) => {
    const allInSkill = PUZZLES.filter((p) => p.skill === skill);
    const solvedResults = allInSkill
      .map((p) => completedPuzzles[p.id])
      .filter((r): r is PuzzleResult => Boolean(r));

    const solved = solvedResults.length;
    const total = allInSkill.length;
    if (solved === 0) {
      return { skill, solved: 0, total, accuracy: 0, rating: 0 };
    }

    const qualitySum = solvedResults.reduce((acc, r) => {
      const attemptFactor = r.attempts === 1 ? 1 : r.attempts === 2 ? 0.78 : 0.58;
      const hintFactor = r.hintsUsed === 0 ? 1 : r.hintsUsed === 1 ? 0.88 : 0.76;
      return acc + attemptFactor * hintFactor;
    }, 0);

    const accuracy = Math.round((qualitySum / solved) * 100);
    const coverage = solved / Math.max(total, 1);
    // Blend coverage (60%) and quality (40%) so Dad sees steady meaningful growth!
    const rating = Math.min(100, Math.round(coverage * 60 + (accuracy / 100) * 40));

    return { skill, solved, total, accuracy, rating };
  });
}

export function computeOverallBrainIndex(progress: UserProgress): number {
  const stats = computeSkillStats(progress.completedPuzzles);
  const solvedCount = Object.keys(progress.completedPuzzles).length;
  if (solvedCount === 0) return 0;
  const avgSkill = stats.reduce((s, x) => s + x.rating, 0) / stats.length;
  const lessonBonus = Math.min(10, progress.completedLessons.length * 1.25);
  return Math.min(100, Math.round(avgSkill * 0.92 + lessonBonus));
}

export function getRecommendedStep(
  progress: UserProgress,
): { kind: 'lesson'; id: string; tier: number } | { kind: 'puzzle'; id: string; tier: number } {
  for (const ch of CHAPTERS) {
    // Teach Dad first before starting puzzles in each chapter!
    for (const lessonId of ch.lessonIds) {
      if (!progress.completedLessons.includes(lessonId)) {
        return { kind: 'lesson', id: lessonId, tier: ch.tier };
      }
    }
    for (const puzzleId of ch.puzzleIds) {
      if (!progress.completedPuzzles[puzzleId]) {
        return { kind: 'puzzle', id: puzzleId, tier: ch.tier };
      }
    }
  }
  return { kind: 'puzzle', id: PUZZLES[0].id, tier: 1 };
}

export function getNextAfterPuzzle(
  currentPuzzleId: string,
  progress: UserProgress,
): { kind: 'lesson'; id: string } | { kind: 'puzzle'; id: string } | { kind: 'chapter-complete'; tier: number } {
  const current = PUZZLE_BY_ID[currentPuzzleId];
  if (!current) return { kind: 'chapter-complete', tier: 1 };
  const chapter = CHAPTERS.find((c) => c.tier === current.tier);
  if (!chapter) return { kind: 'chapter-complete', tier: current.tier };

  const idx = chapter.puzzleIds.indexOf(currentPuzzleId);
  if (idx >= 0 && idx < chapter.puzzleIds.length - 1) {
    const nextPuzzleId = chapter.puzzleIds[idx + 1];
    // If the next puzzle has a specific lesson that hasn't been completed yet, teach first!
    const nextPuzzle = PUZZLE_BY_ID[nextPuzzleId];
    if (nextPuzzle?.lessonId && !progress.completedLessons.includes(nextPuzzle.lessonId)) {
      return { kind: 'lesson', id: nextPuzzle.lessonId };
    }
    return { kind: 'puzzle', id: nextPuzzleId };
  }

  return { kind: 'chapter-complete', tier: chapter.tier };
}

export function buildAdaptiveWorkout(progress: UserProgress, count = 5): Puzzle[] {
  const solvedCount = Object.keys(progress.completedPuzzles).length;
  // Adaptive target difficulty tier grows with Dad's solved count
  const targetTier = Math.min(6, Math.max(1, Math.floor(solvedCount / 7) + 1));

  const unsolved = PUZZLES.filter((p) => !progress.completedPuzzles[p.id]);
  const pool = unsolved.length >= count ? unsolved : PUZZLES;

  // Sort by closeness to adaptive tier, preferring varied skills
  const sorted = [...pool].sort((a, b) => {
    const da = Math.abs(a.tier - targetTier);
    const db = Math.abs(b.tier - targetTier);
    if (da !== db) return da - db;
    return a.tier - b.tier;
  });

  const picked: Puzzle[] = [];
  const usedSkills = new Set<SkillCategory>();
  for (const p of sorted) {
    if (picked.length >= count) break;
    if (!usedSkills.has(p.skill)) {
      picked.push(p);
      usedSkills.add(p.skill);
    }
  }
  for (const p of sorted) {
    if (picked.length >= count) break;
    if (!picked.some((x) => x.id === p.id)) {
      picked.push(p);
    }
  }
  // Sort selected workout from gentler to harder inside the session!
  return picked.sort((a, b) => a.tier - b.tier);
}

export function getLessonById(id: string) {
  return LESSONS.find((l) => l.id === id);
}
