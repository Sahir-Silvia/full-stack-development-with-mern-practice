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
