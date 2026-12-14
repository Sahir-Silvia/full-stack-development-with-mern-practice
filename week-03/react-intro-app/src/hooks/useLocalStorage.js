import { useEffect, useState } from 'react'

// Batch 4 — Custom hooks: a custom hook is just a function whose name
// starts with "use" and that calls other hooks. It extracts reusable
// stateful logic so components stay small.
//
// useLocalStorage behaves like useState, but the value survives a page
// reload because it is mirrored into localStorage.
export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const saved = window.localStorage.getItem(key)
      return saved !== null ? JSON.parse(saved) : initialValue
    } catch {
      return initialValue
    }
  })

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value))
    } catch {
      // Storage full/blocked: the in-memory state still works.
    }
  }, [key, value])

  return [value, setValue]
}
