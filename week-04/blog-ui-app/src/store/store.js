// Lesson 94 Redux Setup: configureStore creates the single store;
// the blog slice reducer is registered under the `blog` key, so state
// is read as state.blog.* in selectors.
import { configureStore } from '@reduxjs/toolkit'
import blogReducer from '../features/blog/blogSlice.js'
import { loggerMiddleware } from './loggerMiddleware.js'

export const store = configureStore({
  reducer: {
    blog: blogReducer,
  },
  // Lesson 98: default middleware (incl. thunk for async logic)
  // plus our custom logger middleware.
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(loggerMiddleware),
})

// Persist bookmarks (Batch 1 behaviour) whenever they change in Redux.
let lastBookmarks = store.getState().blog.bookmarks
store.subscribe(() => {
  const { bookmarks } = store.getState().blog
  if (bookmarks !== lastBookmarks) {
    lastBookmarks = bookmarks
    try {
      globalThis.localStorage?.setItem('blog-ui-bookmarks', JSON.stringify(bookmarks))
    } catch {
      // Storage unavailable (private mode) — bookmarks stay in memory.
    }
  }
})
