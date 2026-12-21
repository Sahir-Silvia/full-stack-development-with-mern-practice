# Week 04 — Full Stack Development with MERN

Lesson range: **Lessons 82-108** (Week 4, Exercise week).
Batch 1 done: **Lessons 82-88** (15 Dec 2026). Batch 2 done: **Lessons 89-95** (17 Dec 2026). Batch 3 done: **Lessons 96-102** (19 Dec 2026). Batch 4 done: **Lessons 103-108** (21 Dec 2026) — **Week 4 COMPLETE 27/27**.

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

## Batch 3 — Lessons 96-102 (19 Dec 2026)

| Lesson | Topic | Practice |
|---|---|---|
| 96 | Reducers | Pure reducers in `blogSlice.js` (Immer drafts) + `toggleShowBookmarksOnly`; `extraReducers` for thunk lifecycle |
| 97 | Redux Hooks | `src/store/hooks.js` — `useAppDispatch` / `useAppSelector`, used throughout `App.jsx` |
| 98 | Async Logic & Middleware | `createAsyncThunk` `fetchPosts` (pending/fulfilled/rejected, simulated API) + custom `loggerMiddleware` in `src/store/loggerMiddleware.js` |
| 99 | Advanced Redux Patterns | Memoized multi-input selectors `selectBookmarkedPosts` / `selectBlogStats`, selector factory `makeSelectPostById` — derived data computed, not stored |
| 100 | Project: Redux Integration | Blog UI fully on Redux: Refresh posts (async, loading/error states), Bookmarked-only filter, stats bar |
| 101 | Node.js Introduction | `node-intro/hello-node.mjs` — `node:os`/`node:path`/`node:process` built-ins |
| 102 | Event Loop | `node-intro/event-loop.cjs` — sync → nextTick/Promise microtasks → setTimeout/setImmediate, order asserted |

## Verification (19 Dec 2026)

- `node src/features/blog/blogSlice.test.mjs` — **all passed** (Batch 2 reducer tests + Batch 3: thunk lifecycle, likes merge, bookmarked-only selector, stats, selector factory, real store + middleware action log).
- `npm run lint` (oxlint) — **0 warnings, 0 errors** (12 files).
- `npm run build` — **passed** (vite v8.4.3, 31 modules).
- `node node-intro/hello-node.mjs` + `node node-intro/event-loop.cjs` — ran, event-loop order check **passed**.

## Batch 4 — Lessons 103-108 (21 Dec 2026) — Week 4 COMPLETE 27/27

| Lesson | Topic | Practice |
|---|---|---|
| 103 | Node.js Modules Part 1 | `node-express/src/math.js` — local CommonJS module |
| 104 | Node.js Modules Part 2 | `node-express/src/greeter.js` (`exports.*`) + `src/esm-demo.mjs` (ES modules) |
| 105 | npm Basics | `node-express/package.json` — dependencies + start/dev/test scripts |
| 106 | Express Setup | `node-express/src/app.js` + `src/server.js` (PORT env, default 3000) |
| 107 | Express Middleware Basics | `node-express/src/middleware.js` — logger, api-key route guard, error handler |
| 108 | Built-in Middleware | `express.json()` / `express.urlencoded()` / `express.static()` (`public/index.html`) |

## Verification (21 Dec 2026)

- `npm install` — OK (65 packages, express ^5.3.0).
- `npm test` — **8/8 passed** (modules, logger header, marks, JSON/form bodies, static, api-key block/allow, error handler + 404).
- `node src/esm-demo.mjs` — ran, `doubled(21) = 42`.
