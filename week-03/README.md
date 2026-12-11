# Week 03 – React (Batch 1)

- **Course:** Full Stack Development with MERN
- **DigiSkills Module:** Week 3
- **Lesson Range:** 55–61 (Batch 1 of 4)
- **Status:** Batch 1 done (11 Dec 2026)

## Topics Covered

- React overview (Lesson 55)
- React vs Vanilla JS (Lesson 56)
- Project setup, parts 1–2 (Lessons 57–58)
- Project structure (Lesson 59)
- Tailwind CSS in React (Lesson 60)
- JSX basics, part 1 (Lesson 61)

## Practice Work

- **react-intro-app** — real Vite + React 19 project with Tailwind CSS v4:
  - `src/App.jsx` — root component composing the page
  - `src/components/Header.jsx` — header component (props: title, subtitle)
  - `src/components/JsxDemo.jsx` — JSX demo: expressions in `{}`, conditional
    rendering (ternary), list rendering with `map()` and `key`
  - `src/components/TopicCard.jsx` — one card per Batch 1 lesson topic (props)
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

## Notes

- No state, forms, or routing in this batch on purpose — state basics,
  forms, `useEffect`, API, Router, and Context come in Batches 2–4
  (Lessons 62–81).
- Later batches extend this same `react-intro-app` (new components/pages),
  keeping one React project for the whole of Week 3.
