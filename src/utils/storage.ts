import type { UserProgress } from '../types/game';

const STORAGE_KEY = 'hosh_baba_progress_v1';

export const DEFAULT_PROGRESS: UserProgress = {
  completedPuzzles: {},
  completedLessons: [],
  totalScore: 0,
  currentStreak: 0,
  bestStreak: 0,
  dailyCompletedDates: [],
  lang: 'fa',
  largeText: false,
  soundEnabled: true,
};

export function loadProgress(): UserProgress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULT_PROGRESS };
    const parsed = JSON.parse(raw) as Partial<UserProgress>;
    return {
      ...DEFAULT_PROGRESS,
      ...parsed,
      completedPuzzles: parsed.completedPuzzles ?? {},
      completedLessons: parsed.completedLessons ?? [],
      dailyCompletedDates: parsed.dailyCompletedDates ?? [],
    };
  } catch {
    return { ...DEFAULT_PROGRESS };
  }
}

export function saveProgress(progress: UserProgress): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Ignore storage quota errors in private browsing
  }
}
