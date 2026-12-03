// Work-budgeted integration over make.fun's public MIT/Apache-2.0 solver.
// Modified for this candidate: no clock reads; bounded search; format-only fallback.
// No network, external dependency, signing or account access.
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { gridText, readPuzzle } from './puzzle.mjs';
import { search } from './nonogram.mjs';

const input = process.env.MAKEFUN_INPUT_DIR ?? '/input';
const output = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(output, { recursive: true });
for (const id of readdirSync(input).sort()) {
  const puzzle = readPuzzle(readFileSync(join(input, id, 'puzzle.txt'), 'utf8'));
  const side = Math.max(puzzle.width, puzzle.height);
  const budget = side <= 30 ? 120000 : side <= 50 ? 300000 : 15000;
  const result = search(puzzle, { limit: 1, budget, probing: true });
  // A fallback preserves the answer format; it is not claimed to solve the puzzle.
  const grid = result.solutions[0] ?? new Int8Array(puzzle.width * puzzle.height);
  mkdirSync(join(output, id), { recursive: true });
  writeFileSync(join(output, id, 'solution.txt'), gridText(puzzle, grid));
}
