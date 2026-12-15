import type { Puzzle } from '../types/game';

export const PUZZLES_TIERS_4_TO_6: Puzzle[] = [
  // ==================== TIER 4: EAGLE-EYE CHALLENGE ====================
  {
    id: 't4-1',
    tier: 4,
    skill: 'picture_eq',
    lessonId: 'lesson-multiply-first',
    title: { fa: 'آزمون اول ضرب، بعد جمع', en: 'Multiply-First Test' },
    prompt: { fa: 'به علامت ضرب در خط آخر دقت کن! جواب چیست؟', en: 'Watch the × sign on the last row! What is the answer?' },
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
            { kind: 'num', value: 15 },
          ],
        },
        {
          tokens: [
            { kind: 'item', item: 'apple' },
            { kind: 'op', symbol: '+' },
            { kind: 'item', item: 'orange' },
            { kind: 'op', symbol: '+' },
            { kind: 'item', item: 'orange' },
            { kind: 'op', symbol: '=' },
            { kind: 'num', value: 13 },
          ],
        },
        {
          tokens: [
            { kind: 'item', item: 'orange' },
            { kind: 'op', symbol: '+' },
            { kind: 'item', item: 'walnut' },
            { kind: 'op', symbol: '+' },
            { kind: 'item', item: 'walnut' },
            { kind: 'op', symbol: '=' },
            { kind: 'num', value: 10 },
          ],
        },
        {
          highlight: true,
          tokens: [
            { kind: 'item', item: 'walnut' },
            { kind: 'op', symbol: '+' },
            { kind: 'item', item: 'apple' },
            { kind: 'op', symbol: '×' },
            { kind: 'item', item: 'orange' },
            { kind: 'op', symbol: '=' },
            { kind: 'unknown' },
          ],
        },
      ],
    },
    options: [23, 32, 12, 27],
    answer: 23,
    hints: [
      { fa: 'سیب = ۵، پرتقال = ۴، گردو = ۳.', en: 'Apple = 5, orange = 4, walnut = 3.' },
      { fa: 'قانون طلایی: اول ۵ × ۴ = ۲۰، بعد ۳ + ۲۰!', en: 'Golden rule: first 5 × 4 = 20, then 3 + 20!' },
    ],
    explanation: {
      fa: 'سیب=۵، پرتقال=۴، گردو=۳. در خط آخر اول ضرب را انجام می‌دهیم: ۵ × ۴ = ۲۰، سپس ۳ + ۲۰ = ۲۳!',
      en: 'Apple=5, orange=4, walnut=3. Multiply first: 5 × 4 = 20, then 3 + 20 = 23!',
    },
  },
  {
    id: 't4-2',
    tier: 4,
    skill: 'eagle_eye',
    lessonId: 'lesson-eagle-eyes',
    title: { fa: 'معمای مشهور کفش و موز!', en: 'Famous Shoes & Bananas!' },
    prompt: { fa: 'خط آخر را مثل کارآگاه نگاه کن! جواب چیست؟', en: 'Inspect the last row like a detective! What is the answer?' },
    visual: {
      type: 'picture-equation',
      rows: [
        {
          tokens: [
            { kind: 'item', item: 'shoe-pair' },
            { kind: 'op', symbol: '+' },
            { kind: 'item', item: 'shoe-pair' },
            { kind: 'op', symbol: '+' },
            { kind: 'item', item: 'shoe-pair' },
            { kind: 'op', symbol: '=' },
            { kind: 'num', value: 30 },
          ],
        },
        {
          tokens: [
            { kind: 'item', item: 'shoe-pair' },
            { kind: 'op', symbol: '+' },
            { kind: 'item', item: 'bananas-4' },
            { kind: 'op', symbol: '+' },
            { kind: 'item', item: 'bananas-4' },
            { kind: 'op', symbol: '=' },
            { kind: 'num', value: 18 },
          ],
        },
        {
          tokens: [
            { kind: 'item', item: 'bananas-4' },
            { kind: 'op', symbol: '+' },
            { kind: 'item', item: 'clock-3' },
            { kind: 'op', symbol: '+' },
            { kind: 'item', item: 'clock-3' },
            { kind: 'op', symbol: '=' },
            { kind: 'num', value: 10 },
          ],
        },
        {
          highlight: true,
          tokens: [
            { kind: 'item', item: 'shoe-single' },
            { kind: 'op', symbol: '+' },
            { kind: 'item', item: 'bananas-3' },
            { kind: 'op', symbol: '×' },
            { kind: 'item', item: 'clock-2' },
            { kind: 'op', symbol: '=' },
            { kind: 'unknown' },
          ],
        },
      ],
    },
    options: [11, 16, 22, 17],
    answer: 11,
    hints: [
      { fa: 'خط آخر ۳ تغییر دارد: ۱ لنگه کفش (۵)، ۳ موز (۳) و ساعت روی ۲ (۲)!', en: '3 sneaky changes on Row 4: 1 shoe (5), 3 bananas (3), and clock at 2 (2)!' },
      { fa: 'حالا اول ضرب کن: ۳ × ۲ = ۶، بعد ۵ + ۶!', en: 'Now multiply first: 3 × 2 = 6, then 5 + 6!' },
    ],
    explanation: {
      fa: 'یک جفت کفش=۱۰ پس تک کفش=۵. ۴ موز=۴ پس ۳ موز=۳. ساعت ۳=۳ پس ساعت ۲=۲. اول ضرب: ۳×۲=۶، سپس ۵+۶=۱۱!',
      en: 'Pair=10 → 1 shoe=5; 4 bananas=4 → 3 bananas=3; clock 3=3 → clock 2=2. First 3×2=6, then 5+6=11!',
    },
  },
  {
    id: 't4-3',
    tier: 4,
    skill: 'eagle_eye',
    lessonId: 'lesson-eagle-eyes',
    title: { fa: 'گلبرگ‌های آفتابگردان', en: 'Sunflower Petals' },
    prompt: { fa: 'گلبرگ‌ها و موزهای خط آخر را بشمار!', en: 'Count the petals and bananas on the last row!' },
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
            { kind: 'num', value: 24 },
          ],
        },
        {
          tokens: [
            { kind: 'item', item: 'apple' },
            { kind: 'op', symbol: '+' },
            { kind: 'item', item: 'flower-6' },
            { kind: 'op', symbol: '+' },
            { kind: 'item', item: 'flower-6' },
            { kind: 'op', symbol: '=' },
            { kind: 'num', value: 20 },
          ],
        },
        {
          tokens: [
            { kind: 'item', item: 'flower-6' },
            { kind: 'op', symbol: '−' },
            { kind: 'item', item: 'bananas-2' },
            { kind: 'op', symbol: '=' },
            { kind: 'num', value: 4 },
          ],
        },
        {
          highlight: true,
          tokens: [
            { kind: 'item', item: 'bananas-3' },
            { kind: 'op', symbol: '+' },
            { kind: 'item', item: 'apple' },
            { kind: 'op', symbol: '×' },
            { kind: 'item', item: 'flower-5' },
            { kind: 'op', symbol: '=' },
            { kind: 'unknown' },
          ],
        },
      ],
    },
    options: [43, 50, 55, 42],
    answer: 43,
    hints: [
      { fa: 'سیب = ۸، گل ۶ گلبرگ = ۶ (هر گلبرگ ۱)، ۲ موز = ۲ (هر موز ۱).', en: 'Apple = 8, 6-petal flower = 6 (1 per petal), 2 bananas = 2 (1 each).' },
      { fa: 'در خط آخر ۳ موز و گلِ ۵ گلبرگ داریم: ۳ + (۸ × ۵)!', en: 'Row 4 has 3 bananas and a 5-petal flower: 3 + (8 × 5)!' },
    ],
    explanation: {
      fa: 'سیب=۸، ۳ موز=۳، گل ۵ گلبرگ=۵. اول ضرب: ۸ × ۵ = ۴۰، بعد ۳ + ۴۰ = ۴۳!',
      en: 'Apple=8, 3 bananas=3, 5-petal flower=5. Multiply first: 8 × 5 = 40, then 3 + 40 = 43!',
    },
  },
  {
    id: 't4-4',
    tier: 4,
    skill: 'eagle_eye',
    lessonId: 'lesson-eagle-eyes',
    title: { fa: 'آقای شیک‌پوش!', en: 'The Dapper Gentleman!' },
    prompt: { fa: 'خوب ببین آقا در خط آخر چه چیزهایی پوشیده!', en: 'Look closely at what the gentleman is wearing on Row 4!' },
    visual: {
      type: 'picture-equation',
      rows: [
        {
          tokens: [
            { kind: 'item', item: 'man-plain' },
            { kind: 'op', symbol: '+' },
            { kind: 'item', item: 'man-plain' },
            { kind: 'op', symbol: '+' },
            { kind: 'item', item: 'man-plain' },
            { kind: 'op', symbol: '=' },
            { kind: 'num', value: 15 },
          ],
        },
        {
          tokens: [
            { kind: 'item', item: 'hat' },
            { kind: 'op', symbol: '+' },
            { kind: 'item', item: 'hat' },
            { kind: 'op', symbol: '+' },
            { kind: 'item', item: 'hat' },
            { kind: 'op', symbol: '=' },
            { kind: 'num', value: 12 },
          ],
        },
        {
          tokens: [
            { kind: 'item', item: 'glasses' },
            { kind: 'op', symbol: '+' },
            { kind: 'item', item: 'glasses' },
            { kind: 'op', symbol: '+' },
            { kind: 'item', item: 'glasses' },
            { kind: 'op', symbol: '=' },
            { kind: 'num', value: 6 },
          ],
        },
        {
          highlight: true,
          tokens: [
            { kind: 'item', item: 'man-hat-glasses' },
            { kind: 'op', symbol: '+' },
            { kind: 'item', item: 'hat' },
            { kind: 'op', symbol: '×' },
            { kind: 'item', item: 'glasses' },
            { kind: 'op', symbol: '=' },
            { kind: 'unknown' },
          ],
        },
      ],
    },
    options: [13, 19, 22, 30],
    answer: 19,
    hints: [
      { fa: 'آقا (ساده) = ۵، کلاه = ۴، عینک = ۲.', en: 'Gentleman (plain) = 5, hat = 4, glasses = 2.' },
      { fa: 'در خط آخر آقا هم کلاه دارد و هم عینک (۵+۴+۲=۱۱)! حالا ۱۱ + (۴ × ۲)!', en: 'On Row 4 he wears BOTH hat and glasses (5+4+2=11)! Now 11 + (4 × 2)!' },
    ],
    explanation: {
      fa: 'آقا=۵، کلاه=۴، عینک=۲. آقا با کلاه و عینک = ۱۱. اول ضرب: ۴ × ۲ = ۸، بعد ۱۱ + ۸ = ۱۹!',
      en: 'Man=5, hat=4, glasses=2. Wearing both = 11. Multiply first: 4 × 2 = 8, then 11 + 8 = 19!',
    },
  },
  {
    id: 't4-5',
    tier: 4,
    skill: 'eagle_eye',
    title: { fa: 'ضربدر داخل مربع', en: 'Crossed Square' },
    prompt: { fa: 'در کل چند مثلث در این مربع ضربدری هست؟', en: 'How many triangles in total are inside this crossed square?' },
    visual: {
      type: 'counting-shape',
      scene: 'square-diagonals',
    },
    options: [4, 6, 8, 10],
    answer: 8,
    unit: { fa: 'مثلث', en: 'triangles' },
    hints: [
      { fa: '۴ مثلث کوچک به وضوح دیده می‌شوند...', en: 'You can spot 4 small quarter triangles right away...' },
      { fa: 'حالا هر دو مثلث کنار هم یک مثلث بزرگِ نیمه‌مربع می‌سازند (۴ تای دیگر)!', en: 'Now pair any two neighboring quarters to form big half-square triangles (4 more)!' },
    ],
    explanation: {
      fa: '۴ مثلث کوچک + ۴ مثلث بزرگ (بالا، پایین، چپ، راست) = ۸ مثلث!',
      en: '4 small triangles + 4 large half-square triangles (top, bottom, left, right) = 8!',
    },
  },
  {
    id: 't4-6',
    tier: 4,
    skill: 'eagle_eye',
    lessonId: 'lesson-eagle-eyes',
    title: { fa: 'خوشه انگور و ساعت', en: 'Grapes & Clocks' },
    prompt: { fa: 'دانه‌های انگور، عقربه ساعت و گلبرگ‌ها را دقیق بشمار!', en: 'Count the grapes, clock hour, and petals carefully!' },
    visual: {
      type: 'picture-equation',
      rows: [
        {
          tokens: [
            { kind: 'item', item: 'grapes-6' },
            { kind: 'op', symbol: '+' },
            { kind: 'item', item: 'grapes-6' },
            { kind: 'op', symbol: '+' },
            { kind: 'item', item: 'grapes-6' },
            { kind: 'op', symbol: '=' },
            { kind: 'num', value: 18 },
          ],
        },
        {
          tokens: [
            { kind: 'item', item: 'grapes-6' },
            { kind: 'op', symbol: '+' },
            { kind: 'item', item: 'clock-6' },
            { kind: 'op', symbol: '+' },
            { kind: 'item', item: 'clock-6' },
            { kind: 'op', symbol: '=' },
            { kind: 'num', value: 18 },
          ],
        },
        {
          tokens: [
            { kind: 'item', item: 'clock-6' },
            { kind: 'op', symbol: '−' },
            { kind: 'item', item: 'flower-4' },
            { kind: 'op', symbol: '=' },
            { kind: 'num', value: 2 },
          ],
        },
        {
          highlight: true,
          tokens: [
            { kind: 'item', item: 'clock-3' },
            { kind: 'op', symbol: '+' },
            { kind: 'item', item: 'grapes-4' },
            { kind: 'op', symbol: '×' },
            { kind: 'item', item: 'flower-5' },
            { kind: 'op', symbol: '=' },
            { kind: 'unknown' },
          ],
        },
      ],
    },
    options: [23, 35, 27, 19],
    answer: 23,
    hints: [
      { fa: 'هر دانه انگور=۱، هر ساعت=۱، هر گلبرگ=۱.', en: 'Each grape = 1, each clock hour = 1, each petal = 1.' },
      { fa: 'در خط آخر: ساعت ۳ (۳) + ۴ دانه انگور (۴) × گل ۵ گلبرگ (۵)!', en: 'Row 4: clock at 3 (3) + 4 grapes (4) × 5 petals (5)!' },
    ],
    explanation: {
      fa: 'ساعت ۳ = ۳، ۴ دانه انگور = ۴، گل ۵ گلبرگ = ۵. اول ضرب: ۴ × ۵ = ۲۰، بعد ۳ + ۲۰ = ۲۳!',
      en: 'Clock at 3 = 3, 4 grapes = 4, 5-petal flower = 5. First 4 × 5 = 20, then 3 + 20 = 23!',
    },
  },
  {
    id: 't4-7',
    tier: 4,
    skill: 'eagle_eye',
    title: { fa: 'مکعب پنهان‌شده!', en: 'The Hidden Cube!' },
    prompt: { fa: 'در کل چند مکعب در این چیدمان هست؟ (مکعبِ زیرین را هم حساب کن!)', en: 'How many cubes make this stack? (Include any hidden underneath!)' },
    visual: {
      type: 'counting-shape',
      scene: 'cubes-stairs-6',
    },
    options: [4, 5, 6, 7],
    answer: 5,
    unit: { fa: 'مکعب', en: 'cubes' },
    hints: [
      { fa: '۴ مکعب به چشم دیده می‌شوند، ولی مکعب بالایی روی هوا که نایستاده!', en: 'You can see 4 cubes directly, but the top cube cannot float in mid-air!' },
      { fa: '۱ مکعب زیر مکعب بالایی پنهان است: ۴ + ۱ = ۵!', en: 'There is 1 cube hidden directly under the top cube: 4 + 1 = 5!' },
    ],
    explanation: {
      fa: 'طبقه پایین یک مربع ۲×۲ یعنی ۴ مکعب دارد (که یکی‌اش پشت پنهان است) + ۱ مکعب در طبقه بالا = ۵ مکعب!',
      en: 'The bottom layer is a 2×2 base (4 cubes, 1 hidden in the back) + 1 cube on top = 5 cubes!',
    },
  },
  {
    id: 't4-8',
    tier: 4,
    skill: 'picture_eq',
    lessonId: 'lesson-eagle-eyes',
    title: { fa: 'شش‌ضلعی‌های تودرتو', en: 'Nested Hexagons' },
    prompt: { fa: 'تعداد لایه‌های شش‌ضلعی خط آخر را بشمار!', en: 'Count the hexagon layers on the last row!' },
    visual: {
      type: 'picture-equation',
      rows: [
        {
          tokens: [
            { kind: 'item', item: 'hex-3' },
            { kind: 'op', symbol: '+' },
            { kind: 'item', item: 'hex-3' },
            { kind: 'op', symbol: '+' },
            { kind: 'item', item: 'hex-3' },
            { kind: 'op', symbol: '=' },
            { kind: 'num', value: 27 },
          ],
        },
        {
          tokens: [
            { kind: 'item', item: 'hex-3' },
            { kind: 'op', symbol: '+' },
            { kind: 'item', item: 'teacup' },
            { kind: 'op', symbol: '+' },
            { kind: 'item', item: 'teacup' },
            { kind: 'op', symbol: '=' },
            { kind: 'num', value: 19 },
          ],
        },
        {
          tokens: [
            { kind: 'item', item: 'teacup' },
            { kind: 'op', symbol: '+' },
            { kind: 'item', item: 'walnut' },
            { kind: 'op', symbol: '+' },
            { kind: 'item', item: 'walnut' },
            { kind: 'op', symbol: '=' },
            { kind: 'num', value: 11 },
          ],
        },
        {
          highlight: true,
          tokens: [
            { kind: 'item', item: 'walnut' },
            { kind: 'op', symbol: '+' },
            { kind: 'item', item: 'teacup' },
            { kind: 'op', symbol: '×' },
            { kind: 'item', item: 'hex-2' },
            { kind: 'op', symbol: '=' },
            { kind: 'unknown' },
          ],
        },
      ],
    },
    options: [33, 48, 28, 45],
    answer: 33,
    hints: [
      { fa: 'شش‌ضلعی ۳ لایه = ۹ (پس هر لایه = ۳). استکان = ۵، گردو = ۳.', en: '3-layer hexagon = 9 (so each layer = 3). Teacup = 5, walnut = 3.' },
      { fa: 'در خط آخر شش‌ضلعی فقط ۲ لایه دارد (= ۶)! پس ۳ + (۵ × ۶)!', en: 'Row 4 has only a 2-layer hexagon (= 6)! So 3 + (5 × 6)!' },
    ],
    explanation: {
      fa: 'هر لایه شش‌ضلعی=۳ پس دولایه=۶. استکان=۵ و گردو=۳. اول ضرب: ۵×۶=۳۰، سپس ۳+۳۰=۳۳!',
      en: 'Each hexagon layer=3 so 2 layers=6. Teacup=5, walnut=3. First 5×6=30, then 3+30=33!',
    },
  },

  // ==================== TIER 5: PYRAMIDS, GRIDS & SCALES ====================
  {
    id: 't5-1',
    tier: 5,
    skill: 'patterns',
    lessonId: 'lesson-pyramids-grids',
    title: { fa: 'هرم برعکس', en: 'Reverse Pyramid' },
    prompt: { fa: 'هر آجر جمع دو آجر زیرش است. عدد گمشده چیست؟', en: 'Each brick equals the sum of the two below it. Find the missing brick!' },
    visual: {
      type: 'pyramid',
      rows: [[28], [15, 13], [6, 9, '?']],
    },
    options: [3, 4, 5, 7],
    answer: 4,
    hints: [
      { fa: 'به دو آجر زیر عدد ۱۳ نگاه کن: ۹ و «؟».', en: 'Look at the two bricks directly below 13: 9 and "?".' },
      { fa: '۹ به اضافه چه عددی می‌شود ۱۳؟', en: '9 plus what equals 13?' },
    ],
    explanation: {
      fa: '۹ + «؟» = ۱۳، پس عدد گمشده ۱۳ − ۹ = ۴ است!',
      en: '9 + ? = 13, so the missing brick is 13 − 9 = 4!',
    },
  },
  {
    id: 't5-2',
    tier: 5,
    skill: 'patterns',
    lessonId: 'lesson-pyramids-grids',
    title: { fa: 'مربع جادویی ۱۵', en: 'Magic Square 15' },
    prompt: { fa: 'جمع هر ردیف و ستون ۱۵ است. عدد وسط چیست؟', en: 'Every row & column sums to 15. What belongs in the center?' },
    visual: {
      type: 'magic-grid',
      targetSum: 15,
      grid: [
        [2, 7, 6],
        [9, '?', 1],
        [4, 3, 8],
      ],
    },
    options: [4, 5, 6, 7],
    answer: 5,
    hints: [
      { fa: 'ردیف وسط را ببین: ۹ + «؟» + ۱ = ۱۵.', en: 'Check the middle row: 9 + ? + 1 = 15.' },
      { fa: '۹ + ۱ = ۱۰، پس برای رسیدن به ۱۵ چند کم داریم؟', en: '9 + 1 = 10, so how much more to reach 15?' },
    ],
    explanation: {
      fa: '۹ + ۱ = ۱۰ و ۱۵ − ۱۰ = ۵! (در ستون وسط هم ۷ + ۵ + ۳ = ۱۵ درست درمی‌آید).',
      en: '9 + 1 = 10, and 15 − 10 = 5! (Double-check middle column: 7 + 5 + 3 = 15).',
    },
  },
  {
    id: 't5-3',
    tier: 5,
    skill: 'balance',
    lessonId: 'lesson-balance-cancel',
    title: { fa: 'ترازوی کتری و استکان', en: 'Kettle & Teacups' },
    prompt: { fa: 'یک کتری هم‌وزن چند گردو است؟', en: 'How many walnuts balance one kettle?' },
    visual: {
      type: 'balance-scale',
      scales: [
        {
          left: [{ item: 'kettle' }, { item: 'teacup' }],
          right: [{ item: 'kettle' }, { item: 'walnut', count: 2 }],
        },
        {
          left: [{ item: 'kettle' }],
          right: [{ item: 'teacup', count: 3 }],
        },
        {
          highlight: true,
          left: [{ item: 'kettle' }],
          right: [{ unknown: true }, { item: 'walnut' }],
        },
      ],
    },
    options: [4, 5, 6, 8],
    answer: 6,
    unit: { fa: 'گردو', en: 'walnuts' },
    hints: [
      { fa: 'در ترازوی اول کتری را از هر دو کفه خط بزن → ۱ استکان = ۲ گردو.', en: 'Cancel the kettle on Scale 1 → 1 teacup = 2 walnuts.' },
      { fa: 'در ترازوی دوم ۱ کتری = ۳ استکان، یعنی ۳ تا ۲ گردو!', en: 'Scale 2 shows 1 kettle = 3 teacups, which is three pairs of 2 walnuts!' },
    ],
    explanation: {
      fa: 'از ترازوی اول: استکان = ۲ گردو. از ترازوی دوم: کتری = ۳ استکان = ۲+۲+۲ = ۶ گردو!',
      en: 'From Scale 1: 1 teacup = 2 walnuts. From Scale 2: 1 kettle = 3 teacups = 6 walnuts!',
    },
  },
  {
    id: 't5-4',
    tier: 5,
    skill: 'patterns',
    lessonId: 'lesson-spot-jumps',
    title: { fa: 'پرش‌های دوبرابری', en: 'Doubling Jumps' },
    prompt: { fa: 'عدد بعدی این دنباله چیست؟', en: 'What comes next in this sequence?' },
    visual: {
      type: 'sequence',
      items: [
        { kind: 'number', value: 2 },
        { kind: 'number', value: 5 },
        { kind: 'number', value: 11 },
        { kind: 'number', value: 23 },
        { kind: 'number', value: '?' },
      ],
    },
    options: [35, 45, 47, 49],
    answer: 47,
    hints: [
      { fa: 'فاصله بین عددها را ببین: ۳+، ۶+، ۱۲+...', en: 'Look at the jumps: +3, +6, +12...' },
      { fa: 'هر پرش دو برابر قبلی می‌شود! پس پرش بعدی ۲۴+ است: ۲۳ + ۲۴!', en: 'Each jump doubles! Next jump is +24: what is 23 + 24?' },
    ],
    explanation: {
      fa: 'پرش‌ها دو برابر می‌شوند (+۳، +۶، +۱۲، +۲۴). پس ۲۳ + ۲۴ = ۴۷! (یا: هر عدد ۲ برابر به اضافه ۱).',
      en: 'The jumps double each time (+3, +6, +12, +24). So 23 + 24 = 47! (Or double + 1).',
    },
  },
  {
    id: 't5-5',
    tier: 5,
    skill: 'eagle_eye',
    title: { fa: 'پنجره بزرگ ۹ تایی', en: 'The Big 3×3 Window' },
    prompt: { fa: 'در کل چند مربع (کوچک، متوسط و بزرگ) در این جدول هست؟', en: 'How many squares in total (small, medium & big) are in this 3×3 grid?' },
    visual: {
      type: 'counting-shape',
      scene: 'square-3x3',
    },
    options: [9, 10, 13, 14],
    answer: 14,
    unit: { fa: 'مربع', en: 'squares' },
    hints: [
      { fa: '۹ مربع کوچک (۱×۱) و ۱ مربع بزرگ (۳×۳) داریم...', en: 'There are 9 small (1×1) squares and 1 big (3×3) square...' },
      { fa: 'مربع‌های متوسط ۲×۲ را در ۴ گوشه جدول بشمار (۴ تا)!', en: 'Count the medium 2×2 squares tucked into the 4 corners (4 of them)!' },
    ],
    explanation: {
      fa: '۹ مربع کوچک (۱×۱) + ۴ مربع متوسط (۲×۲) + ۱ مربع بزرگ (۳×۳) = ۱۴ مربع!',
      en: '9 small (1×1) + 4 medium (2×2) + 1 large (3×3) = 14 squares total!',
    },
  },
  {
    id: 't5-6',
    tier: 5,
    skill: 'patterns',
    lessonId: 'lesson-pyramids-grids',
    title: { fa: 'جدول جادویی ۱۸', en: 'Magic Grid 18' },
    prompt: { fa: 'جمع هر ردیف و ستون ۱۸ است. جای علامت سوال چه عددی می‌نشیند؟', en: 'Every row & column totals 18. Find the missing number!' },
    visual: {
      type: 'magic-grid',
      targetSum: 18,
      grid: [
        [3, 8, 7],
        [10, 6, 2],
        [5, '?', 9],
      ],
    },
    options: [3, 4, 5, 6],
    answer: 4,
    hints: [
      { fa: 'ردیف پایین را جمع بزن: ۵ + ۹ = ۱۴.', en: 'Add the bottom row: 5 + 9 = 14.' },
      { fa: '۱۴ با چه عددی می‌شود ۱۸؟', en: '14 plus what makes 18?' },
    ],
    explanation: {
      fa: 'در ردیف پایین: ۵ + ۹ = ۱۴، پس ۱۸ − ۱۴ = ۴! (ستون وسط هم ۸ + ۶ + ۴ = ۱۸).',
      en: 'Bottom row: 5 + 9 = 14, so 18 − 14 = 4! (Middle column also checks out: 8 + 6 + 4 = 18).',
    },
  },
  {
    id: 't5-7',
    tier: 5,
    skill: 'balance',
    title: { fa: 'کیسه سکه و فانوس', en: 'Coin Bag & Lanterns' },
    prompt: { fa: 'وزن ۳ فانوس روی هم چقدر است؟', en: 'How much do 3 lanterns weigh together?' },
    visual: {
      type: 'balance-scale',
      scales: [
        {
          left: [{ item: 'bag-coins', count: 2 }],
          right: [{ num: 16 }],
        },
        {
          left: [{ item: 'bag-coins' }, { item: 'lantern', count: 2 }],
          right: [{ num: 20 }],
        },
        {
          highlight: true,
          left: [{ item: 'lantern', count: 3 }],
          right: [{ unknown: true }],
        },
      ],
    },
    options: [12, 15, 18, 21],
    answer: 18,
    hints: [
      { fa: 'از ترازوی اول: هر کیسه سکه = ۸.', en: 'From Scale 1: each coin bag = 8.' },
      { fa: 'ترازوی دوم: ۸ + ۲ فانوس = ۲۰ → ۲ فانوس = ۱۲ → هر فانوس = ۶. پس ۳ فانوس؟', en: 'Scale 2: 8 + 2 lanterns = 20 → 1 lantern = 6. So 3 lanterns = ?' },
    ],
    explanation: {
      fa: 'کیسه سکه = ۸، پس دو فانوس = ۱۲ و هر فانوس = ۶. بنابراین ۳ فانوس = ۶ + ۶ + ۶ = ۱۸!',
      en: 'Coin bag = 8, so 2 lanterns = 12 and 1 lantern = 6. Therefore 3 lanterns = 18!',
    },
  },
  {
    id: 't5-8',
    tier: 5,
    skill: 'patterns',
    lessonId: 'lesson-spot-jumps',
    title: { fa: 'الگوی رفت و برگشت', en: 'Zig-Zag Pattern' },
    prompt: { fa: 'عدد بعدی این الگو چیست؟', en: 'What is the next number in this zig-zag?' },
    visual: {
      type: 'sequence',
      items: [
        { kind: 'number', value: 10 },
        { kind: 'number', value: 20 },
        { kind: 'number', value: 12 },
        { kind: 'number', value: 22 },
        { kind: 'number', value: 14 },
        { kind: 'number', value: '?' },
      ],
    },
    options: [16, 23, 24, 26],
    answer: 24,
    hints: [
      { fa: 'یکی‌درمیان نگاه کن! ۱۰، ۱۲، ۱۴... و ۲۰، ۲۲، ...', en: 'Look at every other card! 10, 12, 14... and 20, 22, ...' },
      { fa: 'نوبت سری دوم است: بعد از ۲۰ و ۲۲ چه عددی می‌آید؟', en: "It's the second track's turn: after 20 and 22 comes..." },
    ],
    explanation: {
      fa: 'دو ردیف یکی‌درمیان داخل هم هستند: (۱۰، ۱۲، ۱۴) و (۲۰، ۲۲، ۲۴)! یا هر بار ۱۰+ و ۸− می‌شود.',
      en: 'Two tracks interleave: (10, 12, 14) and (20, 22, 24)! Or alternating +10, −8, +10.',
    },
  },

  // ==================== TIER 6: GRANDMASTER BRAIN TEASERS ====================
  {
    id: 't6-1',
    tier: 6,
    skill: 'everyday',
    lessonId: 'lesson-think-simple',
    title: { fa: 'بریدن تنه چوب', en: 'Sawing the Log' },
    prompt: {
      fa: 'می‌خواهیم یک چوب را به ۵ تکه مساوی ببریم. هر برش ۳ دقیقه طول می‌کشد. کل کار چند دقیقه زمان می‌برد؟',
      en: 'We want to saw a wooden log into 5 equal pieces. Each cut takes 3 minutes. How many minutes in total?',
    },
    visual: {
      type: 'counting-shape',
      scene: 'log-cuts-5',
    },
    options: [12, 15, 9, 18],
    answer: 12,
    unit: { fa: 'دقیقه', en: 'minutes' },
    hints: [
      { fa: 'برای داشتن ۵ تکه، ۵ بار اره نمی‌زنیم — یکی کمتر!', en: 'To get 5 pieces, you do not need 5 cuts — one fewer!' },
      { fa: '۴ برش لازم است و هر برش ۳ دقیقه: ۴ × ۳ = ؟', en: 'You need 4 cuts at 3 minutes each: 4 × 3 = ?' },
    ],
    explanation: {
      fa: 'برای تقسیم چوب به ۵ تکه فقط ۴ برش لازم است (آخرین برش خودش ۲ تکه می‌سازد). ۴ × ۳ = ۱۲ دقیقه!',
      en: 'Slicing a log into 5 pieces only takes 4 cuts (the last cut creates 2 pieces). 4 × 3 = 12 minutes!',
    },
  },
  {
    id: 't6-2',
    tier: 6,
    skill: 'everyday',
    lessonId: 'lesson-think-simple',
    title: { fa: 'طول نرده باغ', en: 'Garden Fence Length' },
    prompt: {
      fa: '۶ تیرک چوبی در یک خط مستقیم کاشته‌ایم و فاصله هر دو تیرک کناری ۲ متر است. از تیرک اول تا آخر چند متر است؟',
      en: '6 fence posts stand in a straight line, 2 meters apart. What is the distance from the first post to the last?',
    },
    visual: {
      type: 'counting-shape',
      scene: 'fence-posts-6',
    },
    options: [10, 12, 8, 14],
    answer: 10,
    unit: { fa: 'متر', en: 'meters' },
    hints: [
      { fa: 'فاصله‌های بین تیرک‌ها را در تصویر بشمار!', en: 'Count the gaps between the posts in the drawing!' },
      { fa: 'بین ۶ تیرک فقط ۵ فاصله هست: ۵ × ۲ متر = ؟', en: 'Between 6 posts there are only 5 gaps: 5 × 2m = ?' },
    ],
    explanation: {
      fa: 'بین ۶ تیرک ۵ فاصله وجود دارد. هر فاصله ۲ متر است، پس طول کل می‌شود ۵ × ۲ = ۱۰ متر!',
      en: 'There are 5 gaps between 6 posts. At 2 meters per gap, total length = 5 × 2 = 10 meters!',
    },
  },
  {
    id: 't6-3',
    tier: 6,
    skill: 'everyday',
    lessonId: 'lesson-think-simple',
    title: { fa: 'معمای سن برادر', en: "The Brother's Age" },
    prompt: {
      fa: 'وقتی من ۶ ساله بودم، برادرم نصف سن من بود. حالا که من ۴۰ ساله هستم، برادرم چند ساله است؟',
      en: 'When I was 6, my brother was half my age. Now I am 40 — how old is my brother?',
    },
    visual: {
      type: 'story-card',
      scene: 'brothers-age',
    },
    options: [20, 34, 37, 38],
    answer: 37,
    unit: { fa: 'ساله', en: 'years old' },
    hints: [
      { fa: 'عجله نکن! جواب ۲۰ نیست — تفاوت سن دو برادر ثابت می‌ماند.', en: 'Careful! It is not 20 — the age gap between brothers never changes.' },
      { fa: 'در ۶ سالگی، برادرت ۳ ساله بود یعنی ۳ سال کوچک‌تر. حالا ۴۰ − ۳!', en: 'At age 6, he was 3 (so 3 years younger). Now do 40 − 3!' },
    ],
    explanation: {
      fa: 'برادرت همیشه ۳ سال از تو کوچک‌تر است! پس در ۴۰ سالگی تو، او ۴۰ − ۳ = ۳۷ ساله است!',
      en: 'Your brother is always 3 years younger! So when you are 40, he is 40 − 3 = 37!',
    },
  },
  {
    id: 't6-4',
    tier: 6,
    skill: 'everyday',
    title: { fa: 'حلزونِ چاه ۱۰ متری', en: 'The Snail in the Well' },
    prompt: {
      fa: 'حلزونی ته چاه ۱۰ متری است. هر روز ۳ متر بالا می‌آید و هر شب ۲ متر لیز می‌خورد پایین. روز چندم به لب چاه می‌رسد؟',
      en: 'A snail sits at the bottom of a 10m well. Each day it climbs 3m, and each night it slips back 2m. On which day does it reach the top?',
    },
    visual: {
      type: 'story-card',
      scene: 'snail-well',
    },
    options: [7, 8, 9, 10],
    answer: 8,
    unit: { fa: 'روز', en: 'days' },
    hints: [
      { fa: 'تا پایان شب هفتم، هر شبانه‌روز ۱ متر جلو رفته پس در ارتفاع ۷ متری است.', en: 'After 7 full day-nights (+1m net per day), it is at 7 meters.' },
      { fa: 'صبح روز هشتم ۳ متر بالا می‌آید: ۷ + ۳ = ۱۰! قبل از شب از چاه بیرون رفته!', en: 'On Day 8 morning it climbs 3m: 7 + 3 = 10m — it escapes before night!' },
    ],
    explanation: {
      fa: 'در ۷ شبانه‌روز اول به ۷ متری می‌رسد. در روز هشتم ۳ متر بالا می‌آید و به ۱۰ متر (لب چاه) می‌رسد و دیگر لیز نمی‌خورد! جواب: روز ۸.',
      en: 'After 7 full days/nights it reaches 7m. On Day 8 it climbs 3m right to 10m and climbs out before nightfall! Answer: Day 8.',
    },
  },
  {
    id: 't6-5',
    tier: 6,
    skill: 'everyday',
    title: { fa: 'برکه نیلوفر', en: 'The Lily Pad Pond' },
    prompt: {
      fa: 'برگ‌های نیلوفر هر روز دقیقاً ۲ برابر روز قبل می‌شوند. روز دهم برکه کاملاً پُر است. کدام روز دقیقاً نصف برکه پُر بوده؟',
      en: 'Lily pads double in area every single day. On Day 10 the pond is completely full. On which day was it HALF full?',
    },
    visual: {
      type: 'story-card',
      scene: 'water-pond',
    },
    options: [5, 8, 9, 7],
    answer: 9,
    unit: { fa: 'روز', en: 'day' },
    hints: [
      { fa: 'به عقب برگرد! اگر روز ۱۰ کاملاً پُر است و هر روز ۲ برابر شده...', en: 'Think backwards! If Day 10 is full and it doubled from the day before...' },
      { fa: 'پس یک روز قبل از روز ۱۰، دقیقاً نصف آن بوده!', en: 'Then one day earlier, it must have been exactly HALF!' },
    ],
    explanation: {
      fa: 'چون هر روز ۲ برابر می‌شود، اگر روز ۹ نصف برکه پُر باشد، فردایش یعنی روز ۱۰ دو برابر شده و کل برکه را پُر می‌کند! جواب: روز ۹.',
      en: 'Since it doubles daily, half full on Day 9 doubles on Day 10 to fill the whole pond! Answer: Day 9.',
    },
  },
  {
    id: 't6-6',
    tier: 6,
    skill: 'everyday',
    title: { fa: 'جوراب در اتاق تاریک', en: 'Socks in the Dark' },
    prompt: {
      fa: 'در کشو ۶ جوراب آبی و ۶ جوراب سفید قاطی هستند. در تاریکی مطلق، حداقل چند جوراب برداری تا مطمئن شوی یک جفت هم‌رنگ داری؟',
      en: 'A dark drawer has 6 blue and 6 white socks mixed up. Without looking, what is the fewest socks you must pull out to be 100% sure you have a matching pair?',
    },
    visual: {
      type: 'story-card',
      scene: 'socks-drawer',
    },
    options: [2, 3, 4, 7],
    answer: 3,
    unit: { fa: 'جوراب', en: 'socks' },
    hints: [
      { fa: 'اگر ۲ تا برداری، ممکن است یکی آبی و یکی سفید دربیاید.', en: 'If you grab 2, you could be unlucky and get 1 blue and 1 white.' },
      { fa: 'جوراب سوم چه آبی باشد چه سفید، حتماً با یکی از دو تای اول جفت می‌شود!', en: 'Whether the 3rd sock is blue or white, it MUST match one of your first two!' },
    ],
    explanation: {
      fa: 'بدترین حالت این است که دوتای اول آبی و سفید باشند. جوراب سوم هر رنگی باشد، حتماً یک جفت کامل می‌سازد! پس فقط ۳ جوراب کافی است.',
      en: 'Worst case, your first 2 are blue and white. The 3rd sock is guaranteed to match one of them! Only 3 needed.',
    },
  },
  {
    id: 't6-7',
    tier: 6,
    skill: 'eagle_eye',
    title: { fa: 'هرم مکعب‌های سه‌طبقه', en: '3-Layer Cube Pyramid' },
    prompt: { fa: 'این هرم سه‌طبقه در کل از چند مکعب ساخته شده؟ (مکعب‌های پنهان را فراموش نکن!)', en: 'How many cubes total build this 3-layer pyramid? (Count the hidden ones underneath!)' },
    visual: {
      type: 'counting-shape',
      scene: 'cubes-stairs-10',
    },
    options: [6, 8, 9, 10],
    answer: 10,
    unit: { fa: 'مکعب', en: 'cubes' },
    hints: [
      { fa: 'طبقه به طبقه از بالا بشمار: طبقه بالا = ۱، طبقه وسط = ۳...', en: 'Count layer by layer from the top: top = 1, middle = 3...' },
      { fa: 'طبقه پایین ۶ مکعب دارد (۳+۲+۱). پس ۱ + ۳ + ۶ = ؟', en: 'Bottom layer has 6 cubes (3+2+1). So 1 + 3 + 6 = ?' },
    ],
    explanation: {
      fa: 'طبقه بالا: ۱ مکعب، طبقه وسط: ۳ مکعب، طبقه پایین: ۶ مکعب. جمع کل: ۱ + ۳ + ۶ = ۱۰ مکعب!',
      en: 'Top layer: 1, middle layer: 3, bottom layer: 6. Total: 1 + 3 + 6 = 10 cubes!',
    },
  },
  {
    id: 't6-8',
    tier: 6,
    skill: 'everyday',
    title: { fa: 'دست‌دادن ۵ دوست قدیمی', en: '5 Old Friends at Tea' },
    prompt: {
      fa: '۵ دوست قدیمی دور میز چای جمع شده‌اند و هر کس دقیقاً یک بار با بقیه دست می‌دهد. در کل چند بار دست داده می‌شود؟',
      en: '5 old friends gather for tea and everyone shakes hands with everyone else once. How many handshakes in total?',
    },
    visual: {
      type: 'counting-shape',
      scene: 'handshakes-5',
    },
    options: [8, 10, 12, 20],
    answer: 10,
    unit: { fa: 'دست‌دادن', en: 'handshakes' },
    hints: [
      { fa: 'نفر اول با ۴ نفر دیگر دست می‌دهد. نفر دوم با ۳ نفرِ باقی‌مانده...', en: 'Person 1 shakes 4 hands. Person 2 shakes 3 new hands...' },
      { fa: 'همه را جمع بزن: ۴ + ۳ + ۲ + ۱ = ؟', en: 'Add them up: 4 + 3 + 2 + 1 = ?' },
    ],
    explanation: {
      fa: 'نفر اول ۴ بار، نفر دوم ۳ بار جدید، نفر سوم ۲ بار جدید، نفر چهارم ۱ بار جدید: ۴ + ۳ + ۲ + ۱ = ۱۰ بار!',
      en: 'Person 1: 4 shakes, Person 2: 3 new, Person 3: 2 new, Person 4: 1 new → 4 + 3 + 2 + 1 = 10!',
    },
  },
];
