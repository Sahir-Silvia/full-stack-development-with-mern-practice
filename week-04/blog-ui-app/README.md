# Blog UI App — FSD404 Week 4 Batch 1

React blog interface practising Week 4 Batch 1 topics (Lessons 82-88):
custom hooks, `useRef`, `useMemo`, `useCallback`, `React.memo`, and
building a Blog UI. Vite + React 19 + Tailwind CSS v4.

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
