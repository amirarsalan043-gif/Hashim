import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();

// Verify required public assets exist
const requiredAssets = [
  'public/manifest.webmanifest',
  'public/sw.js',
  'public/icons/icon-192.png',
  'public/icons/icon-512.png',
  'public/icons/apple-touch-icon.png',
  'public/amir/coach-welcome.jpg',
  'public/amir/coach-celebrate.jpg',
  'public/amir/coach-hint.jpg',
];

let errors = 0;
for (const rel of requiredAssets) {
  const full = path.join(root, rel);
  if (!fs.existsSync(full)) {
    console.error(`MISSING ASSET: ${rel}`);
    errors++;
  }
}

// Parse puzzle & lesson files for options/answer consistency
const puzzleFiles = ['src/data/puzzlesA.ts', 'src/data/puzzlesB.ts'];
let puzzleCount = 0;
const seenIds = new Set();

for (const file of puzzleFiles) {
  const content = fs.readFileSync(path.join(root, file), 'utf8');
  const blocks = content.split(/\n  \{\n    id: '/).slice(1);
  for (const block of blocks) {
    const id = block.split("'")[0];
    if (seenIds.has(id)) {
      console.error(`DUPLICATE PUZZLE ID: ${id}`);
      errors++;
    }
    seenIds.add(id);
    puzzleCount++;

    const optMatch = block.match(/options:\s*\[([^\]]+)\]/);
    const ansMatch = block.match(/answer:\s*(-?\d+)/);
    if (!optMatch || !ansMatch) {
      console.error(`INVALID PUZZLE STRUCTURE: ${id}`);
      errors++;
      continue;
    }
    const opts = optMatch[1].split(',').map((s) => Number(s.trim()));
    const ans = Number(ansMatch[1]);
    if (opts.length !== 4 || new Set(opts).size !== 4) {
      console.error(`PUZZLE ${id} MUST HAVE 4 UNIQUE OPTIONS, GOT:`, opts);
      errors++;
    }
    if (!opts.includes(ans)) {
      console.error(`PUZZLE ${id} ANSWER ${ans} NOT IN OPTIONS:`, opts);
      errors++;
    }
  }
}

// Check lessons
const lessonsSrc = fs.readFileSync(path.join(root, 'src/data/lessons.ts'), 'utf8');
const lessonBlocks = lessonsSrc.split(/\n  \{\n    id: '/).slice(1);
let lessonCount = 0;
for (const block of lessonBlocks) {
  const id = block.split("'")[0];
  lessonCount++;
  const optMatch = block.match(/options:\s*\[([^\]]+)\]/);
  const ansMatch = block.match(/answer:\s*(-?\d+)/);
  if (!optMatch || !ansMatch) {
    console.error(`INVALID LESSON PRACTICE: ${id}`);
    errors++;
    continue;
  }
  const opts = optMatch[1].split(',').map((s) => Number(s.trim()));
  const ans = Number(ansMatch[1]);
  if (opts.length !== 4 || new Set(opts).size !== 4 || !opts.includes(ans)) {
    console.error(`LESSON ${id} PRACTICE INVALID:`, { opts, ans });
    errors++;
  }
}

if (errors > 0) {
  console.error(`\nVerification FAILED with ${errors} error(s).`);
  process.exit(1);
}

console.log(`Verification PASSED! ${puzzleCount} puzzles, ${lessonCount} mini-lessons, and all ${requiredAssets.length} PWA/mascot assets verified.`);
