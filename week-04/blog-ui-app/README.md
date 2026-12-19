# Blog UI App — FSD404 Week 4 Batches 1-3

React blog interface practising Week 4 topics (Lessons 82-102): custom
hooks, `useRef`, `useMemo`, `useCallback`, `React.memo`, Blog UI Parts
1-4, and Redux state management. Vite + React 19 + Tailwind CSS v4 +
Redux Toolkit.

## What it does

- Blog layout: sticky header, featured post, responsive post card grid,
  footer (Lessons 87-88).
- Search filter (controlled input), category filter buttons, and
  sorting (newest / most liked / title) over 8 dummy posts.
- Clicking "Read post" opens a reading panel with the full post body.
- Bookmarks (star on each card) persist across reloads.

## Hooks practised

| Lesson | Topic | Where |
|---|---|---|
| 82 | Custom Hooks Part 2 | `src/hooks/useLocalStorage.js` — state persisted to localStorage |
| 83 | useRef Hook | `src/App.jsx` — search input focus on load + scroll reading panel into view |
| 84 | useMemo Hook | `src/App.jsx` — filtered/sorted post list + featured post |
| 85 | useCallback Hook | `src/App.jsx` — stable `handleSelect` / `handleToggleBookmark` handlers |
| 86 | React.memo HOC | `src/components/BlogCard.jsx` — memoized card; bookmarking one post skips re-rendering the others |
| 87-88 | Building a Blog UI 1-2 | Whole app: header, featured, grid, search, detail panel |

## Run it

```bash
npm install
npm run dev
```

## Verify

```bash
npm run build   # production build
npm run lint    # oxlint
```

## Batch 2 — Lessons 89-95 (17 Dec 2026)

- Blog UI Parts 3-4: Like button, bookmark toggle and comments
  (list + add form) in the reading panel.
- Redux: `src/store/store.js` (`configureStore`, bookmark persistence
  subscription), `src/features/blog/blogSlice.js` (reducers + generated
  action creators + selectors), `<Provider>` in `src/main.jsx`,
  `useSelector`/`useDispatch` in `src/App.jsx`.
- Verify reducers: `node src/features/blog/blogSlice.test.mjs`

## Batch 3 — Lessons 96-102 (19 Dec 2026)

- Reducers + `extraReducers` (96), `useAppDispatch`/`useAppSelector`
  hooks in `src/store/hooks.js` (97).
- Async logic & middleware (98): `fetchPosts` thunk with
  loading/succeeded/failed states + `loggerMiddleware`.
- Advanced patterns (99): memoized selectors, stats, selector factory.
- Redux integration (100): Refresh posts button, Bookmarked-only
  filter, stats bar — all state through the store.
- Node.js intro + event loop (101-102) live in `../node-intro/`.
