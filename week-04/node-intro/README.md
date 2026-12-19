# Node.js Intro — FSD404 Week 4 Batch 3 (Lessons 101-102)

- `hello-node.mjs` (Lesson 101 Node.js Introduction) — built-in
  modules `node:os` / `node:path` / `node:process`, argv, cwd.
- `event-loop.cjs` (Lesson 102 Event Loop) — sync code, then
  `process.nextTick` + Promise microtasks, then `setTimeout` /
  `setImmediate` macrotasks; asserts the exact execution order.

Run:

```bash
node hello-node.mjs
node event-loop.cjs
```
