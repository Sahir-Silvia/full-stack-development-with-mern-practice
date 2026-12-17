// Week 4 Batch 2 (Lessons 91-95): state management with Redux.
// Lesson 91 State Management Overview / 92 Context vs Redux: shared blog UI
// state (search, filter, selection, bookmarks, likes, comments) lives in ONE
// Redux store instead of being passed down through props or a Context that
// re-renders every consumer. Lesson 93 Redux Fundamentals: single store,
// state is read-only, changes happen only by dispatching actions, reducers
// are pure. Lesson 95 Actions & Action Creators: createSlice auto-generates
// an action creator per reducer (blog/setQuery, blog/toggleBookmark, ...);
// components dispatch those creators, never mutate state directly.
import { createSlice, createSelector } from '@reduxjs/toolkit'
import { posts } from '../../data/posts.js'

function loadBookmarks() {
  try {
    const saved = globalThis.localStorage?.getItem('blog-ui-bookmarks')
    return saved ? JSON.parse(saved) : []
  } catch {
    return []
  }
}

const initialState = {
  posts,
  query: '',
  category: 'All',
  sort: 'newest',
  selectedId: null,
  bookmarks: loadBookmarks(),
  commentsByPostId: {},
}

const blogSlice = createSlice({
  name: 'blog',
  initialState,
  reducers: {
    // Action creators generated from these reducers (Lesson 95).
    setQuery(state, action) {
      state.query = action.payload
    },
    setCategory(state, action) {
      state.category = action.payload
    },
    setSort(state, action) {
      state.sort = action.payload
    },
    selectPost(state, action) {
      state.selectedId = action.payload
    },
    toggleBookmark(state, action) {
      const postId = action.payload
      state.bookmarks = state.bookmarks.includes(postId)
        ? state.bookmarks.filter((id) => id !== postId)
        : [...state.bookmarks, postId]
    },
    // Blog UI Part 3-4 (Lessons 89-90): like button in the reading panel.
    likePost(state, action) {
      const post = state.posts.find((item) => item.id === action.payload)
      if (post) post.likes += 1
    },
    // Blog UI Part 3-4: comments under the opened post.
    addComment(state, action) {
      const { postId, author, text } = action.payload
      if (!text.trim()) return
      const existing = state.commentsByPostId[postId] ?? []
      state.commentsByPostId[postId] = [
        ...existing,
        { id: `${postId}-${existing.length + 1}`, author: author.trim() || 'Reader', text: text.trim() },
      ]
    },
    resetFilters(state) {
      state.query = ''
      state.category = 'All'
      state.sort = 'newest'
    },
  },
})

export const {
  setQuery,
  setCategory,
  setSort,
  selectPost,
  toggleBookmark,
  likePost,
  addComment,
  resetFilters,
} = blogSlice.actions

export default blogSlice.reducer

// Selectors keep components from knowing the store shape.
export const selectVisiblePosts = createSelector(
  [(state) => state.blog],
  (blog) => {
  const { posts: allPosts, query, category, sort } = blog
  const needle = query.trim().toLowerCase()
  const filtered = allPosts.filter((post) => {
    const inCategory = category === 'All' || post.category === category
    const inSearch =
      needle === '' ||
      post.title.toLowerCase().includes(needle) ||
      post.excerpt.toLowerCase().includes(needle)
    return inCategory && inSearch
  })
  return [...filtered].sort((a, b) => {
    if (sort === 'likes') return b.likes - a.likes
    if (sort === 'title') return a.title.localeCompare(b.title)
    return b.date.localeCompare(a.date)
  })
  },
)

export const selectFeaturedPost = (state) =>
  state.blog.posts.reduce((best, post) => (post.likes > best.likes ? post : best), state.blog.posts[0])

export const selectSelectedPost = (state) =>
  state.blog.posts.find((post) => post.id === state.blog.selectedId) ?? null
