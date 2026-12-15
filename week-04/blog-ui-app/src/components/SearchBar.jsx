import { forwardRef } from 'react'

// Search input for the Blog UI. forwardRef lets App hold a ref to the
// underlying <input> and focus it with useRef (Lesson 83).
const SearchBar = forwardRef(function SearchBar({ query, onQueryChange }, ref) {
  return (
    <div className="flex items-center gap-2">
      <input
        ref={ref}
        type="search"
        value={query}
        onChange={(event) => onQueryChange(event.target.value)}
        placeholder="Search posts by title or keyword…"
        className="w-full rounded-lg border border-slate-300 px-4 py-2 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
      />
      {query && (
        <button
          type="button"
          onClick={() => onQueryChange('')}
          className="shrink-0 rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-600 hover:bg-slate-100"
        >
          Clear
        </button>
      )}
    </div>
  )
})

export default SearchBar
