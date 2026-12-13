import { useEffect, useState } from 'react'

// FSD404 Week 3 — Batch 3: useEffect basics + use cases.
// useEffect runs AFTER render for side effects: timers, document title,
// localStorage, data fetching. The dependency array controls when it
// re-runs; the returned cleanup function runs before the next effect
// and on unmount (clear timers, ignore stale fetch results).
function EffectDemo() {
  const [seconds, setSeconds] = useState(0)
  const [running, setRunning] = useState(false)
  const [note, setNote] = useState(() => localStorage.getItem('fsd404-week3-note') || '')
  const [status, setStatus] = useState('idle')
  const [topics, setTopics] = useState([])

  // Use case 1: timer with cleanup. Effect re-runs only when `running` changes.
  useEffect(() => {
    if (!running) return undefined
    const id = setInterval(() => setSeconds((prev) => prev + 1), 1000)
    return () => clearInterval(id)
  }, [running])

  // Use case 2: sync with something outside React (document title).
  useEffect(() => {
    document.title = `React Intro — timer ${seconds}s`
    return () => {
      document.title = 'React Intro — FSD404 Week 3'
    }
  }, [seconds])

  // Use case 3: persist state to localStorage whenever it changes.
  useEffect(() => {
    localStorage.setItem('fsd404-week3-note', note)
  }, [note])

  // Use case 4: simulated fetch on demand, with a cleanup flag so a
  // stale/slow result cannot overwrite newer state.
  useEffect(() => {
    if (status !== 'loading') return undefined
    let cancelled = false
    const id = setTimeout(() => {
      if (!cancelled) {
        setTopics(['Events', 'Forms', 'UI states', 'useEffect'])
        setStatus('success')
      }
    }, 800)
    return () => {
      cancelled = true
      clearTimeout(id)
    }
  }, [status])

  return (
    <div className="rounded-xl bg-white p-6 shadow-sm">
      <h3 className="mb-2 text-lg font-semibold text-slate-900">useEffect — basics and use cases</h3>
      <p className="mb-4 text-sm text-slate-500">
        Timer (cleanup), document title sync, localStorage persistence, and a simulated fetch.
      </p>

      <div className="flex flex-wrap items-center gap-2">
        <span className="text-2xl font-bold text-slate-900">{seconds}s</span>
        <button
          type="button"
          onClick={() => setRunning((prev) => !prev)}
          className="rounded-lg bg-emerald-600 px-4 py-2 font-medium text-white hover:bg-emerald-700"
        >
          {running ? 'Pause timer' : 'Start timer'}
        </button>
        <button
          type="button"
          onClick={() => {
            setRunning(false)
            setSeconds(0)
          }}
          className="rounded-lg bg-slate-200 px-4 py-2 font-medium text-slate-800 hover:bg-slate-300"
        >
          Reset
        </button>
      </div>
      <p className="mt-2 text-sm text-slate-500">Watch the browser tab title while the timer runs.</p>

      <div className="mt-5">
        <label htmlFor="effect-note" className="mb-1 block text-sm font-medium text-slate-700">
          Note (saved to localStorage by useEffect — survives reload)
        </label>
        <input
          id="effect-note"
          value={note}
          onChange={(event) => setNote(event.target.value)}
          placeholder="Type a note, then reload the page"
          className="w-full rounded-lg border border-slate-300 px-3 py-2 text-slate-900"
        />
      </div>

      <div className="mt-5">
        <button
          type="button"
          onClick={() => setStatus('loading')}
          className="rounded-lg bg-slate-800 px-4 py-2 font-medium text-white hover:bg-slate-900"
        >
          Load topics (simulated fetch)
        </button>
        {status === 'loading' && <p className="mt-2 text-sm text-slate-500">Loading…</p>}
        {status === 'success' && (
          <ul className="mt-2 list-inside list-disc text-sm text-slate-700">
            {topics.map((topic) => (
              <li key={topic}>{topic}</li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}

export default EffectDemo
