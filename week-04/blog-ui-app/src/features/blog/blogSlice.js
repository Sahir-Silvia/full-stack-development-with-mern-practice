// Week 4 Batch 2 (Lessons 91-95): state management with Redux.
// Lesson 91 State Management Overview / 92 Context vs Redux: shared blog UI
// state (search, filter, selection, bookmarks, likes, comments) lives in ONE
// Redux store instead of being passed down through props or a Context that
// re-renders every consumer. Lesson 93 Redux Fundamentals: single store,
// state is read-only, changes happen only by dispatching actions, reducers
// are pure. Lesson 95 Actions & Action Creators: createSlice auto-generates
// an action creator per reducer (blog/setQuery, blog/toggleBookmark, ...);
// components dispatch those creators, never mutate state directly.
import { createSlice, createSelector, createAsyncThunk } from '@reduxjs/toolkit'
import { posts } from '../../data/posts.js'

function loadBookmarks() {
  try {
    const saved = globalThis.localStorage?.getItem('blog-ui-bookmarks')
    return saved ? JSON.parse(saved) : []
  } catch {
    return []
  }
}

// Lesson 98 Async Logic & Middleware: createAsyncThunk wraps an async
// "API call" (simulated here with a delay over the dummy data). It
// auto-dispatches pending / fulfilled / rejected actions, which the
// slice handles in extraReducers below. Pass { fail: true } to practise
// the rejected path.
export const fetchPosts = createAsyncThunk(
  'blog/fetchPosts',
  async (arg = {}, { rejectWithValue }) => {
    await new Promise((resolve) => setTimeout(resolve, arg.delay ?? 600))
    if (arg.fail) return rejectWithValue('Simulated server error while fetching posts')
    return posts
  },
)

const initialState = {
  posts,
  status: 'idle', // idle | loading | succeeded | failed (Lesson 98)
  error: null,
  lastFetchedAt: null,
  showBookmarksOnly: false,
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
      state.showBookmarksOnly = false
    },
    // Lesson 96 Reducers: pure (state, action) => new state. With
    // Redux Toolkit/Immer we write "mutating" code on a draft; the
    // reducer still returns a brand-new immutable state.
    toggleShowBookmarksOnly(state) {
      state.showBookmarksOnly = !state.showBookmarksOnly
    },
  },
  // Lesson 98: reducers for actions defined OUTSIDE this slice
  // (the fetchPosts thunk lifecycle) go in extraReducers.
  extraReducers(builder) {
    builder
      .addCase(fetchPosts.pending, (state) => {
        state.status = 'loading'
        state.error = null
      })
      .addCase(fetchPosts.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.lastFetchedAt = new Date().toISOString()
        // Merge fresh server posts, keeping local like counts.
        const likesById = new Map(state.posts.map((post) => [post.id, post.likes]))
        state.posts = action.payload.map((post) => ({
          ...post,
          likes: likesById.get(post.id) ?? post.likes,
        }))
      })
      .addCase(fetchPosts.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.payload ?? action.error.message
      })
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
  toggleShowBookmarksOnly,
} = blogSlice.actions

export default blogSlice.reducer

// Selectors keep components from knowing the store shape.
export const selectVisiblePosts = createSelector(
  [(state) => state.blog],
  (blog) => {
  const { posts: allPosts, query, category, sort, showBookmarksOnly, bookmarks } = blog
  const needle = query.trim().toLowerCase()
  const filtered = allPosts.filter((post) => {
    const inCategory = category === 'All' || post.category === category
    const inSearch =
      needle === '' ||
      post.title.toLowerCase().includes(needle) ||
      post.excerpt.toLowerCase().includes(needle)
    const inBookmarks = !showBookmarksOnly || bookmarks.includes(post.id)
    return inCategory && inSearch && inBookmarks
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

// Lesson 99 Advanced Redux Patterns: memoized selectors with several
// inputs (createSelector recomputes only when an input changes), a
// selector factory for per-item lookup, and derived stats kept OUT of
// the store (compute, don't store duplicates).
export const selectBookmarkedPosts = createSelector(
  [(state) => state.blog.posts, (state) => state.blog.bookmarks],
  (allPosts, bookmarks) => allPosts.filter((post) => bookmarks.includes(post.id)),
)

export const selectBlogStats = createSelector(
  [
    (state) => state.blog.posts,
    (state) => state.blog.bookmarks,
    (state) => state.blog.commentsByPostId,
  ],
  (allPosts, bookmarks, commentsByPostId) => ({
    totalPosts: allPosts.length,
    totalLikes: allPosts.reduce((sum, post) => sum + post.likes, 0),
    totalBookmarks: bookmarks.length,
    totalComments: Object.values(commentsByPostId).reduce(
      (sum, list) => sum + list.length,
      0,
    ),
  }),
)

// Selector factory: each caller gets its own memoized selector instance.
export const makeSelectPostById = () =>
  createSelector(
    [(state) => state.blog.posts, (_state, postId) => postId],
    (allPosts, postId) => allPosts.find((post) => post.id === postId) ?? null,
  )
