import { useState } from 'react'

// FSD404 Week 3 — Batch 2: State basics (useState).
// Props come IN from the parent (label, step); state is OWNED here.
// Calling setCount re-renders this component with the new value.
function Counter({ label = 'Counter', step = 1 }) {
  const [count, setCount] = useState(0)

  return (
    <div className="rounded-xl bg-white p-6 shadow-sm">
      <h3 className="mb-2 text-lg font-semibold text-slate-900">{label}</h3>
      <p className="mb-4 text-3xl font-bold text-slate-900">{count}</p>
      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => setCount((prev) => prev - step)}
          className="rounded-lg bg-slate-200 px-4 py-2 font-medium text-slate-800 hover:bg-slate-300"
        >
          -{step}
        </button>
        <button
          type="button"
          onClick={() => setCount(0)}
          className="rounded-lg bg-slate-200 px-4 py-2 font-medium text-slate-800 hover:bg-slate-300"
        >
          Reset
        </button>
        <button
          type="button"
          onClick={() => setCount((prev) => prev + step)}
          className="rounded-lg bg-emerald-600 px-4 py-2 font-medium text-white hover:bg-emerald-700"
        >
          +{step}
        </button>
      </div>
      <p className="mt-3 text-sm text-slate-500">
        {count === 0
          ? 'State is at its initial value (0).'
          : count > 0
            ? 'Positive count — state updated, UI re-rendered.'
            : 'Negative count — state updated, UI re-rendered.'}
      </p>
    </div>
  )
}

export default Counter
