# Week 03 – React (Batches 1–4)

- **Course:** Full Stack Development with MERN
- **DigiSkills Module:** Week 3
- **Lesson Range:** 55–81 (Batches 1–4 of 4)
- **Status:** Batch 1 done (11 Dec 2026), Batch 2 done (12 Dec 2026), Batch 3 done (13 Dec 2026) — LMS Week 3 at 21/27. Batch 4 practice done 14 Dec 2026; LMS lessons 76–81 pending — LMS forced a mandatory password change on 14 Dec, which only the account holder can complete.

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
- Events in React (Lesson 69)
- Forms Part 1 (Lesson 70)
- Forms Part 2 (Lesson 71)
- Handling UI States in React (Lesson 72)
- useEffect Basics (Lesson 73)
- useEffect Use Cases (Lesson 74)
- API Integration in React (Lesson 75)
- React Router — setup & routes, navigation & links, dynamic routes & params (Lessons 76–78)
- Context API (Lesson 79)
- Reusable components (Lesson 80)
- Custom hooks (Lesson 81)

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
  - `src/components/EventsDemo.jsx` — Batch 3: onClick/onChange/onKeyDown handlers (Lesson 69)
  - `src/components/SignupForm.jsx` — Batch 3: controlled form, validation, inline errors (Lessons 70–71)
  - `src/components/UiStatesDemo.jsx` — Batch 3: loading/empty/error/success UI states (Lesson 72)
  - `src/components/EffectDemo.jsx` — Batch 3: useEffect timer/title/localStorage/fetch, cleanup (Lessons 73–74)
  - `src/components/ApiDemo.jsx` — Batch 3: fetch JSONPlaceholder users, loading/error/data (Lesson 75)
  - `src/components/ContextDemo.jsx` — Batch 4: theme from Context API, no props (Lesson 79)
  - `src/components/ReusableDemo.jsx` — Batch 4: Button/Card/Badge reused with variants (Lesson 80)
  - `src/components/CustomHooksDemo.jsx` — Batch 4: useLocalStorage/useToggle/useFetch (Lesson 81)
  - `src/components/ui/Button.jsx` / `Card.jsx` / `Badge.jsx` — Batch 4: reusable UI components (Lesson 80)
  - `src/context/theme-context.js` + `ThemeContext.jsx` — Batch 4: createContext + ThemeProvider (Lesson 79)
  - `src/hooks/useTheme.js` / `useLocalStorage.js` / `useToggle.js` / `useFetch.js` — Batch 4: custom hooks (Lesson 81)
  - `src/pages/Batch4Page.jsx` — Batch 4 route page (/batch4) with topic links (Lessons 76–78)
  - `src/pages/TopicDetailPage.jsx` — Batch 4: dynamic route /topics/:number, useParams + useNavigate (Lesson 78)
  - `src/pages/NotFoundPage.jsx` — Batch 4: catch-all * route, 404 page (Lesson 78)
  - `src/main.jsx` — renders `App` inside BrowserRouter + ThemeProvider (Batch 4)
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

## Verification — Batch 3 (13 Dec 2026)

- Lessons 69–75 played in the LMS (muted, 2x), each confirmed green after
  calendar reload; Week 3 now 21/27 green (55–75). Titles: 69 Events in
  React, 70 Forms Part 1, 71 Forms Part 2, 72 Handling UI States in React,
  73 useEffect Basics, 74 useEffect Use Cases, 75 API Integration in React.
- `npm run build` and `npm run lint` re-run after adding Batch 3 components
  (result recorded in PRACTICE-RECORD.md).
- Quiz No. 1 / Exercise No. 1 checked 13 Dec: LMS says "No quiz exists for
  this course." and "No exercise exists for this course." — neither open yet.

## Verification — Batch 4 (14 Dec 2026)

- Practice extended in the same react-intro-app: React Router
  (`react-router-dom` — BrowserRouter, Routes, NavLink, Link,
  useNavigate, useParams, dynamic `/topics/:number`, catch-all 404),
  Context API (ThemeProvider + useTheme), reusable components
  (ui/Button, ui/Card, ui/Badge), custom hooks (useLocalStorage,
  useToggle, useFetch, useTheme).
- `npm run build` — **passed** (vite v8.4.2, 48 modules).
- `npm run lint` (oxlint) — **0 warnings, 0 errors** (30 files).
- Dev server smoke test — `/`, `/batch4`, `/topics/79`, and an unknown
  route all returned HTTP 200 (SPA fallback; 404 page renders client-side).
- LMS lessons 76–81 + Quiz/Exercise check on 14 Dec: **blocked** — after
  sign-in the LMS redirected to a mandatory Change Password page
  ("You must change your password to access the account and proceed with
  your training."). No lessons were played and quiz/exercise pages could
  not be reached until the account holder changes the password.
