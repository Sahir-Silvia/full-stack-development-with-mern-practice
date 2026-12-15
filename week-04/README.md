# Week 04 — Full Stack Development with MERN

Lesson range: **Lessons 82-108** (Week 4, Exercise week).
Batch 1 done: **Lessons 82-88** (15 Dec 2026). Batches 2-4 (89-108) pending.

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
