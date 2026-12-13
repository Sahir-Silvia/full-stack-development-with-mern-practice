import { useEffect, useState } from 'react'

// FSD404 Week 3 — Batch 3, Lesson 75: API Integration in React.
// Pattern: fetch inside useEffect (or a handler), track loading / error /
// data as separate states, check response.ok, and ignore stale results
// with a cleanup flag. Data here comes from JSONPlaceholder, a free
// fake REST API for practice — no key needed.
function ApiDemo() {
  const [users, setUsers] = useState([])
  const [status, setStatus] = useState('idle') // idle | loading | success | error
  const [error, setError] = useState('')

  useEffect(() => {
    if (status !== 'loading') return undefined
    let cancelled = false

    async function loadUsers() {
      try {
        const response = await fetch('https://jsonplaceholder.typicode.com/users?_limit=5')
        if (!response.ok) throw new Error(`Request failed: ${response.status}`)
        const data = await response.json()
        if (!cancelled) {
          setUsers(data)
          setStatus('success')
        }
      } catch (err) {
        if (!cancelled) {
          setError(err.message)
          setStatus('error')
        }
      }
    }

    loadUsers()
    return () => {
      cancelled = true
    }
  }, [status])

  return (
    <div className="rounded-xl bg-white p-6 shadow-sm">
      <h3 className="mb-2 text-lg font-semibold text-slate-900">API integration (Lesson 75)</h3>
      <p className="mb-4 text-sm text-slate-500">
        Fetches 5 users from JSONPlaceholder with loading, error, and success states.
      </p>
      <button
        type="button"
        onClick={() => setStatus('loading')}
        disabled={status === 'loading'}
        className="rounded-lg bg-emerald-600 px-4 py-2 font-medium text-white hover:bg-emerald-700 disabled:opacity-50"
      >
        {status === 'loading' ? 'Loading…' : 'Fetch users'}
      </button>

      {status === 'error' && (
        <p className="mt-4 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">
          Could not load users: {error}. Check the connection and try again.
        </p>
      )}
      {status === 'success' && (
        <ul className="mt-4 space-y-2">
          {users.map((user) => (
            <li key={user.id} className="rounded-lg bg-slate-100 px-3 py-2 text-sm text-slate-700">
              <span className="font-medium text-slate-900">{user.name}</span> · {user.email} ·{' '}
              {user.company.name}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default ApiDemo
