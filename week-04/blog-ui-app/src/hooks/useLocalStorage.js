import { useEffect, useState } from 'react'

// Custom hook (Lessons 81-82): useState that persists to localStorage.
// Used for blog bookmarks so they survive a page reload.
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
      // Storage unavailable (private mode etc.) — state still works in memory.
    }
  }, [key, value])

  return [value, setValue]
}
