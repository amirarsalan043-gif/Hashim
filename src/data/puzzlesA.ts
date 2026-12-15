import type { Puzzle } from '../types/game';

export const PUZZLES_TIERS_1_TO_3: Puzzle[] = [
  // ==================== TIER 1: WARM-UP ====================
  {
    id: 't1-1',
    tier: 1,
    skill: 'picture_eq',
    lessonId: 'lesson-equal-groups',
    title: { fa: 'چای صبحانه', en: 'Morning Tea' },
    prompt: { fa: 'ارزش هر استکان چای چقدر است؟', en: 'How much is one teacup worth?' },
    visual: {
      type: 'picture-equation',
      rows: [
        {
          tokens: [
            { kind: 'item', item: 'teacup' },
            { kind: 'op', symbol: '+' },
            { kind: 'item', item: 'teacup' },
            { kind: 'op', symbol: '+' },
            { kind: 'item', item: 'teacup' },
            { kind: 'op', symbol: '=' },
            { kind: 'num', value: 18 },
          ],
        },
        {
          highlight: true,
          tokens: [
            { kind: 'item', item: 'teacup' },
            { kind: 'op', symbol: '=' },
            { kind: 'unknown' },
          ],
        },
      ],
    },
    options: [5, 6, 7, 9],
    answer: 6,
    hints: [
      { fa: 'سه استکان یکسان با هم شده‌اند ۱۸.', en: 'Three identical teacups add up to 18.' },
      { fa: '۱۸ را به ۳ سهم مساوی تقسیم کن: ۶ + ۶ + ۶ = ۱۸.', en: 'Split 18 into 3 equal shares: 6 + 6 + 6 = 18.' },
    ],
    explanation: {
      fa: 'چون هر سه استکان یکسان‌اند، ۱۸ را بر ۳ تقسیم می‌کنیم: هر استکان مساوی ۶ است.',
      en: 'Since all three teacups are equal, divide 18 by 3: each teacup equals 6.',
    },
  },
  {
    id: 't1-2',
    tier: 1,
    skill: 'picture_eq',
    lessonId: 'lesson-equal-groups',
    title: { fa: 'سبد میوه', en: 'Fruit Basket' },
    prompt: { fa: 'ارزش پرتقال چند است؟', en: 'How much is the orange worth?' },
    visual: {
      type: 'picture-equation',
      rows: [
        {
          tokens: [
            { kind: 'item', item: 'apple' },
            { kind: 'op', symbol: '+' },
            { kind: 'item', item: 'apple' },
            { kind: 'op', symbol: '=' },
            { kind: 'num', value: 14 },
          ],
        },
        {
          highlight: true,
          tokens: [
            { kind: 'item', item: 'apple' },
            { kind: 'op', symbol: '+' },
            { kind: 'item', item: 'orange' },
            { kind: 'op', symbol: '=' },
            { kind: 'num', value: 11 },
          ],
        },
      ],
    },
    options: [3, 4, 5, 7],
    answer: 4,
    hints: [
      { fa: 'اول از ردیف اول ارزش یک سیب را پیدا کن.', en: 'Find the value of one apple from Row 1 first.' },
      { fa: 'هر سیب برابر ۷ است. حالا ببین ۷ با چه عددی می‌شود ۱۱.', en: 'Each apple is 7. Now ask: 7 plus what equals 11?' },
    ],
    explanation: {
      fa: 'دو سیب = ۱۴، پس هر سیب = ۷. در ردیف دوم: ۷ + ۴ = ۱۱، پس پرتقال برابر ۴ است.',
      en: 'Two apples = 14, so 1 apple = 7. In Row 2: 7 + 4 = 11, so the orange is 4.',
    },
  },
  {
    id: 't1-3',
    tier: 1,
    skill: 'patterns',
    title: { fa: 'قدم‌های منظم', en: 'Steady Steps' },
    prompt: { fa: 'عدد بعدی این الگو چیست؟', en: 'What is the next number in this pattern?' },
    visual: {
      type: 'sequence',
      items: [
        { kind: 'number', value: 5 },
        { kind: 'number', value: 10 },
        { kind: 'number', value: 15 },
        { kind: 'number', value: 20 },
        { kind: 'number', value: '?' },
      ],
    },
    options: [22, 24, 25, 30],
    answer: 25,
    hints: [
      { fa: 'ببین هر بار چقدر به عدد قبلی اضافه شده است.', en: 'Check how much is added at each step.' },
      { fa: 'هر بار ۵ تا اضافه می‌شود: ۲۰ + ۵ چند می‌شود؟', en: 'It goes up by 5 each time: what is 20 + 5?' },
    ],
    explanation: {
      fa: 'اعداد ۵ تا ۵ تا بالا می‌روند: ۵، ۱۰، ۱۵، ۲۰ و بعد ۲۵!',
      en: 'The numbers climb by 5 each time: 5, 10, 15, 20, and next is 25!',
    },
  },
  {
    id: 't1-4',
    tier: 1,
    skill: 'balance',
    title: { fa: 'ترازوی بازار', en: 'Market Scale' },
    prompt: { fa: 'وزن هندوانه چقدر است؟', en: 'How much does the watermelon weigh?' },
    visual: {
      type: 'balance-scale',
      scales: [
        {
          left: [{ item: 'apple' }],
          right: [{ num: 4 }],
        },
        {
          highlight: true,
          left: [{ item: 'watermelon' }],
          right: [{ item: 'apple', count: 3 }],
        },
      ],
    },
    options: [8, 10, 12, 16],
    answer: 12,
    hints: [
      { fa: 'هر سیب وزنش ۴ است و در کفه راست ۳ سیب داریم.', en: 'Each apple weighs 4, and there are 3 apples on the right pan.' },
      { fa: '۴ + ۴ + ۴ چند می‌شود؟', en: 'What is 4 + 4 + 4?' },
    ],
    explanation: {
      fa: 'یک سیب = ۴، پس سه سیب = ۴ + ۴ + ۴ = ۱۲. هندوانه هم‌وزن ۳ سیب یعنی ۱۲ است.',
      en: 'One apple = 4, so three apples = 4 + 4 + 4 = 12. The watermelon weighs 12.',
    },
  },
  {
    id: 't1-5',
    tier: 1,
    skill: 'picture_eq',
    lessonId: 'lesson-equal-groups',
    title: { fa: 'نان تازه و چای', en: 'Fresh Naan & Tea' },
    prompt: { fa: 'ارزش استکان چای چند است؟', en: 'What is the teacup worth?' },
    visual: {
      type: 'picture-equation',
      rows: [
        {
          tokens: [
            { kind: 'item', item: 'naan' },
            { kind: 'op', symbol: '+' },
            { kind: 'item', item: 'naan' },
            { kind: 'op', symbol: '+' },
            { kind: 'item', item: 'naan' },
            { kind: 'op', symbol: '=' },
            { kind: 'num', value: 15 },
          ],
        },
        {
          highlight: true,
          tokens: [
            { kind: 'item', item: 'naan' },
            { kind: 'op', symbol: '+' },
            { kind: 'item', item: 'teacup' },
            { kind: 'op', symbol: '=' },
            { kind: 'num', value: 9 },
          ],
        },
      ],
    },
    options: [3, 4, 5, 6],
    answer: 4,
    hints: [
      { fa: 'سه نان = ۱۵، پس هر نان برابر ۵ است.', en: 'Three loaves of naan = 15, so each naan is 5.' },
      { fa: '۵ به اضافه چه عددی می‌شود ۹؟', en: '5 plus what makes 9?' },
    ],
    explanation: {
      fa: 'هر نان = ۵ (چون ۵+۵+۵=۱۵). در خط دوم ۵ + ۴ = ۹، پس چای برابر ۴ است.',
      en: 'Each naan = 5 (5+5+5=15). In Row 2, 5 + 4 = 9, so the teacup is 4.',
    },
  },
  {
    id: 't1-6',
    tier: 1,
    skill: 'eagle_eye',
    title: { fa: 'پنجره مربع‌ها', en: 'Window of Squares' },
    prompt: { fa: 'در کل چند مربع در این شکل می‌بینی؟', en: 'How many squares in total do you see here?' },
    visual: {
      type: 'counting-shape',
      scene: 'square-2x2',
      caption: { fa: 'فقط کوچک‌ها را نشمار! مربع بزرگ بیرونی را هم حساب کن.', en: "Don't only count the small ones — look at the big outline too!" },
    },
    options: [4, 5, 6, 8],
    answer: 5,
    unit: { fa: 'مربع', en: 'squares' },
    hints: [
      { fa: '۴ مربع کوچک داخل پنجره هست...', en: 'There are 4 small squares inside the window...' },
      { fa: 'خود قاب بزرگ بیرونی هم یک مربع است!', en: 'The whole outer frame is 1 more big square!' },
    ],
    explanation: {
      fa: '۴ مربع کوچک + ۱ مربع بزرگِ کل شکل = ۵ مربع!',
      en: '4 small squares + 1 big outer square = 5 squares total!',
    },
  },
  {
    id: 't1-7',
    tier: 1,
    skill: 'patterns',
    title: { fa: 'ساعت‌های مرتب', en: 'Ticking Clocks' },
    prompt: { fa: 'ساعت چهارم باید روی چه ساعتی باشد؟', en: 'What hour should the fourth clock show?' },
    visual: {
      type: 'sequence',
      items: [
        { kind: 'clock', hour: 2 },
        { kind: 'clock', hour: 4 },
        { kind: 'clock', hour: 6 },
        { kind: 'clock', hour: 8, unknown: true },
      ],
    },
    options: [7, 8, 9, 10],
    answer: 8,
    hints: [
      { fa: 'از ساعت ۲ رفته روی ۴، بعد روی ۶...', en: 'From 2:00 it jumped to 4:00, then 6:00...' },
      { fa: 'هر بار ۲ ساعت جلو رفته است: ۶ + ۲ = ۸!', en: 'It moves forward 2 hours each time: 6 + 2 = 8!' },
    ],
    explanation: {
      fa: 'هر ساعت ۲ ساعت از قبلی جلوتر است: ۲، ۴، ۶ و بعدی ساعت ۸ است!',
      en: 'Each clock moves forward 2 hours: 2:00, 4:00, 6:00, and next is 8:00!',
    },
  },
  {
    id: 't1-8',
    tier: 1,
    skill: 'everyday',
    title: { fa: 'شمع‌های روی میز', en: 'Candles in the Wind' },
    prompt: {
      fa: '۷ شمع روشن روی میز بود. باد زد و ۲ شمع خاموش شد. بقیه تا صبح سوختند و تمام شدند. صبح چند شمع باقی مانده؟',
      en: '7 candles were burning. The wind blew 2 out. The rest burned all night until gone. How many candles remain in the morning?',
    },
    visual: {
      type: 'story-card',
      scene: 'candle-wind',
      statBadges: [
        { label: { fa: 'کل شمع‌ها', en: 'Total' }, value: { fa: '۷ شمع', en: '7' } },
        { label: { fa: 'خاموش شده', en: 'Blown out' }, value: { fa: '۲ شمع', en: '2' } },
      ],
    },
    options: [2, 5, 7, 0],
    answer: 2,
    unit: { fa: 'شمع', en: 'candles' },
    hints: [
      { fa: 'شمع‌هایی که روشن ماندند تا صبح کامل آب شدند و تمام شدند!', en: 'The candles that stayed lit melted completely away overnight!' },
      { fa: 'پس فقط همان‌هایی که خاموش شدند دست‌نخورده باقی ماندند.', en: 'So only the ones blown out are still sitting there!' },
    ],
    explanation: {
      fa: '۵ شمعِ روشن تا صبح کاملاً سوختند و تمام شدند، ولی آن ۲ شمعی که خاموش شده بودند سالم باقی ماندند!',
      en: 'The 5 lit candles burned completely away, leaving only the 2 candles that were blown out!',
    },
  },

  // ==================== TIER 2: PICTURE PUZZLES ====================
  {
    id: 't2-1',
    tier: 2,
    skill: 'picture_eq',
    lessonId: 'lesson-swap-solve',
    title: { fa: 'قوری و سیب', en: 'Teapot & Apple' },
    prompt: { fa: 'جواب خط آخر چیست؟', en: 'What is the answer to the last row?' },
    visual: {
      type: 'picture-equation',
      rows: [
        {
          tokens: [
            { kind: 'item', item: 'apple' },
            { kind: 'op', symbol: '+' },
            { kind: 'item', item: 'apple' },
            { kind: 'op', symbol: '+' },
            { kind: 'item', item: 'apple' },
            { kind: 'op', symbol: '=' },
            { kind: 'num', value: 21 },
          ],
        },
        {
          tokens: [
            { kind: 'item', item: 'apple' },
            { kind: 'op', symbol: '+' },
            { kind: 'item', item: 'teapot' },
            { kind: 'op', symbol: '=' },
            { kind: 'num', value: 15 },
          ],
        },
        {
          highlight: true,
          tokens: [
            { kind: 'item', item: 'teapot' },
            { kind: 'op', symbol: '−' },
            { kind: 'item', item: 'apple' },
            { kind: 'op', symbol: '=' },
            { kind: 'unknown' },
          ],
        },
      ],
    },
    options: [1, 2, 3, 8],
    answer: 1,
    hints: [
      { fa: 'سه سیب = ۲۱، پس هر سیب برابر ۷ است.', en: '3 apples = 21, so 1 apple = 7.' },
      { fa: '۷ + قوری = ۱۵، پس قوری = ۸. حالا ۸ − ۷ چند می‌شود؟', en: '7 + teapot = 15, so teapot = 8. Now what is 8 − 7?' },
    ],
    explanation: {
      fa: 'سیب = ۷، قوری = ۸ (چون ۷+۸=۱۵). در خط آخر مراقب علامت منفی باش: ۸ − ۷ = ۱!',
      en: 'Apple = 7, teapot = 8 (since 7+8=15). Watch the minus sign on the last row: 8 − 7 = 1!',
    },
  },
  {
    id: 't2-2',
    tier: 2,
    skill: 'picture_eq',
    lessonId: 'lesson-swap-solve',
    title: { fa: 'فانوس و چای شبانه', en: 'Lantern & Evening Tea' },
    prompt: { fa: 'جمع فانوس و استکان چای چند می‌شود؟', en: 'What is lantern + teacup?' },
    visual: {
      type: 'picture-equation',
      rows: [
        {
          tokens: [
            { kind: 'item', item: 'lantern' },
            { kind: 'op', symbol: '+' },
            { kind: 'item', item: 'lantern' },
            { kind: 'op', symbol: '=' },
            { kind: 'num', value: 16 },
          ],
        },
        {
          tokens: [
            { kind: 'item', item: 'lantern' },
            { kind: 'op', symbol: '+' },
            { kind: 'item', item: 'teacup' },
            { kind: 'op', symbol: '+' },
            { kind: 'item', item: 'teacup' },
            { kind: 'op', symbol: '=' },
            { kind: 'num', value: 14 },
          ],
        },
        {
          highlight: true,
          tokens: [
            { kind: 'item', item: 'lantern' },
            { kind: 'op', symbol: '+' },
            { kind: 'item', item: 'teacup' },
            { kind: 'op', symbol: '=' },
            { kind: 'unknown' },
          ],
        },
      ],
    },
    options: [10, 11, 12, 13],
    answer: 11,
    hints: [
      { fa: 'دو فانوس = ۱۶، پس یک فانوس = ۸.', en: 'Two lanterns = 16, so one lantern = 8.' },
      { fa: '۸ + دو استکان = ۱۴ → دو استکان = ۶ → هر استکان = ۳.', en: '8 + two teacups = 14 → two teacups = 6 → each teacup = 3.' },
    ],
    explanation: {
      fa: 'فانوس = ۸ و هر استکان چای = ۳. پس فانوس + استکان = ۸ + ۳ = ۱۱!',
      en: 'Lantern = 8 and each teacup = 3. So lantern + teacup = 8 + 3 = 11!',
    },
  },
  {
    id: 't2-3',
    tier: 2,
    skill: 'balance',
    title: { fa: 'دو قوری سنگین', en: 'Two Heavy Teapots' },
    prompt: { fa: 'وزن دو قوری روی هم چقدر است؟', en: 'How much do two teapots weigh together?' },
    visual: {
      type: 'balance-scale',
      scales: [
        {
          left: [{ item: 'teacup' }],
          right: [{ num: 6 }],
        },
        {
          left: [{ item: 'teapot' }],
          right: [{ item: 'teacup', count: 2 }],
        },
        {
          highlight: true,
          left: [{ item: 'teapot', count: 2 }],
          right: [{ unknown: true }],
        },
      ],
    },
    options: [12, 18, 24, 30],
    answer: 24,
    hints: [
      { fa: 'یک قوری هم‌وزن ۲ استکان است: ۶ + ۶ = ۱۲.', en: 'One teapot balances 2 teacups: 6 + 6 = 12.' },
      { fa: 'پس دو قوری می‌شود ۱۲ + ۱۲!', en: 'So two teapots equal 12 + 12!' },
    ],
    explanation: {
      fa: 'هر استکان = ۶، پس یک قوری = ۱۲. بنابراین دو قوری برابر ۲۴ است!',
      en: 'Each teacup = 6, so 1 teapot = 12. Therefore 2 teapots = 24!',
    },
  },
  {
    id: 't2-4',
    tier: 2,
    skill: 'patterns',
    title: { fa: 'دومینوهای مرتب', en: 'Domino Rhythm' },
    prompt: { fa: 'جمع نقطه‌های دومینوی چهارم چقدر باید باشد؟', en: 'How many total dots belong on the 4th domino?' },
    visual: {
      type: 'sequence',
      items: [
        { kind: 'domino', top: 1, bottom: 2 },
        { kind: 'domino', top: 2, bottom: 3 },
        { kind: 'domino', top: 3, bottom: 4 },
        { kind: 'domino', top: 4, bottom: 5, unknown: true },
      ],
    },
    options: [7, 8, 9, 10],
    answer: 9,
    unit: { fa: 'نقطه', en: 'dots' },
    hints: [
      { fa: 'بالاها را ببین: ۱، ۲، ۳... و پایین‌ها: ۲، ۳، ۴...', en: 'Look at the tops: 1, 2, 3... and bottoms: 2, 3, 4...' },
      { fa: 'دومینوی چهارم بالا ۴ و پایین ۵ دارد. جمعشان چند است؟', en: 'The 4th domino has 4 on top and 5 on bottom. Add them up!' },
    ],
    explanation: {
      fa: 'قسمت بالا یکی‌یکی زیاد می‌شود (۴) و پایین هم همین‌طور (۵). مجموع نقطه‌ها: ۴ + ۵ = ۹!',
      en: 'Top goes 1, 2, 3, 4 and bottom goes 2, 3, 4, 5. Total dots: 4 + 5 = 9!',
    },
  },
  {
    id: 't2-5',
    tier: 2,
    skill: 'eagle_eye',
    title: { fa: 'مثلث تو در تو', en: 'Nested Triangles' },
    prompt: { fa: 'چند مثلث در این شکل پنهان است؟', en: 'How many triangles in total are in this shape?' },
    visual: {
      type: 'counting-shape',
      scene: 'triangle-2row',
    },
    options: [3, 4, 5, 6],
    answer: 5,
    unit: { fa: 'مثلث', en: 'triangles' },
    hints: [
      { fa: 'اول مثلث‌های کوچک داخل را بشمار (۴ تا هستند، یکی وارونه وسط!).', en: 'Count the small triangles inside first (there are 4, including the upside-down middle one!).' },
      { fa: 'مثلث بزرگ بیرونی را هم فراموش نکن!', en: "Don't forget the 1 big triangle framing the whole shape!" },
    ],
    explanation: {
      fa: '۴ مثلث کوچک (بالا، چپ، وسط وارونه، راست) + ۱ مثلث بزرگ بیرونی = ۵ مثلث!',
      en: '4 small triangles (top, left, middle upside-down, right) + 1 large outer triangle = 5!',
    },
  },
  {
    id: 't2-6',
    tier: 2,
    skill: 'picture_eq',
    lessonId: 'lesson-swap-solve',
    title: { fa: 'میوه‌فروشی محله', en: 'Corner Fruit Stand' },
    prompt: { fa: 'هندوانه منهای گردو چند می‌شود؟', en: 'What is watermelon minus walnut?' },
    visual: {
      type: 'picture-equation',
      rows: [
        {
          tokens: [
            { kind: 'item', item: 'watermelon' },
            { kind: 'op', symbol: '+' },
            { kind: 'item', item: 'watermelon' },
            { kind: 'op', symbol: '=' },
            { kind: 'num', value: 20 },
          ],
        },
        {
          tokens: [
            { kind: 'item', item: 'watermelon' },
            { kind: 'op', symbol: '+' },
            { kind: 'item', item: 'orange' },
            { kind: 'op', symbol: '+' },
            { kind: 'item', item: 'orange' },
            { kind: 'op', symbol: '=' },
            { kind: 'num', value: 18 },
          ],
        },
        {
          tokens: [
            { kind: 'item', item: 'orange' },
            { kind: 'op', symbol: '+' },
            { kind: 'item', item: 'walnut' },
            { kind: 'op', symbol: '=' },
            { kind: 'num', value: 9 },
          ],
        },
        {
          highlight: true,
          tokens: [
            { kind: 'item', item: 'watermelon' },
            { kind: 'op', symbol: '−' },
            { kind: 'item', item: 'walnut' },
            { kind: 'op', symbol: '=' },
            { kind: 'unknown' },
          ],
        },
      ],
    },
    options: [4, 5, 6, 15],
    answer: 5,
    hints: [
      { fa: 'هندوانه = ۱۰. در خط دوم ۱۰ + دو پرتقال = ۱۸ → هر پرتقال = ۴.', en: 'Watermelon = 10. Row 2: 10 + 2 oranges = 18 → each orange = 4.' },
      { fa: '۴ + گردو = ۹ → گردو = ۵. حالا ۱۰ − ۵ را حساب کن!', en: '4 + walnut = 9 → walnut = 5. Now calculate 10 − 5!' },
    ],
    explanation: {
      fa: 'هندوانه = ۱۰، پرتقال = ۴، گردو = ۵. پس ۱۰ − ۵ = ۵!',
      en: 'Watermelon = 10, orange = 4, walnut = 5. So 10 − 5 = 5!',
    },
  },
  {
    id: 't2-7',
    tier: 2,
    skill: 'patterns',
    title: { fa: 'هرم آجری', en: 'Brick Pyramid' },
    prompt: { fa: 'هر آجر جمع دو آجر زیرش است. آجر بالایی چیست؟', en: 'Each brick equals the sum of the two below it. What goes on top?' },
    visual: {
      type: 'pyramid',
      rows: [['?'], [6, 7], [2, 4, 3]],
    },
    options: [11, 12, 13, 15],
    answer: 13,
    hints: [
      { fa: 'ببین ردیف وسط چطور ساخته شده: ۲+۴=۶ و ۴+۳=۷.', en: 'See how the middle row works: 2+4=6 and 4+3=7.' },
      { fa: 'حالا دو آجر وسط را با هم جمع کن: ۶ + ۷.', en: 'Now add the two middle bricks: 6 + 7.' },
    ],
    explanation: {
      fa: 'هر آجر برابر جمع دو آجر زیر خودش است، پس آجر بالایی می‌شود ۶ + ۷ = ۱۳!',
      en: 'Each brick is the sum of the two directly below it, so the top brick is 6 + 7 = 13!',
    },
  },
  {
    id: 't2-8',
    tier: 2,
    skill: 'everyday',
    title: { fa: 'معمای سبد سیب', en: 'The Apple Basket' },
    prompt: {
      fa: '۵ سیب داخل سبد هست. تو ۳ تا از آن‌ها را برای خودت برمی‌داری. الان تو چند سیب داری؟',
      en: 'There are 5 apples in a basket. You take 3 apples for yourself. How many apples do YOU have?',
    },
    visual: {
      type: 'story-card',
      scene: 'apples-basket',
      statBadges: [
        { label: { fa: 'در سبد', en: 'In basket' }, value: { fa: '۵ سیب', en: '5 apples' } },
        { label: { fa: 'برداشتی', en: 'You took' }, value: { fa: '۳ سیب', en: '3 apples' } },
      ],
    },
    options: [2, 3, 5, 8],
    answer: 3,
    unit: { fa: 'سیب', en: 'apples' },
    hints: [
      { fa: 'سوال را دوباره با دقت بخوان! نپرسیده در سبد چند تا ماند...', en: 'Re-read carefully! It did not ask how many are left in the basket...' },
      { fa: 'پرسیده «تو» چند سیب داری — همان‌هایی که برداشتی!', en: 'It asked how many YOU have — the exact ones you took!' },
    ],
    explanation: {
      fa: 'در سبد ۲ سیب می‌ماند، ولی سوال پرسید تو چند سیب داری: همان ۳ سیبی که برداشتی!',
      en: '2 stay in the basket, but YOU have the 3 apples you took!',
    },
  },

  // ==================== TIER 3: SCALES & PATTERNS ====================
  {
    id: 't3-1',
    tier: 3,
    skill: 'balance',
    lessonId: 'lesson-balance-cancel',
    title: { fa: 'حذفِ هوشمند', en: 'Smart Cancellation' },
    prompt: { fa: 'دو گردو هم‌وزن چه عددی هستند؟', en: 'How much do two walnuts weigh together?' },
    visual: {
      type: 'balance-scale',
      scales: [
        {
          left: [{ item: 'apple' }, { item: 'walnut' }],
          right: [{ item: 'apple' }, { num: 8 }],
        },
        {
          highlight: true,
          left: [{ item: 'walnut', count: 2 }],
          right: [{ unknown: true }],
        },
      ],
    },
    options: [8, 12, 16, 18],
    answer: 16,
    hints: [
      { fa: 'از هر دو کفه ترازوی اول، سیب را خط بزن!', en: 'Cancel the apple off both pans of Scale 1!' },
      { fa: 'یک گردو = ۸، پس دو گردو = ۸ + ۸!', en: 'One walnut = 8, so two walnuts = 8 + 8!' },
    ],
    explanation: {
      fa: 'سیب از دو طرف حذف می‌شود و می‌ماند گردو = ۸. بنابراین دو گردو برابر ۱۶ است!',
      en: 'Cancel the apple on both sides to get walnut = 8. Therefore 2 walnuts = 16!',
    },
  },
  {
    id: 't3-2',
    tier: 3,
    skill: 'balance',
    lessonId: 'lesson-balance-cancel',
    title: { fa: 'ترازوی دو مرحله‌ای', en: 'Two-Step Trade' },
    prompt: { fa: 'یک هندوانه هم‌وزن چند گردو است؟', en: 'How many walnuts balance one watermelon?' },
    visual: {
      type: 'balance-scale',
      scales: [
        {
          left: [{ item: 'watermelon' }],
          right: [{ item: 'apple', count: 3 }],
        },
        {
          left: [{ item: 'apple' }],
          right: [{ item: 'walnut', count: 2 }],
        },
        {
          highlight: true,
          left: [{ item: 'watermelon' }],
          right: [{ unknown: true }, { item: 'walnut' }],
        },
      ],
    },
    options: [5, 6, 8, 9],
    answer: 6,
    unit: { fa: 'گردو', en: 'walnuts' },
    hints: [
      { fa: 'هر سیب برابر ۲ گردو است.', en: 'Each apple equals 2 walnuts.' },
      { fa: 'هندوانه برابر ۳ سیب است: ۲ + ۲ + ۲ = ؟', en: 'A watermelon equals 3 apples: 2 + 2 + 2 = ?' },
    ],
    explanation: {
      fa: 'به جای هر یک از ۳ سیب، ۲ گردو می‌گذاریم: ۲ + ۲ + ۲ = ۶ گردو!',
      en: 'Swap each of the 3 apples for 2 walnuts: 2 + 2 + 2 = 6 walnuts!',
    },
  },
  {
    id: 't3-3',
    tier: 3,
    skill: 'patterns',
    lessonId: 'lesson-spot-jumps',
    title: { fa: 'پرش‌های فزاینده', en: 'Growing Jumps' },
    prompt: { fa: 'عدد بعدی این الگو چیست؟', en: 'What is the next number?' },
    visual: {
      type: 'sequence',
      items: [
        { kind: 'number', value: 1 },
        { kind: 'number', value: 3 },
        { kind: 'number', value: 6 },
        { kind: 'number', value: 10 },
        { kind: 'number', value: '?' },
      ],
    },
    options: [13, 14, 15, 16],
    answer: 15,
    hints: [
      { fa: 'فاصله‌ها را ببین: ۲+، ۳+، ۴+...', en: 'Check the jumps: +2, +3, +4...' },
      { fa: 'پرش بعدی ۵+ است، پس ۱۰ + ۵ چند می‌شود؟', en: 'Next jump is +5, so what is 10 + 5?' },
    ],
    explanation: {
      fa: 'پرش‌ها هر بار یک واحد بیشتر می‌شوند (+۲، +۳، +۴، +۵). پس ۱۰ + ۵ = ۱۵!',
      en: 'The jumps grow by 1 each step (+2, +3, +4, +5). So 10 + 5 = 15!',
    },
  },
  {
    id: 't3-4',
    tier: 3,
    skill: 'patterns',
    lessonId: 'lesson-spot-jumps',
    title: { fa: 'مربع‌های نقطه‌ای', en: 'Growing Dot Squares' },
    prompt: { fa: 'شکل چهارم چند نقطه خواهد داشت؟', en: 'How many dots will the 4th square have?' },
    visual: {
      type: 'sequence',
      items: [
        { kind: 'dots', count: 1, shape: 'square' },
        { kind: 'dots', count: 4, shape: 'square' },
        { kind: 'dots', count: 9, shape: 'square' },
        { kind: 'dots', count: 16, shape: 'square', unknown: true },
      ],
    },
    options: [12, 14, 16, 18],
    answer: 16,
    unit: { fa: 'نقطه', en: 'dots' },
    hints: [
      { fa: 'شکل‌ها مربع‌های ۱×۱، ۲×۲ و ۳×۳ هستند!', en: 'The shapes are 1×1, 2×2, and 3×3 squares!' },
      { fa: 'بعدی یک مربع ۴×۴ است (۴ ردیفِ ۴ تایی).', en: 'Next is a 4×4 square (4 rows of 4 dots).' },
    ],
    explanation: {
      fa: 'مربع چهارم ۴ ردیف ۴ تایی دارد: ۴ × ۴ = ۱۶ نقطه! (یا پرش‌ها: +۳، +۵، +۷ → ۹+۷=۱۶).',
      en: 'The 4th square has 4 rows of 4 dots: 4 × 4 = 16! (Or jumps: +3, +5, +7 → 9+7=16).',
    },
  },
  {
    id: 't3-5',
    tier: 3,
    skill: 'picture_eq',
    lessonId: 'lesson-swap-solve',
    title: { fa: 'سفره عصرانه', en: 'Afternoon Tea Table' },
    prompt: { fa: 'جمع قوری و نان چند می‌شود؟', en: 'What is teapot + naan?' },
    visual: {
      type: 'picture-equation',
      rows: [
        {
          tokens: [
            { kind: 'item', item: 'teapot' },
            { kind: 'op', symbol: '+' },
            { kind: 'item', item: 'teapot' },
            { kind: 'op', symbol: '+' },
            { kind: 'item', item: 'teapot' },
            { kind: 'op', symbol: '=' },
            { kind: 'num', value: 27 },
          ],
        },
        {
          tokens: [
            { kind: 'item', item: 'teapot' },
            { kind: 'op', symbol: '−' },
            { kind: 'item', item: 'teacup' },
            { kind: 'op', symbol: '=' },
            { kind: 'num', value: 5 },
          ],
        },
        {
          tokens: [
            { kind: 'item', item: 'teacup' },
            { kind: 'op', symbol: '+' },
            { kind: 'item', item: 'naan' },
            { kind: 'op', symbol: '+' },
            { kind: 'item', item: 'naan' },
            { kind: 'op', symbol: '=' },
            { kind: 'num', value: 16 },
          ],
        },
        {
          highlight: true,
          tokens: [
            { kind: 'item', item: 'teapot' },
            { kind: 'op', symbol: '+' },
            { kind: 'item', item: 'naan' },
            { kind: 'op', symbol: '=' },
            { kind: 'unknown' },
          ],
        },
      ],
    },
    options: [13, 14, 15, 16],
    answer: 15,
    hints: [
      { fa: 'سه قوری = ۲۷ → قوری = ۹. پس ۹ − استکان = ۵ → استکان = ۴.', en: '3 teapots = 27 → teapot = 9. Then 9 − teacup = 5 → teacup = 4.' },
      { fa: '۴ + دو نان = ۱۶ → دو نان = ۱۲ → هر نان = ۶. حالا ۹ + ۶!', en: '4 + 2 naan = 16 → 2 naan = 12 → 1 naan = 6. Now 9 + 6!' },
    ],
    explanation: {
      fa: 'قوری = ۹، استکان = ۴، نان = ۶. پس قوری + نان = ۹ + ۶ = ۱۵!',
      en: 'Teapot = 9, teacup = 4, naan = 6. So teapot + naan = 9 + 6 = 15!',
    },
  },
  {
    id: 't3-6',
    tier: 3,
    skill: 'eagle_eye',
    title: { fa: 'چند مثلث؟', en: 'Count Every Triangle' },
    prompt: { fa: 'در کل چند مثلث در این شکل وجود دارد؟', en: 'How many triangles in total are in this drawing?' },
    visual: {
      type: 'counting-shape',
      scene: 'triangle-split-3',
      caption: { fa: 'مثلث‌های دوتاییِ چسبیده به هم را هم بشمار!', en: 'Count single slices, paired slices, AND the whole triangle!' },
    },
    options: [4, 5, 6, 7],
    answer: 6,
    unit: { fa: 'مثلث', en: 'triangles' },
    hints: [
      { fa: '۳ مثلث تکی کوچک هست و ۱ مثلث بزرگِ کل شکل...', en: 'There are 3 single thin triangles and 1 whole big triangle...' },
      { fa: 'دو مثلث متوسط هم از ترکیب دو برش کنار هم ساخته می‌شوند (چپ+وسط و وسط+راست)!', en: 'Plus 2 medium triangles made by combining 2 neighboring slices (left+mid and mid+right)!' },
    ],
    explanation: {
      fa: '۳ مثلث تکی + ۲ مثلث دوتایی + ۱ مثلث کل = ۶ مثلث! (ترفند سریع: ۱ + ۲ + ۳ = ۶).',
      en: '3 single + 2 paired + 1 full = 6 triangles! (Fast trick: 1 + 2 + 3 = 6).',
    },
  },
  {
    id: 't3-7',
    tier: 3,
    skill: 'balance',
    lessonId: 'lesson-balance-cancel',
    title: { fa: 'مقایسه دو ترازو', en: 'Compare Two Scales' },
    prompt: { fa: 'وزن یک فانوس چقدر است؟', en: 'How much does one lantern weigh?' },
    visual: {
      type: 'balance-scale',
      scales: [
        {
          left: [{ item: 'lantern' }, { item: 'apple' }],
          right: [{ num: 11 }],
        },
        {
          highlight: true,
          left: [{ item: 'lantern' }, { item: 'lantern' }, { item: 'apple' }],
          right: [{ num: 17 }],
        },
      ],
    },
    options: [5, 6, 7, 8],
    answer: 6,
    hints: [
      { fa: 'ترازوی دوم دقیقاً مثل ترازوی اول است، فقط یک فانوس اضافه دارد!', en: 'Scale 2 is identical to Scale 1 — just with ONE extra lantern!' },
      { fa: 'وزن از ۱۱ شده ۱۷، یعنی آن یک فانوس اضافه چند است؟ ۱۷ − ۱۱!', en: 'The weight rose from 11 to 17, so that extra lantern is 17 − 11!' },
    ],
    explanation: {
      fa: 'فانوس + سیب = ۱۱ است. پس در ترازوی دوم به جای (فانوس + سیب) می‌گذاریم ۱۱: فانوس + ۱۱ = ۱۷ → فانوس = ۶!',
      en: 'Lantern + apple = 11. Swap that into Scale 2: lantern + 11 = 17 → lantern = 6!',
    },
  },
  {
    id: 't3-8',
    tier: 3,
    skill: 'everyday',
    title: { fa: 'پسرها و خواهرشان', en: 'Brothers & Sister' },
    prompt: {
      fa: 'پدری ۴ پسر دارد و هر پسر ۱ خواهر دارد. این پدر در کل چند فرزند دارد؟',
      en: 'A father has 4 sons, and each son has 1 sister. How many children does he have in total?',
    },
    visual: {
      type: 'story-card',
      scene: 'family-sisters',
    },
    options: [5, 6, 8, 9],
    answer: 5,
    unit: { fa: 'فرزند', en: 'children' },
    hints: [
      { fa: 'اگر ۴ برادر یک خواهر مشترک داشته باشند، هر ۴ نفرشان ۱ خواهر دارند!', en: 'If all 4 brothers share the same sister, every son has 1 sister!' },
      { fa: '۴ پسر + ۱ دختر = چند فرزند؟', en: '4 sons + 1 daughter = how many children?' },
    ],
    explanation: {
      fa: 'همه ۴ پسر یک خواهر مشترک دارند! پس پدر در کل ۴ پسر + ۱ دختر = ۵ فرزند دارد.',
      en: 'All 4 sons share the exact same sister! So the father has 4 sons + 1 daughter = 5 children.',
    },
  },
];
