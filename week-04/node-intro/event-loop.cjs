// Lesson 102 Event Loop: Node runs JS on ONE thread. Synchronous code
// runs first (call stack). Then microtasks (process.nextTick queue,
// then Promise jobs), then macrotasks from the event-loop phases
// (setTimeout = timers, setImmediate = check). At the top level the
// setTimeout(0) vs setImmediate order is NOT guaranteed — both are
// simply "after microtasks", which is what this script asserts.
// (.cjs on purpose: in an ES module's top level, Promise jobs can run
// before nextTick callbacks; CommonJS shows the classic order.)
// Run: node event-loop.cjs — prints the order and self-checks it.
const assert = require('node:assert/strict')

const order = []
const record = (label) => order.push(label)

record('sync start')
setTimeout(() => record('setTimeout (timers)'), 0)
setImmediate(() => record('setImmediate (check)'))
process.nextTick(() => record('process.nextTick (microtask)'))
Promise.resolve().then(() => record('Promise.then (microtask)'))
record('sync end')

setTimeout(() => {
  console.log(order.join('\n'))
  assert.deepEqual(order.slice(0, 4), [
    'sync start',
    'sync end',
    'process.nextTick (microtask)',
    'Promise.then (microtask)',
  ])
  assert.deepEqual(new Set(order.slice(4)), new Set([
    'setTimeout (timers)',
    'setImmediate (check)',
  ]))
  console.log('event-loop order check: passed')
}, 20)
