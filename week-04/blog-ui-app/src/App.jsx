import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import BlogCard from './components/BlogCard.jsx'
import SearchBar from './components/SearchBar.jsx'
import { categories, posts } from './data/posts.js'
import { useLocalStorage } from './hooks/useLocalStorage.js'

// Week 4 Batch 1 (Lessons 82-88): Blog UI practising custom hooks,
// useRef, useMemo, useCallback and React.memo together.
export default function App() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All')
  const [sort, setSort] = useState('newest')
  const [selected, setSelected] = useState(null)

  // Custom hook (Lessons 81-82): bookmarks persist in localStorage.
  const [bookmarks, setBookmarks] = useLocalStorage('blog-ui-bookmarks', [])

  // useRef (Lesson 83): DOM refs — focus the search box on load, and
  // scroll the reading panel into view when a post is opened.
  const searchRef = useRef(null)
  const detailRef = useRef(null)

  useEffect(() => {
    searchRef.current?.focus()
  }, [])

  useEffect(() => {
    if (selected) detailRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [selected])

  // useMemo (Lesson 84): filter + sort only when query/category/sort change.
  const visiblePosts = useMemo(() => {
    const needle = query.trim().toLowerCase()
    const filtered = posts.filter((post) => {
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
      return b.date.localeCompare(a.date) // newest first
    })
  }, [query, category, sort])

  const featured = useMemo(
    () => posts.reduce((best, post) => (post.likes > best.likes ? post : best), posts[0]),
    [],
  )

  // useCallback (Lesson 85): stable handler identities so the memoized
  // BlogCard (React.memo, Lesson 86) can actually skip re-renders.
  const handleSelect = useCallback((post) => {
    setSelected(post)
  }, [])

  const handleToggleBookmark = useCallback(
    (postId) => {
      setBookmarks((current) =>
        current.includes(postId)
          ? current.filter((id) => id !== postId)
          : [...current, postId],
      )
    },
    [setBookmarks],
  )

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="sticky top-0 border-b border-slate-200 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
          <div>
            <h1 className="text-2xl font-extrabold text-slate-900">MERN Blog</h1>
            <p className="text-xs text-slate-500">
              FSD404 Week 4 Batch 1 · Lessons 82-88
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
        {/* Featured post (Blog UI, Lessons 87-88) */}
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

        {/* Search + category filter + sort */}
        <section className="mb-8 space-y-4">
          <SearchBar ref={searchRef} query={query} onQueryChange={setQuery} />
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((name) => (
              <button
                key={name}
                type="button"
                onClick={() => setCategory(name)}
                className={
                  category === name
                    ? 'rounded-full bg-indigo-600 px-4 py-1.5 text-sm font-semibold text-white'
                    : 'rounded-full border border-slate-300 bg-white px-4 py-1.5 text-sm text-slate-700 hover:bg-slate-100'
                }
              >
                {name}
              </button>
            ))}
            <label className="ml-auto text-sm text-slate-600">
              Sort:{' '}
              <select
                value={sort}
                onChange={(event) => setSort(event.target.value)}
                className="rounded-lg border border-slate-300 bg-white px-2 py-1.5 text-sm"
              >
                <option value="newest">Newest first</option>
                <option value="likes">Most liked</option>
                <option value="title">Title A-Z</option>
              </select>
            </label>
          </div>
          <p className="text-sm text-slate-500">
            Showing {visiblePosts.length} of {posts.length} posts · {bookmarks.length}{' '}
            bookmarked (saved via useLocalStorage custom hook)
          </p>
        </section>

        {/* Post detail panel */}
        {selected && (
          <section ref={detailRef} className="mb-10 scroll-mt-24 rounded-2xl border border-indigo-200 bg-white p-8 shadow-sm">
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="rounded-full bg-indigo-100 px-3 py-1 text-xs font-semibold text-indigo-700">
                  {selected.category}
                </span>
                <h2 className="mt-3 text-2xl font-bold text-slate-900">{selected.title}</h2>
                <p className="mt-1 text-xs text-slate-500">
                  {selected.author} · {selected.date} · {selected.readMinutes} min read · ♥{' '}
                  {selected.likes}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm text-slate-600 hover:bg-slate-100"
              >
                Close
              </button>
            </div>
            <p className="mt-4 leading-relaxed text-slate-700">{selected.body}</p>
          </section>
        )}

        {/* Post grid — memoized cards */}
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
