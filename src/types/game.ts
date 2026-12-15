export type Lang = 'fa' | 'en';

export interface BilingualText {
  fa: string;
  en: string;
}

export type SkillCategory =
  | 'picture_eq'
  | 'balance'
  | 'patterns'
  | 'eagle_eye'
  | 'everyday';

export type SvgItemKey =
  | 'apple'
  | 'pomegranate'
  | 'teacup'
  | 'teapot'
  | 'teapot-steam'
  | 'orange'
  | 'watermelon'
  | 'walnut'
  | 'lantern'
  | 'shoe-pair'
  | 'shoe-single'
  | 'bananas-4'
  | 'bananas-3'
  | 'bananas-2'
  | 'clock-3'
  | 'clock-2'
  | 'clock-6'
  | 'clock-9'
  | 'flower-6'
  | 'flower-5'
  | 'flower-4'
  | 'hat'
  | 'glasses'
  | 'man-plain'
  | 'man-hat'
  | 'man-hat-glasses'
  | 'coin'
  | 'naan'
  | 'kettle'
  | 'star-tile'
  | 'hex-3'
  | 'hex-2'
  | 'grapes-6'
  | 'grapes-4'
  | 'bag-coins'
  | 'weight-box';

export type EquationToken =
  | { kind: 'item'; item: SvgItemKey; count?: number; badge?: string }
  | { kind: 'op'; symbol: '+' | '−' | '×' | '÷' | '=' }
  | { kind: 'num'; value: number }
  | { kind: 'unknown' };

export interface EquationRow {
  tokens: EquationToken[];
  highlight?: boolean;
}

export interface BalanceScaleRow {
  left: Array<{ item?: SvgItemKey; num?: number; count?: number; unknown?: boolean }>;
  right: Array<{ item?: SvgItemKey; num?: number; count?: number; unknown?: boolean }>;
  highlight?: boolean;
}

export type SequenceItem =
  | { kind: 'number'; value: number | '?' }
  | { kind: 'domino'; top: number; bottom: number; unknown?: boolean }
  | { kind: 'clock'; hour: number; minute?: number; unknown?: boolean }
  | { kind: 'dots'; count: number; shape?: 'triangle' | 'square' | 'row'; unknown?: boolean };

export type CountingSceneKind =
  | 'triangle-split-3'
  | 'triangle-2row'
  | 'square-2x2'
  | 'square-3x3'
  | 'square-diagonals'
  | 'cubes-stairs-6'
  | 'cubes-stairs-10'
  | 'log-cuts-5'
  | 'fence-posts-6'
  | 'handshakes-4'
  | 'handshakes-5';

export type StoryIllustrationKind =
  | 'snail-well'
  | 'socks-drawer'
  | 'brothers-age'
  | 'water-pond'
  | 'tea-sharing'
  | 'coins-change'
  | 'candle-wind'
  | 'stairs-floors'
  | 'bus-stops'
  | 'apples-basket'
  | 'watch-chime'
  | 'family-sisters';

export type VisualScene =
  | { type: 'picture-equation'; rows: EquationRow[]; note?: BilingualText }
  | { type: 'balance-scale'; scales: BalanceScaleRow[]; note?: BilingualText }
  | { type: 'sequence'; items: SequenceItem[]; showJumps?: string[]; note?: BilingualText }
  | { type: 'counting-shape'; scene: CountingSceneKind; caption?: BilingualText }
  | { type: 'pyramid'; rows: Array<Array<number | '?'>>; note?: BilingualText }
  | { type: 'magic-grid'; grid: Array<Array<number | '?'>>; targetSum?: number; note?: BilingualText }
  | { type: 'story-card'; scene: StoryIllustrationKind; statBadges?: Array<{ label: BilingualText; value: BilingualText }> }
  | {
      type: 'eagle-compare';
      pairs: Array<{
        leftItem: SvgItemKey;
        leftLabel: BilingualText;
        rightItem: SvgItemKey;
        rightLabel: BilingualText;
      }>;
    };

export interface Puzzle {
  id: string;
  tier: 1 | 2 | 3 | 4 | 5 | 6;
  skill: SkillCategory;
  title: BilingualText;
  prompt: BilingualText;
  visual: VisualScene;
  options: number[];
  answer: number;
  unit?: BilingualText;
  hints: [BilingualText, BilingualText];
  explanation: BilingualText;
  lessonId?: string;
}

export interface LessonStep {
  heading: BilingualText;
  body: BilingualText;
  visual: VisualScene;
  tip?: BilingualText;
}

export interface MiniLesson {
  id: string;
  tier: 1 | 2 | 3 | 4 | 5 | 6;
  skill: SkillCategory;
  title: BilingualText;
  subtitle: BilingualText;
  duration: BilingualText;
  steps: LessonStep[];
  practice: {
    prompt: BilingualText;
    visual: VisualScene;
    options: number[];
    answer: number;
    successText: BilingualText;
    tryAgainText: BilingualText;
  };
}

export interface Chapter {
  tier: 1 | 2 | 3 | 4 | 5 | 6;
  id: string;
  title: BilingualText;
  subtitle: BilingualText;
  badge: BilingualText;
  lessonIds: string[];
  puzzleIds: string[];
}

export interface PuzzleResult {
  puzzleId: string;
  attempts: number;
  hintsUsed: number;
  scoreEarned: number;
  firstTry: boolean;
  solvedAt: number;
}

export interface UserProgress {
  completedPuzzles: Record<string, PuzzleResult>;
  completedLessons: string[];
  totalScore: number;
  currentStreak: number;
  bestStreak: number;
  dailyCompletedDates: string[];
  lang: Lang;
  largeText: boolean;
  soundEnabled: boolean;
}
