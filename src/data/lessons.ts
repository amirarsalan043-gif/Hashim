import type { MiniLesson } from '../types/game';

export const LESSONS: MiniLesson[] = [
  {
    id: 'lesson-equal-groups',
    tier: 1,
    skill: 'picture_eq',
    title: {
      fa: 'راز تقسیم برابر',
      en: 'The Equal-Share Trick',
    },
    subtitle: {
      fa: 'چطور ارزش یک شکل را بدون ریاضی سخت پیدا کنیم؟',
      en: 'How to find a picture’s value without hard math',
    },
    duration: { fa: '۱ دقیقه', en: '1 min' },
    steps: [
      {
        heading: { fa: '۱. شکل‌های یکسان = سهم‌های مساوی', en: '1. Same picture = Equal shares' },
        body: {
          fa: 'بابا جان! هر وقت چند شکلِ دقیقاً شبیه هم با هم جمع شوند، یعنی مبلغ کل را باید به صورت مساوی بینشان تقسیم کرد.',
          en: 'Whenever identical pictures are added together, simply split the total equally among them.',
        },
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
                { kind: 'num', value: 15 },
              ],
            },
          ],
          note: { fa: 'سه استکان چای یکسان جمعاً ۱۵ شده', en: '3 identical teacups add up to 15' },
        },
      },
      {
        heading: { fa: '۲. سهم هر یکی چقدر است؟', en: '2. What is one share?' },
        body: {
          fa: 'چه عددی را ۳ بار با خودش جمع کنیم که شود ۱۵؟ بله! ۵ + ۵ + ۵ = ۱۵. پس هر استکان چای مساوی ۵ است!',
          en: 'Which number added 3 times makes 15? Yes! 5 + 5 + 5 = 15. So each teacup equals 5!',
        },
        visual: {
          type: 'picture-equation',
          rows: [
            {
              highlight: true,
              tokens: [
                { kind: 'item', item: 'teacup' },
                { kind: 'op', symbol: '=' },
                { kind: 'num', value: 5 },
              ],
            },
          ],
        },
        tip: {
          fa: 'نکته امیر: لازم نیست فرمول بلد باشی؛ فقط عدد کل را برابر تقسیم کن!',
          en: "Amir's tip: No formulas needed — just share the total equally!",
        },
      },
    ],
    practice: {
      prompt: {
        fa: 'حالا تو امتحان کن بابا جان! هر سیب چند است؟',
        en: 'Now you try! How much is one apple?',
      },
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
              { kind: 'num', value: 12 },
            ],
          },
          {
            highlight: true,
            tokens: [
              { kind: 'item', item: 'apple' },
              { kind: 'op', symbol: '=' },
              { kind: 'unknown' },
            ],
          },
        ],
      },
      options: [3, 4, 5, 6],
      answer: 4,
      successText: {
        fa: 'آفرین! ۴ + ۴ + ۴ = ۱۲. یاد گرفتی!',
        en: 'Spot on! 4 + 4 + 4 = 12. You got it!',
      },
      tryAgainText: {
        fa: 'تقریباً! عددی را انتخاب کن که ۳ بار جمعش شود ۱۲.',
        en: 'Almost! Pick the number that adds up 3 times to make 12.',
      },
    },
  },

  {
    id: 'lesson-swap-solve',
    tier: 2,
    skill: 'picture_eq',
    title: {
      fa: 'راز جایگزینی هوشمند',
      en: 'The Swap-and-Solve Trick',
    },
    subtitle: {
      fa: 'عدد ردیف اول را ببر داخل ردیف دوم بگذار!',
      en: 'Drop what you found in Row 1 right into Row 2!',
    },
    duration: { fa: '۱ دقیقه', en: '1 min' },
    steps: [
      {
        heading: { fa: '۱. از ردیف آسان‌تر شروع کن', en: '1. Start with the easy row' },
        body: {
          fa: 'در ردیف اول دو انار برابر ۱۴ است، پس هر انار می‌شود ۷.',
          en: 'In Row 1, two pomegranates equal 14 — so each pomegranate is 7.',
        },
        visual: {
          type: 'picture-equation',
          rows: [
            {
              tokens: [
                { kind: 'item', item: 'pomegranate' },
                { kind: 'op', symbol: '+' },
                { kind: 'item', item: 'pomegranate' },
                { kind: 'op', symbol: '=' },
                { kind: 'num', value: 14 },
              ],
            },
            {
              tokens: [
                { kind: 'item', item: 'pomegranate' },
                { kind: 'op', symbol: '+' },
                { kind: 'item', item: 'orange' },
                { kind: 'op', symbol: '=' },
                { kind: 'num', value: 12 },
              ],
            },
          ],
        },
      },
      {
        heading: { fa: '۲. جای شکل، عددش را بگذار', en: '2. Swap the picture for its number' },
        body: {
          fa: 'حالا در ردیف دوم به جای انار عدد ۷ بگذار: ۷ + پرتقال = ۱۲. چه عددی با ۷ می‌شود ۱۲؟ دقیقاً ۵!',
          en: 'Now swap the pomegranate for 7 in Row 2: 7 + orange = 12. What plus 7 makes 12? Exactly 5!',
        },
        visual: {
          type: 'picture-equation',
          rows: [
            {
              highlight: true,
              tokens: [
                { kind: 'num', value: 7 },
                { kind: 'op', symbol: '+' },
                { kind: 'item', item: 'orange' },
                { kind: 'op', symbol: '=' },
                { kind: 'num', value: 12 },
              ],
            },
          ],
        },
        tip: {
          fa: 'نکته امیر: همیشه ردیفی را اول حل کن که فقط یک نوع شکل دارد!',
          en: "Amir's tip: Always solve the row with only one type of picture first!",
        },
      },
    ],
    practice: {
      prompt: {
        fa: 'امتحان کن! ارزش پرتقال چقدر است؟',
        en: 'Give it a try! What is the orange worth?',
      },
      visual: {
        type: 'picture-equation',
        rows: [
          {
            tokens: [
              { kind: 'item', item: 'apple' },
              { kind: 'op', symbol: '+' },
              { kind: 'item', item: 'apple' },
              { kind: 'op', symbol: '=' },
              { kind: 'num', value: 10 },
            ],
          },
          {
            highlight: true,
            tokens: [
              { kind: 'item', item: 'apple' },
              { kind: 'op', symbol: '+' },
              { kind: 'item', item: 'orange' },
              { kind: 'op', symbol: '=' },
              { kind: 'num', value: 13 },
            ],
          },
        ],
      },
      options: [6, 7, 8, 9],
      answer: 8,
      successText: {
        fa: 'عالی بود! سیب = ۵، پس ۵ + ۸ = ۱۳!',
        en: 'Brilliant! Apple = 5, so 5 + 8 = 13!',
      },
      tryAgainText: {
        fa: 'اول سیب را پیدا کن (۱۰ تقسیم بر ۲ می‌شود ۵)، بعد ببین ۵ با چه عددی می‌شود ۱۳.',
        en: 'Find the apple first (half of 10 is 5), then see what adds to 5 to make 13.',
      },
    },
  },

  {
    id: 'lesson-balance-cancel',
    tier: 3,
    skill: 'balance',
    title: {
      fa: 'راز ترازوی برابر',
      en: 'The Balance Scale Secret',
    },
    subtitle: {
      fa: 'اگر چیز یکسانی را از دو کفه برداری، ترازو برابر می‌ماند!',
      en: 'Take the same thing off both pans — it stays balanced!',
    },
    duration: { fa: '۱ دقیقه', en: '1 min' },
    steps: [
      {
        heading: { fa: '۱. شکل تکراری را از هر دو طرف بردار', en: '1. Remove matching items from both sides' },
        body: {
          fa: 'ببین! یک سیب سمت چپ است و یک سیب سمت راست. اگر هر دو سیب را همزمان برداریم، ترازو هنوز کاملاً تراز است!',
          en: 'Look! There is one apple on the left and one on the right. Lift both off at once, and the scale stays level!',
        },
        visual: {
          type: 'balance-scale',
          scales: [
            {
              left: [{ item: 'apple' }, { item: 'walnut' }],
              right: [{ item: 'apple' }, { num: 6 }],
            },
            {
              highlight: true,
              left: [{ item: 'walnut' }],
              right: [{ num: 6 }],
            },
          ],
        },
      },
      {
        heading: { fa: '۲. تعویض در ترازوهای دو مرحله‌ای', en: '2. Trade items between two scales' },
        body: {
          fa: 'اگر یک هندوانه هم‌وزن ۲ سیب است، هر جا یک هندوانه دیدی می‌توانی جایش ۲ سیب بگذاری!',
          en: 'If 1 watermelon balances 2 apples, anywhere you see a watermelon you can swap it for 2 apples!',
        },
        visual: {
          type: 'balance-scale',
          scales: [
            {
              left: [{ item: 'watermelon' }],
              right: [{ item: 'apple', count: 2 }],
            },
          ],
        },
        tip: {
          fa: 'نکته امیر: ترازو مثل بازار است؛ دو چیز هم‌وزن همیشه قابل تعویض‌اند!',
          en: "Amir's tip: A scale is like a fair trade — equal weights can always be swapped!",
        },
      },
    ],
    practice: {
      prompt: {
        fa: 'اگر سیب‌ها را از دو کفه برداریم، گردو هم‌وزن چه عددی است؟',
        en: 'Lift one apple off both pans — what does the walnut weigh?',
      },
      visual: {
        type: 'balance-scale',
        scales: [
          {
            highlight: true,
            left: [{ item: 'apple' }, { item: 'walnut' }],
            right: [{ item: 'apple' }, { num: 9 }],
          },
        ],
      },
      options: [7, 8, 9, 10],
      answer: 9,
      successText: {
        fa: 'درست زدی! هر دو سیب خط می‌خورند و گردو برابر ۹ می‌ماند!',
        en: 'Nailed it! Both apples cancel out, leaving walnut = 9!',
      },
      tryAgainText: {
        fa: 'سیب چپ و سیب راست را نادیده بگیر — سمت راست فقط چه عددی می‌ماند؟',
        en: 'Ignore the apple on both sides — what number is left on the right?',
      },
    },
  },

  {
    id: 'lesson-spot-jumps',
    tier: 3,
    skill: 'patterns',
    title: {
      fa: 'راز پیدا کردن پرش‌ها',
      en: 'Spot the Hidden Jump',
    },
    subtitle: {
      fa: 'به فاصله بین هر دو عدد کنار هم نگاه کن!',
      en: 'Look at the gap between neighboring numbers!',
    },
    duration: { fa: '۱ دقیقه', en: '1 min' },
    steps: [
      {
        heading: { fa: '۱. فاصله‌ها را روی فلش بنویس', en: '1. Check the jump on each arrow' },
        body: {
          fa: 'گاهی عددها هر بار یک اندازه ثابت زیاد نمی‌شوند، بلکه خودِ پرش‌ها یک ریتم قشنگ دارند! مثلاً اینجا پرش‌ها +۲، +۳، +۴ است.',
          en: 'Sometimes the jumps themselves grow in a neat rhythm! Look here: the jumps go +2, +3, +4.',
        },
        visual: {
          type: 'sequence',
          items: [
            { kind: 'number', value: 2 },
            { kind: 'number', value: 4 },
            { kind: 'number', value: 7 },
            { kind: 'number', value: 11 },
            { kind: 'number', value: '?' },
          ],
          showJumps: ['+2', '+3', '+4', '+5'],
          note: { fa: 'پرش بعدی +۵ است، پس ۱۱ + ۵ = ۱۶!', en: 'Next jump is +5, so 11 + 5 = 16!' },
        },
      },
    ],
    practice: {
      prompt: {
        fa: 'پرش‌ها را ببین: +۳، +۴، +۵... عدد بعدی چیست؟',
        en: 'Follow the jumps: +3, +4, +5... What comes next?',
      },
      visual: {
        type: 'sequence',
        items: [
          { kind: 'number', value: 3 },
          { kind: 'number', value: 6 },
          { kind: 'number', value: 10 },
          { kind: 'number', value: 15 },
          { kind: 'number', value: '?' },
        ],
        showJumps: ['+3', '+4', '+5', '?'],
      },
      options: [19, 20, 21, 22],
      answer: 21,
      successText: {
        fa: 'احسنت! پرش بعدی +۶ است، پس ۱۵ + ۶ = ۲۱!',
        en: 'Spot on! Next jump is +6, so 15 + 6 = 21!',
      },
      tryAgainText: {
        fa: 'پرش‌ها یکی یکی زیاد می‌شوند: ۳، ۴، ۵، پس بعدی ۶ است. ۱۵ + ۶ چند می‌شود؟',
        en: 'The jumps grow by 1 each time: 3, 4, 5, so next is +6. What is 15 + 6?',
      },
    },
  },

  {
    id: 'lesson-multiply-first',
    tier: 4,
    skill: 'picture_eq',
    title: {
      fa: 'قانون طلایی: اول ضرب، بعد جمع!',
      en: 'Golden Rule: Multiply Before Add!',
    },
    subtitle: {
      fa: 'مهم‌ترین راز معماهای تصویری معروف!',
      en: 'The #1 secret of famous picture puzzles!',
    },
    duration: { fa: '۱ دقیقه', en: '1 min' },
    steps: [
      {
        heading: { fa: '۱. علامت ضرب (×) اولویت دارد!', en: '1. Multiplication (×) always goes first!' },
        body: {
          fa: 'خیلی‌ها در این دام می‌افتند! وقتی در یک خط هم «+» هست و هم «×»، اول قسمت ضرب را حساب کن و بعد با عدد اول جمع کن.',
          en: 'Almost everyone falls into this trap! When a row has both + and ×, ALWAYS do the × part first, then add.',
        },
        visual: {
          type: 'picture-equation',
          rows: [
            {
              tokens: [
                { kind: 'num', value: 2 },
                { kind: 'op', symbol: '+' },
                { kind: 'num', value: 3 },
                { kind: 'op', symbol: '×' },
                { kind: 'num', value: 4 },
                { kind: 'op', symbol: '=' },
                { kind: 'num', value: 14 },
              ],
              highlight: true,
            },
          ],
          note: {
            fa: 'اول ۳ × ۴ = ۱۲، بعد ۲ + ۱۲ = ۱۴ (نه ۲۰!)',
            en: 'First 3 × 4 = 12, then 2 + 12 = 14 (NOT 20!)',
          },
        },
        tip: {
          fa: 'نکته امیر: به علامت‌های خط آخر خیلی دقت کن — گاهی وسطش «×» قایم کرده‌اند!',
          en: "Amir's tip: Always check the signs on the last row — a × sign is often hiding there!",
        },
      },
    ],
    practice: {
      prompt: {
        fa: 'یادت باشد: اول ضرب، بعد جمع! جواب این چیست؟',
        en: 'Remember: multiply first, then add! What is the answer?',
      },
      visual: {
        type: 'picture-equation',
        rows: [
          {
            highlight: true,
            tokens: [
              { kind: 'num', value: 3 },
              { kind: 'op', symbol: '+' },
              { kind: 'num', value: 2 },
              { kind: 'op', symbol: '×' },
              { kind: 'num', value: 5 },
              { kind: 'op', symbol: '=' },
              { kind: 'unknown' },
            ],
          },
        ],
      },
      options: [13, 25, 15, 10],
      answer: 13,
      successText: {
        fa: 'محشره بابا! ۲ × ۵ = ۱۰، بعد ۳ + ۱۰ = ۱۳!',
        en: 'Awesome! 2 × 5 = 10, then 3 + 10 = 13!',
      },
      tryAgainText: {
        fa: 'عجله نکن! اول ۲ × ۵ را حساب کن (می‌شود ۱۰)، بعد ۳ را به آن اضافه کن.',
        en: 'No rush! First do 2 × 5 = 10, then add 3 to it.',
      },
    },
  },

  {
    id: 'lesson-eagle-eyes',
    tier: 4,
    skill: 'eagle_eye',
    title: {
      fa: 'چشم تیزبین! مراقب جزئیات باش',
      en: 'Eagle Eyes: Spot the Tiny Change!',
    },
    subtitle: {
      fa: 'معماهای تصویری در خط آخر یک ریزه‌کاری پنهان دارند!',
      en: 'Picture puzzles love sneaking a tiny change into the last row!',
    },
    duration: { fa: '۱ دقیقه', en: '1 min' },
    steps: [
      {
        heading: { fa: '۱. قبل از حساب کردن، تصویر را دقیق نگاه کن', en: '1. Inspect the pictures before calculating' },
        body: {
          fa: 'در خط آخر ممکن است به جای یک جفت کفش فقط «یک لنگه کفش» باشد، یا به جای ۴ موز فقط «۳ موز»، یا عقربه ساعت روی ۲ باشد نه ۳!',
          en: 'On the last row, a pair of shoes might become a SINGLE shoe, 4 bananas might become 3, or a clock might point to 2 instead of 3!',
        },
        visual: {
          type: 'eagle-compare',
          pairs: [
            {
              leftItem: 'shoe-pair',
              leftLabel: { fa: 'یک جفت کفش = ۱۰', en: 'Pair of shoes = 10' },
              rightItem: 'shoe-single',
              rightLabel: { fa: 'یک لنگه کفش = ۵', en: 'Single shoe = 5' },
            },
            {
              leftItem: 'bananas-4',
              leftLabel: { fa: '۴ عدد موز = ۴', en: '4 bananas = 4' },
              rightItem: 'bananas-3',
              rightLabel: { fa: '۳ عدد موز = ۳', en: '3 bananas = 3' },
            },
            {
              leftItem: 'clock-3',
              leftLabel: { fa: 'ساعت ۳ = ۳', en: 'Clock at 3 = 3' },
              rightItem: 'clock-2',
              rightLabel: { fa: 'ساعت ۲ = ۲', en: 'Clock at 2 = 2' },
            },
          ],
        },
        tip: {
          fa: 'نکته امیر: هر وقت به مرحله ۴ به بعد رسیدی، مثل یک کارآگاه به جزئیات خط آخر زل بزن!',
          en: "Amir's tip: From Level 4 onward, inspect the final row like a detective!",
        },
      },
    ],
    practice: {
      prompt: {
        fa: 'اگر یک جفت کفش مساوی ۱۰ باشد، یک لنگه کفش + ۳ چند می‌شود؟',
        en: 'If a pair of shoes is 10, what is ONE single shoe + 3?',
      },
      visual: {
        type: 'picture-equation',
        rows: [
          {
            tokens: [
              { kind: 'item', item: 'shoe-pair' },
              { kind: 'op', symbol: '=' },
              { kind: 'num', value: 10 },
            ],
          },
          {
            highlight: true,
            tokens: [
              { kind: 'item', item: 'shoe-single' },
              { kind: 'op', symbol: '+' },
              { kind: 'num', value: 3 },
              { kind: 'op', symbol: '=' },
              { kind: 'unknown' },
            ],
          },
        ],
      },
      options: [7, 8, 13, 5],
      answer: 8,
      successText: {
        fa: 'چه چشمان تیزبینی! یک لنگه کفش نصف ۱۰ یعنی ۵ است، و ۵ + ۳ = ۸!',
        en: 'What eagle eyes! Half of 10 is 5, and 5 + 3 = 8!',
      },
      tryAgainText: {
        fa: 'خوب نگاه کن: در خط دوم فقط یک لنگه کفش هست (نصف ۱۰ = ۵)!',
        en: 'Look closely: Row 2 has only ONE shoe (half of 10 is 5)!',
      },
    },
  },

  {
    id: 'lesson-pyramids-grids',
    tier: 5,
    skill: 'patterns',
    title: {
      fa: 'راز هرم و جدول جادویی',
      en: 'Pyramid & Magic Grid Trick',
    },
    subtitle: {
      fa: 'از بالا به پایین هم می‌شود کم کرد!',
      en: 'You can work backwards by subtracting too!',
    },
    duration: { fa: '۱ دقیقه', en: '1 min' },
    steps: [
      {
        heading: { fa: '۱. هر آجر هرم = جمع دو آجر زیرش', en: '1. Each brick = sum of the 2 bricks below' },
        body: {
          fa: 'در هرم عددی، دو آجر پایینی با هم جمع می‌شوند تا آجر بالایی ساخته شود. پس اگر آجر بالایی و یکی از پایینی‌ها را داریم، کافیست کم کنیم!',
          en: 'In a number pyramid, two lower bricks add up to the brick above them. So if you have the top and one bottom brick, just subtract!',
        },
        visual: {
          type: 'pyramid',
          rows: [[15], [6, 9]],
          note: { fa: '۶ + ۹ = ۱۵، پس ۱۵ − ۶ = ۹', en: '6 + 9 = 15, so 15 − 6 = 9' },
        },
      },
      {
        heading: { fa: '۲. در جدول جادویی اول ردیف کامل را پیدا کن', en: '2. In a magic grid, find a full line first' },
        body: {
          fa: 'هر ردیف و ستون یک جمع برابر دارد. اول خطی را جمع بزن که هر سه عددش مشخص است تا جمع جادویی را بفهمی!',
          en: 'Every row and column shares the same magic total. Add up a complete row first to learn that total!',
        },
        visual: {
          type: 'magic-grid',
          targetSum: 15,
          grid: [
            [8, 1, 6],
            [3, 5, 7],
            [4, 9, '?'],
          ],
          note: { fa: 'ردیف پایین: ۴ + ۹ = ۱۳، پس برای ۱۵ عدد ۲ کم داریم!', en: 'Bottom row: 4 + 9 = 13, so we need 2 to reach 15!' },
        },
      },
    ],
    practice: {
      prompt: {
        fa: 'امتحان کن! چه عددی باید جای علامت سوال باشد؟',
        en: 'Try it! Which number belongs in the orange brick?',
      },
      visual: {
        type: 'pyramid',
        rows: [[14], [6, '?']],
      },
      options: [6, 7, 8, 9],
      answer: 8,
      successText: {
        fa: 'دقیقاً! ۶ + ۸ = ۱۴!',
        en: 'Exactly! 6 + 8 = 14!',
      },
      tryAgainText: {
        fa: 'از ۱۴ عدد ۶ را کم کن، یا ببین ۶ به اضافه چه عددی می‌شود ۱۴.',
        en: 'Subtract 6 from 14 — or ask: 6 plus what equals 14?',
      },
    },
  },

  {
    id: 'lesson-think-simple',
    tier: 6,
    skill: 'everyday',
    title: {
      fa: 'ساده فکر کن، نه سخت!',
      en: 'Think Simple, Not Hard!',
    },
    subtitle: {
      fa: 'دو راز طلایی برای معماهای روزمره و هوشی',
      en: 'Two golden shortcuts for everyday brain teasers',
    },
    duration: { fa: '۱ دقیقه', en: '1 min' },
    steps: [
      {
        heading: { fa: '۱. راز برش و فاصله (یکی کمتر!)', en: '1. Cuts & Gaps (Always one fewer!)' },
        body: {
          fa: 'برای اینکه یک چوب را به ۳ تکه کنی، فقط ۲ برش لازم است نه ۳ تا! بین ۵ تیرک چوبی هم فقط ۴ فاصله هست، نه ۵ تا.',
          en: 'To cut a log into 3 pieces, you only need 2 cuts, not 3! And between 5 fence posts there are only 4 gaps, not 5.',
        },
        visual: {
          type: 'counting-shape',
          scene: 'log-cuts-5',
        },
      },
      {
        heading: { fa: '۲. تفاوت سن هیچ‌وقت عوض نمی‌شود!', en: '2. Age differences NEVER change!' },
        body: {
          fa: 'اگر وقتی تو ۶ ساله بودی برادرت نصف سن تو (۳ ساله) بود، یعنی همیشه ۳ سال از تو کوچک‌تر است — پس در ۴۰ سالگی هم ۳ سال کوچک‌تر است (۳۷ ساله)!',
          en: 'If when you were 6 your brother was half your age (3), he is 3 years younger — and he will ALWAYS be 3 years younger!',
        },
        visual: {
          type: 'story-card',
          scene: 'brothers-age',
        },
        tip: {
          fa: 'نکته امیر: در معماهای روزمره، موضوع را در ذهن مجسم کن — همیشه جواب ساده‌تر از چیزی است که به نظر می‌رسد!',
          en: "Amir's tip: Picture the scene in real life — the answer is always simpler than it looks!",
        },
      },
    ],
    practice: {
      prompt: {
        fa: 'برای بریدن یک نان به ۴ تکه، چند بار چاقو بزنیم کافی است؟',
        en: 'How many knife cuts do you need to slice a loaf into 4 pieces?',
      },
      visual: {
        type: 'story-card',
        scene: 'apples-basket',
        statBadges: [
          { label: { fa: 'تعداد تکه‌ها', en: 'Target pieces' }, value: { fa: '۴ تکه', en: '4 pieces' } },
        ],
      },
      options: [2, 3, 4, 5],
      answer: 3,
      successText: {
        fa: 'آفرین استاد! همیشه تعداد برش‌ها یکی کمتر از تکه‌هاست: ۳ برش!',
        en: 'Well done! Cuts are always one fewer than pieces: 3 cuts!',
      },
      tryAgainText: {
        fa: 'با ۱ برش ۲ تکه می‌شود، با ۲ برش ۳ تکه... پس برای ۴ تکه چند برش؟',
        en: '1 cut makes 2 pieces, 2 cuts make 3 pieces... so how many for 4 pieces?',
      },
    },
  },
];
