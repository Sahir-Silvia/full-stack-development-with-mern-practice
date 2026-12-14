import { useEffect, useState } from 'react'

// Batch 4 — Custom hooks: the fetch + loading/error/data pattern from
// Batch 3 (Lesson 75) extracted into one reusable hook. Any component
// can now do: const { data, loading, error } = useFetch(url)
export function useFetch(url) {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let cancelled = false

    async function load() {
      setLoading(true)
      setError(null)
      try {
        const response = await fetch(url)
        if (!response.ok) {
          throw new Error(`Request failed: ${response.status}`)
        }
        const json = await response.json()
        if (!cancelled) setData(json)
      } catch (err) {
        if (!cancelled) setError(err.message)
      } finally {
        if (!cancelled) setLoading(false)
      }
    }

    load()
    // Cleanup: ignore a late response if the component unmounted
    // or the url changed before the request finished.
    return () => {
      cancelled = true
    }
  }, [url])

  return { data, loading, error }
}
