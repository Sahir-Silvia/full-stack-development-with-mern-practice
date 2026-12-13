import { useState } from 'react'

// FSD404 Week 3 — Batch 3: UI states.
// Real screens are not only "success": loading, empty, and error are
// separate states and each needs its own UI. Keeping one `status`
// value makes the states mutually exclusive and easy to reason about.
const lessons = ['Events', 'Forms', 'useEffect basics', 'useEffect use cases']

function UiStatesDemo() {
  const [status, setStatus] = useState('success')

  return (
    <div className="rounded-xl bg-white p-6 shadow-sm">
      <h3 className="mb-2 text-lg font-semibold text-slate-900">UI states</h3>
      <p className="mb-4 text-sm text-slate-500">
        Switch the status — the panel below renders a different UI for each state.
      </p>
      <div className="mb-4 flex flex-wrap gap-2">
        {['loading', 'empty', 'error', 'success'].map((value) => (
          <button
            key={value}
            type="button"
            onClick={() => setStatus(value)}
            className={
              status === value
                ? 'rounded-lg bg-emerald-600 px-3 py-1.5 text-sm font-medium text-white'
                : 'rounded-lg bg-slate-200 px-3 py-1.5 text-sm font-medium text-slate-800 hover:bg-slate-300'
            }
          >
            {value}
          </button>
        ))}
      </div>

      {status === 'loading' && <p className="text-sm text-slate-500">Loading lessons…</p>}
      {status === 'empty' && (
        <p className="text-sm text-slate-500">No lessons yet — nothing to show, and that is a valid state.</p>
      )}
      {status === 'error' && (
        <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">
          Something went wrong. Show the error and a way to retry — never a blank screen.
        </p>
      )}
      {status === 'success' && (
        <ul className="list-inside list-disc text-sm text-slate-700">
          {lessons.map((lesson) => (
            <li key={lesson}>{lesson}</li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default UiStatesDemo
