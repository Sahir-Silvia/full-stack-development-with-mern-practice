// Lesson 104 — ES modules (.mjs): import/export syntax, and importing a
// CommonJS module from ESM (default import = module.exports).
import math from './math.js';

export const doubled = (n) => math.add(n, n);

if (import.meta.url === `file://${process.argv[1]}`) {
  console.log('ESM demo: doubled(21) =', doubled(21));
}
