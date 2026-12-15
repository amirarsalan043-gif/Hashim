import type { Chapter, Puzzle, SkillCategory, BilingualText } from '../types/game';
import { PUZZLES_TIERS_1_TO_3 } from './puzzlesA';
import { PUZZLES_TIERS_4_TO_6 } from './puzzlesB';

export const PUZZLES: Puzzle[] = [...PUZZLES_TIERS_1_TO_3, ...PUZZLES_TIERS_4_TO_6];

export const PUZZLE_BY_ID: Record<string, Puzzle> = Object.fromEntries(
  PUZZLES.map((p) => [p.id, p]),
);

export const SKILL_META: Record<
  SkillCategory,
  { label: BilingualText; short: BilingualText; color: string; bg: string }
> = {
  picture_eq: {
    label: { fa: 'معادله‌های تصویری', en: 'Picture Puzzles' },
    short: { fa: 'تصویری', en: 'Pictures' },
    color: '#0F5C5C',
    bg: '#E6F2F0',
  },
  balance: {
    label: { fa: 'ترازو و منطق', en: 'Balance Logic' },
    short: { fa: 'ترازو', en: 'Scales' },
    color: '#B4690E',
    bg: '#FDF3E1',
  },
  patterns: {
    label: { fa: 'الگویابی و جدول', en: 'Patterns & Grids' },
    short: { fa: 'الگو', en: 'Patterns' },
    color: '#2E6B9E',
    bg: '#EBF4FB',
  },
  eagle_eye: {
    label: { fa: 'چشم تیزبین و دقت', en: 'Eagle-Eye Detail' },
    short: { fa: 'تیزبینی', en: 'Eagle-Eye' },
    color: '#C84B31',
    bg: '#FCECE8',
  },
  everyday: {
    label: { fa: 'هوش روزمره', en: 'Everyday Wit' },
    short: { fa: 'روزمره', en: 'Everyday' },
    color: '#1E8449',
    bg: '#E8F6EE',
  },
};

export const CHAPTERS: Chapter[] = [
  {
    tier: 1,
    id: 'ch-1',
    title: { fa: 'مرحله ۱: گرم‌کردن ذهن', en: 'Level 1: Warm-Up' },
    subtitle: { fa: 'شروع شیرین با معماهای ساده و تصویری', en: 'Friendly picture puzzles to warm up' },
    badge: { fa: 'آسان', en: 'Easy' },
    lessonIds: ['lesson-equal-groups'],
    puzzleIds: ['t1-1', 't1-2', 't1-3', 't1-4', 't1-5', 't1-6', 't1-7', 't1-8'],
  },
  {
    tier: 2,
    id: 'ch-2',
    title: { fa: 'مرحله ۲: معادله‌های تصویری', en: 'Level 2: Picture Equations' },
    subtitle: { fa: 'جایگزینی هوشمند با میوه، چای و ترازو', en: 'Smart swapping with tea, fruit & scales' },
    badge: { fa: 'ملایم', en: 'Gentle' },
    lessonIds: ['lesson-swap-solve'],
    puzzleIds: ['t2-1', 't2-2', 't2-3', 't2-4', 't2-5', 't2-6', 't2-7', 't2-8'],
  },
  {
    tier: 3,
    id: 'ch-3',
    title: { fa: 'مرحله ۳: ترازو و الگوها', en: 'Level 3: Scales & Patterns' },
    subtitle: { fa: 'تعویض در ترازو و کشف ریتم عددها', en: 'Scale balancing & spotting hidden jumps' },
    badge: { fa: 'متوسط', en: 'Medium' },
    lessonIds: ['lesson-balance-cancel', 'lesson-spot-jumps'],
    puzzleIds: ['t3-1', 't3-2', 't3-3', 't3-4', 't3-5', 't3-6', 't3-7', 't3-8'],
  },
  {
    tier: 4,
    id: 'ch-4',
    title: { fa: 'مرحله ۴: چالش چشم تیزبین', en: 'Level 4: Eagle-Eye Challenge' },
    subtitle: { fa: 'معماهای معروف تصویری با ریزه‌کاری‌های پنهان!', en: 'Viral picture puzzles with hidden twists!' },
    badge: { fa: 'چالشی', en: 'Tricky' },
    lessonIds: ['lesson-multiply-first', 'lesson-eagle-eyes'],
    puzzleIds: ['t4-1', 't4-2', 't4-3', 't4-4', 't4-5', 't4-6', 't4-7', 't4-8'],
  },
  {
    tier: 5,
    id: 'ch-5',
    title: { fa: 'مرحله ۵: هرم و جدول جادویی', en: 'Level 5: Pyramids & Magic Grids' },
    subtitle: { fa: 'آجرهای هرم، جدول‌های جادویی و ترازوهای پیشرفته', en: 'Brick pyramids, magic squares & tough scales' },
    badge: { fa: 'حرفه‌ای', en: 'Smart' },
    lessonIds: ['lesson-pyramids-grids'],
    puzzleIds: ['t5-1', 't5-2', 't5-3', 't5-4', 't5-5', 't5-6', 't5-7', 't5-8'],
  },
  {
    tier: 6,
    id: 'ch-6',
    title: { fa: 'مرحله ۶: استاد بزرگ معما', en: 'Level 6: Grandmaster Teasers' },
    subtitle: { fa: 'معماهای کلاسیک و هوش روزمره برای نوابغ!', en: 'Legendary common-sense brain teasers!' },
    badge: { fa: 'استاد', en: 'Master' },
    lessonIds: ['lesson-think-simple'],
    puzzleIds: ['t6-1', 't6-2', 't6-3', 't6-4', 't6-5', 't6-6', 't6-7', 't6-8'],
  },
];
