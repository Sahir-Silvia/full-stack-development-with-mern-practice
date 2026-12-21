// Lesson 103 — Node.js Modules Part 1: a local CommonJS module.
// Exported with module.exports, imported elsewhere with require().
function add(a, b) {
  return a + b;
}

function average(numbers) {
  if (!Array.isArray(numbers) || numbers.length === 0) return 0;
  return numbers.reduce((sum, n) => sum + n, 0) / numbers.length;
}

module.exports = { add, average };
