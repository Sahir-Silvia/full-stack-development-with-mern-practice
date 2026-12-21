// Lesson 104 — Node.js Modules Part 2: named exports via exports.*,
// plus a module that itself requires another local module.
const { average } = require('./math');

exports.greet = function greet(name = 'Student') {
  return `Assalam-o-Alaikum, ${name}!`;
};

exports.marksSummary = function marksSummary(marks) {
  const avg = average(marks);
  return { count: marks.length, average: avg, grade: avg >= 80 ? 'A' : avg >= 60 ? 'B' : 'C' };
};
