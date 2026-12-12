# Week 03 – React (Batches 1–2)

- **Course:** Full Stack Development with MERN
- **DigiSkills Module:** Week 3
- **Lesson Range:** 55–68 (Batches 1–2 of 4)
- **Status:** Batch 1 done (11 Dec 2026), Batch 2 done (12 Dec 2026) — Week 3 at 14/27

## Topics Covered

- React overview (Lesson 55)
- React vs Vanilla JS (Lesson 56)
- Project setup, parts 1–2 (Lessons 57–58)
- Project structure (Lesson 59)
- Tailwind CSS in React (Lesson 60)
- JSX basics, part 1 (Lesson 61)
- JSX Syntax Part 2 (Lesson 62)
- Components Basics (Lesson 63)
- Props Part 1 (Lesson 64)
- Props Part 2 (Lesson 65)
- State Basics (Lesson 66)
- State with Objects (Lesson 67)
- State Lifting (Lesson 68)

## Practice Work

- **react-intro-app** — real Vite + React 19 project with Tailwind CSS v4:
  - `src/App.jsx` — root component composing the page
  - `src/components/Header.jsx` — header component (props: title, subtitle)
  - `src/components/JsxDemo.jsx` — JSX demo: expressions in `{}`, conditional
    rendering (ternary), list rendering with `map()` and `key`
  - `src/components/TopicCard.jsx` — one card per lesson topic (props)
  - `src/components/JsxAdvanced.jsx` — Batch 2: fragments, inline style objects (Lesson 62)
  - `src/components/Counter.jsx` — Batch 2: props (label/step, defaults) + useState counter (Lessons 63–66)
  - `src/components/StudentProfile.jsx` — Batch 2: props + object state with spread updates (Lesson 67)
  - `src/components/LiftedState.jsx` — Batch 2: state lifted to parent, display/buttons as children (Lesson 68)
  - `src/main.jsx` — renders `App` into `#root` (Vite scaffold, unchanged)
  - `src/index.css` — Tailwind import; `vite.config.js` — React + Tailwind plugins

## How to run

```bash
cd react-intro-app
npm install   # once, after checkout
npm run dev   # dev server with hot reload (http://localhost:5173)
npm run build # production build into dist/
npm run lint  # oxlint — 0 warnings, 0 errors
```

## Verification (11 Dec 2026)

- `npm install` — 24 packages, then Tailwind (`tailwindcss` + `@tailwindcss/vite`).
- `npm run build` — **passed** (vite v8.4.2, 19 modules, built in 277 ms;
  CSS 12.30 kB includes compiled Tailwind utilities).
- `npm run lint` — **0 warnings, 0 errors**.
- Dev server smoke test — `npm run dev` served index (HTTP 200) and
  `src/main.jsx` transformed without errors.
- `node_modules/` and `dist/` are git-ignored (scaffold `.gitignore`) —
  only source files are committed.

## Verification — Batch 2 (12 Dec 2026)

- Lessons 62–68 played in the LMS (muted, 2x), each confirmed green after
  calendar reload; Week 3 now 14/27 green (55–68).
- `npm run build` — **passed** (22 modules before LiftedState; rebuilt after).
- `npm run lint` (oxlint) — **0 warnings, 0 errors**.
- Quiz No. 1 / Exercise No. 1 checked 12 Dec: LMS says "No quiz exists for
  this course." and "No exercise exists for this course." — neither open yet.

## Notes

- No state, forms, or routing in this batch on purpose — state basics,
  forms, `useEffect`, API, Router, and Context come in Batches 2–4
  (Lessons 62–81).
- Later batches extend this same `react-intro-app` (new components/pages),
  keeping one React project for the whole of Week 3.
