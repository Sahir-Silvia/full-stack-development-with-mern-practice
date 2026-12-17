import { useCallback, useEffect, useRef, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import BlogCard from './components/BlogCard.jsx'
import SearchBar from './components/SearchBar.jsx'
import { categories } from './data/posts.js'
import {
  setQuery,
  setCategory,
  setSort,
  selectPost,
  toggleBookmark,
  likePost,
  addComment,
  resetFilters,
  selectVisiblePosts,
  selectFeaturedPost,
  selectSelectedPost,
} from './features/blog/blogSlice.js'

// Week 4 Batch 2 (Lessons 89-95): Blog UI Parts 3-4 (like + comments in the
// reading panel) on Redux state management. Shared state lives in the Redux
// store (Lessons 91-94); every change is dispatched through an action
// creator (Lesson 95). Batch 1 hooks (useRef/useCallback/React.memo) remain.
export default function App() {
  const dispatch = useDispatch()
  const query = useSelector((state) => state.blog.query)
  const category = useSelector((state) => state.blog.category)
  const sort = useSelector((state) => state.blog.sort)
  const bookmarks = useSelector((state) => state.blog.bookmarks)
  const totalPosts = useSelector((state) => state.blog.posts.length)
  const commentsByPostId = useSelector((state) => state.blog.commentsByPostId)
  const visiblePosts = useSelector(selectVisiblePosts)
  const featured = useSelector(selectFeaturedPost)
  const selected = useSelector(selectSelectedPost)

  // Local-only form state stays in useState — Redux is for shared state
  // (Lesson 91: not every piece of state belongs in the global store).
  const [commentAuthor, setCommentAuthor] = useState('')
  const [commentText, setCommentText] = useState('')

  const searchRef = useRef(null)
  const detailRef = useRef(null)

  useEffect(() => {
    searchRef.current?.focus()
  }, [])

  useEffect(() => {
    if (selected) detailRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [selected])

  const handleSelect = useCallback(
    (post) => dispatch(selectPost(post.id)),
    [dispatch],
  )
  const handleToggleBookmark = useCallback(
    (postId) => dispatch(toggleBookmark(postId)),
    [dispatch],
  )

  const selectedComments = selected ? (commentsByPostId[selected.id] ?? []) : []

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="sticky top-0 border-b border-slate-200 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
          <div>
            <h1 className="text-2xl font-extrabold text-slate-900">MERN Blog</h1>
            <p className="text-xs text-slate-500">
              FSD404 Week 4 Batch 2 · Lessons 89-95 · Redux state
            </p>
          </div>
          <button
            type="button"
            onClick={() => searchRef.current?.focus()}
            className="rounded-lg border border-indigo-200 px-3 py-2 text-sm font-medium text-indigo-700 hover:bg-indigo-50"
          >
            Focus search (useRef)
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8">
        <section className="mb-10 rounded-2xl bg-indigo-700 p-8 text-white shadow">
          <span className="rounded-full bg-white/20 px-3 py-1 text-xs font-semibold">
            Featured · {featured.category}
          </span>
          <h2 className="mt-4 text-3xl font-extrabold">{featured.title}</h2>
          <p className="mt-2 max-w-2xl text-indigo-100">{featured.excerpt}</p>
          <button
            type="button"
            onClick={() => handleSelect(featured)}
            className="mt-5 rounded-lg bg-white px-4 py-2 text-sm font-semibold text-indigo-700 hover:bg-indigo-50"
          >
            Read featured post
          </button>
        </section>

        <section className="mb-8 space-y-4">
          <SearchBar
            ref={searchRef}
            query={query}
            onQueryChange={(value) => dispatch(setQuery(value))}
          />
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((name) => (
              <button
                key={name}
                type="button"
                onClick={() => dispatch(setCategory(name))}
                className={
                  category === name
                    ? 'rounded-full bg-indigo-600 px-4 py-1.5 text-sm font-semibold text-white'
                    : 'rounded-full border border-slate-300 bg-white px-4 py-1.5 text-sm text-slate-700 hover:bg-slate-100'
                }
              >
                {name}
              </button>
            ))}
            <button
              type="button"
              onClick={() => dispatch(resetFilters())}
              className="rounded-full border border-rose-200 bg-white px-4 py-1.5 text-sm text-rose-600 hover:bg-rose-50"
            >
              Reset filters
            </button>
            <label className="ml-auto text-sm text-slate-600">
              Sort:{' '}
              <select
                value={sort}
                onChange={(event) => dispatch(setSort(event.target.value))}
                className="rounded-lg border border-slate-300 bg-white px-2 py-1.5 text-sm"
              >
                <option value="newest">Newest first</option>
                <option value="likes">Most liked</option>
                <option value="title">Title A-Z</option>
              </select>
            </label>
          </div>
          <p className="text-sm text-slate-500">
            Showing {visiblePosts.length} of {totalPosts} posts · {bookmarks.length}{' '}
            bookmarked (Redux state, persisted to localStorage)
          </p>
        </section>

        {selected && (
          <section ref={detailRef} className="mb-10 scroll-mt-24 rounded-2xl border border-indigo-200 bg-white p-8 shadow-sm">
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="rounded-full bg-indigo-100 px-3 py-1 text-xs font-semibold text-indigo-700">
                  {selected.category}
                </span>
                <h2 className="mt-3 text-2xl font-bold text-slate-900">{selected.title}</h2>
                <p className="mt-1 text-xs text-slate-500">
                  {selected.author} · {selected.date} · {selected.readMinutes} min read
                </p>
              </div>
              <button
                type="button"
                onClick={() => dispatch(selectPost(null))}
                className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm text-slate-600 hover:bg-slate-100"
              >
                Close
              </button>
            </div>
            <p className="mt-4 leading-relaxed text-slate-700">{selected.body}</p>

            {/* Blog UI Parts 3-4: like + bookmark actions dispatch to Redux */}
            <div className="mt-6 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => dispatch(likePost(selected.id))}
                className="rounded-lg bg-rose-600 px-4 py-2 text-sm font-semibold text-white hover:bg-rose-500"
              >
                ♥ Like ({selected.likes})
              </button>
              <button
                type="button"
                onClick={() => handleToggleBookmark(selected.id)}
                className="rounded-lg border border-indigo-200 px-4 py-2 text-sm font-medium text-indigo-700 hover:bg-indigo-50"
              >
                {bookmarks.includes(selected.id) ? 'Remove bookmark' : 'Bookmark'}
              </button>
            </div>

            {/* Blog UI Parts 3-4: comments */}
            <div className="mt-8 border-t border-slate-200 pt-6">
              <h3 className="text-lg font-bold text-slate-900">
                Comments ({selectedComments.length})
              </h3>
              {selectedComments.length === 0 ? (
                <p className="mt-2 text-sm text-slate-500">No comments yet. Be the first.</p>
              ) : (
                <ul className="mt-3 space-y-3">
                  {selectedComments.map((comment) => (
                    <li key={comment.id} className="rounded-lg bg-slate-50 p-3">
                      <p className="text-sm font-semibold text-slate-800">{comment.author}</p>
                      <p className="text-sm text-slate-600">{comment.text}</p>
                    </li>
                  ))}
                </ul>
              )}
              <form
                className="mt-4 space-y-2"
                onSubmit={(event) => {
                  event.preventDefault()
                  dispatch(
                    addComment({
                      postId: selected.id,
                      author: commentAuthor,
                      text: commentText,
                    }),
                  )
                  setCommentText('')
                }}
              >
                <input
                  value={commentAuthor}
                  onChange={(event) => setCommentAuthor(event.target.value)}
                  placeholder="Your name"
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
                <textarea
                  value={commentText}
                  onChange={(event) => setCommentText(event.target.value)}
                  placeholder="Write a comment..."
                  rows={3}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
                <button
                  type="submit"
                  className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-500"
                >
                  Add comment
                </button>
              </form>
            </div>
          </section>
        )}

        {visiblePosts.length === 0 ? (
          <p className="rounded-xl border border-dashed border-slate-300 bg-white p-10 text-center text-slate-500">
            No posts match your search. Try a different keyword or category.
          </p>
        ) : (
          <section className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visiblePosts.map((post) => (
              <BlogCard
                key={post.id}
                post={post}
                bookmarked={bookmarks.includes(post.id)}
                onSelect={handleSelect}
                onToggleBookmark={handleToggleBookmark}
              />
            ))}
          </section>
        )}
      </main>

      <footer className="border-t border-slate-200 bg-white py-6 text-center text-sm text-slate-500">
        DigiSkills Batch-05 · Full Stack Development with MERN · Week 4 practice
      </footer>
    </div>
  )
}
