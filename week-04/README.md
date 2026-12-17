# Week 04 — Full Stack Development with MERN

Lesson range: **Lessons 82-108** (Week 4, Exercise week).
Batch 1 done: **Lessons 82-88** (15 Dec 2026). Batch 2 done: **Lessons 89-95** (17 Dec 2026) — Week 4 now 14/27. Batches 3-4 (96-108) pending.

## Batch 1 — Lessons 82-88 (15 Dec 2026)

| Lesson | Topic | Practice |
|---|---|---|
| 82 | React Custom Hooks Part 2 | `useLocalStorage` custom hook — bookmarks persist across reloads |
| 83 | useRef Hook | Search input focus on load + scroll reading panel into view |
| 84 | useMemo Hook | Filtered/sorted post list and featured post memoized |
| 85 | useCallback Hook | Stable select/bookmark handlers passed to cards |
| 86 | React.memo HOC | Memoized `BlogCard` component |
| 87-88 | Building a Blog UI Parts 1-2 | Full blog layout: header, featured post, search + category filter + sort, card grid, reading panel |

App: `blog-ui-app/` — Vite + React 19 + Tailwind CSS v4.

## How to run

```bash
cd blog-ui-app
npm install
npm run dev
```

## Verification (15 Dec 2026)

- `npm install` — OK (40 packages).
- `npm run build` — **passed** (vite v8.4.3, 20 modules; CSS 16.99 kB compiled Tailwind).
- `npm run lint` (oxlint) — **0 warnings, 0 errors** (7 files).
- Dev-server smoke test — HTTP 200.
- `node_modules/` and `dist/` are git-ignored, not tracked.

## Batch 2 — Lessons 89-95 (17 Dec 2026)

| Lesson | Topic | Practice |
|---|---|---|
| 89-90 | Project: Blog UI Parts 3-4 | Reading panel extended: Like button, bookmark toggle, comments list + add-comment form |
| 91 | State Management Overview | Shared blog state moved to a global store; comment form stays local `useState` |
| 92 | Context vs Redux | Redux chosen for shared, frequently-updated state (search/filter/bookmarks/likes/comments) |
| 93 | Redux Fundamentals | Single store, read-only state, pure reducers in `blogSlice.js` |
| 94 | Redux Setup | `@reduxjs/toolkit` + `react-redux`, `configureStore` in `src/store/store.js`, `<Provider>` in `main.jsx` |
| 95 | Actions & Action Creators | `createSlice` action creators: `setQuery`, `setCategory`, `setSort`, `selectPost`, `toggleBookmark`, `likePost`, `addComment`, `resetFilters` — dispatched from components |

Files: `blog-ui-app/src/store/store.js`, `blog-ui-app/src/features/blog/blogSlice.js` (+ `blogSlice.test.mjs`), `src/App.jsx` + `src/main.jsx` updated, `package.json` adds `@reduxjs/toolkit` + `react-redux`. Bookmarks still persist to localStorage (store subscription).

## Verification (17 Dec 2026)

- `node src/features/blog/blogSlice.test.mjs` — **all passed** (action creators, filters/reset, bookmark toggle, like, select, comment add + empty-comment rejection).
- `npm run lint` (oxlint) — **0 warnings, 0 errors** (10 files).
- `npm run build` — **passed** (vite v8.4.3, 29 modules).
