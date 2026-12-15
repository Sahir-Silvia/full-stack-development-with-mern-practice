import { memo } from 'react'

// React.memo HOC (Lesson 86): this card re-renders only when its own
// props change. That works because App passes stable handlers created
// with useCallback (Lesson 85) — bookmarking one post does not
// re-render the other cards.
const BlogCard = memo(function BlogCard({ post, bookmarked, onSelect, onToggleBookmark }) {

  return (
    <article className="flex flex-col rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md">
      <div className="mb-3 flex items-center justify-between">
        <span className="rounded-full bg-indigo-100 px-3 py-1 text-xs font-semibold text-indigo-700">
          {post.category}
        </span>
        <button
          type="button"
          onClick={() => onToggleBookmark(post.id)}
          aria-label={bookmarked ? 'Remove bookmark' : 'Bookmark this post'}
          className={bookmarked ? 'text-lg text-amber-500' : 'text-lg text-slate-300 hover:text-amber-400'}
        >
          {bookmarked ? '★' : '☆'}
        </button>
      </div>
      <h3 className="mb-2 text-lg font-bold text-slate-900">{post.title}</h3>
      <p className="mb-4 flex-1 text-sm text-slate-600">{post.excerpt}</p>
      <div className="mb-4 text-xs text-slate-500">
        {post.author} · {post.date} · {post.readMinutes} min read · ♥ {post.likes}
      </div>
      <div>
        <button
          type="button"
          onClick={() => onSelect(post)}
          className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-500"
        >
          Read post
        </button>
      </div>
    </article>
  )
})

export default BlogCard
