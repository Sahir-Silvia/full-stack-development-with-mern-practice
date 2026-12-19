// Reducer/action-creator checks for Lessons 93-95. Run: node src/features/blog/blogSlice.test.mjs
import assert from 'node:assert/strict'
import reducer, {
  setQuery,
  setCategory,
  selectPost,
  toggleBookmark,
  likePost,
  addComment,
  resetFilters,
} from './blogSlice.js'

let state = reducer(undefined, { type: '@@init' })
assert.equal(state.category, 'All')
assert.ok(state.posts.length >= 8)

state = reducer(state, setQuery('redux'))
assert.equal(state.query, 'redux')
assert.equal(setQuery('x').type, 'blog/setQuery') // action creator (Lesson 95)

state = reducer(state, setCategory('React'))
state = reducer(state, resetFilters())
assert.deepEqual([state.query, state.category, state.sort], ['', 'All', 'newest'])

state = reducer(state, toggleBookmark(1))
assert.deepEqual(state.bookmarks, [1])
state = reducer(state, toggleBookmark(1))
assert.deepEqual(state.bookmarks, [])

const likesBefore = state.posts[0].likes
state = reducer(state, likePost(state.posts[0].id))
assert.equal(state.posts[0].likes, likesBefore + 1)

state = reducer(state, selectPost(2))
assert.equal(state.selectedId, 2)

state = reducer(state, addComment({ postId: 2, author: 'Sir', text: 'Nice post' }))
assert.equal(state.commentsByPostId[2][0].text, 'Nice post')
state = reducer(state, addComment({ postId: 2, author: 'Sir', text: '   ' }))
assert.equal(state.commentsByPostId[2].length, 1) // empty comment rejected

console.log('blogSlice reducer tests: all passed')

// --- Batch 3 (Lessons 96-100) ---
import {
  fetchPosts,
  toggleShowBookmarksOnly,
  selectVisiblePosts,
  selectBookmarkedPosts,
  selectBlogStats,
  makeSelectPostById,
} from './blogSlice.js'
import { configureStore } from '@reduxjs/toolkit'
import { loggerMiddleware, getActionLog, clearActionLog } from '../../store/loggerMiddleware.js'

// Lesson 96/98: extraReducers handle the thunk lifecycle.
state = reducer(state, fetchPosts.pending('req1'))
assert.equal(state.status, 'loading')
state = reducer(state, fetchPosts.rejected(null, 'req1', {}, 'Simulated server error'))
assert.equal(state.status, 'failed')
assert.equal(state.error, 'Simulated server error')
const likesKept = state.posts[0].likes
state = reducer(state, fetchPosts.fulfilled(state.posts.map((p) => ({ ...p, likes: 0 })), 'req2'))
assert.equal(state.status, 'succeeded')
assert.equal(state.posts[0].likes, likesKept) // local likes merged, not reset

// Lesson 100 integration: bookmarked-only filter via selector.
state = reducer(state, toggleBookmark(3))
state = reducer(state, toggleShowBookmarksOnly())
assert.deepEqual(selectVisiblePosts({ blog: state }).map((p) => p.id), [3])
assert.deepEqual(selectBookmarkedPosts({ blog: state }).map((p) => p.id), [3])
state = reducer(state, toggleShowBookmarksOnly())

// Lesson 99: derived stats + selector factory.
const stats = selectBlogStats({ blog: state })
assert.equal(stats.totalPosts, state.posts.length)
assert.equal(stats.totalBookmarks, 1)
assert.ok(stats.totalComments >= 1)
assert.equal(makeSelectPostById()({ blog: state }, 3).id, 3)
assert.equal(makeSelectPostById()({ blog: state }, 999), null)

// Lesson 98: real store + thunk + logger middleware end to end.
clearActionLog()
const testStore = configureStore({
  reducer: { blog: reducer },
  middleware: (getDefault) => getDefault().concat(loggerMiddleware),
})
await testStore.dispatch(fetchPosts({ delay: 1 }))
assert.equal(testStore.getState().blog.status, 'succeeded')
const failed = await testStore.dispatch(fetchPosts({ delay: 1, fail: true }))
assert.equal(failed.type, 'blog/fetchPosts/rejected')
assert.equal(testStore.getState().blog.status, 'failed')
assert.ok(getActionLog().includes('blog/fetchPosts/pending'))
assert.ok(getActionLog().includes('blog/fetchPosts/fulfilled'))

console.log('blogSlice Batch 3 tests (reducers/thunk/middleware/selectors): all passed')
