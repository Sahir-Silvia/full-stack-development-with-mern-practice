import { useState } from 'react'
import { ThemeContext } from './theme-context.js'

// Batch 4 — Context API: share state with the whole component tree
// without passing props through every level ("prop drilling").
// 1. createContext makes the context object.
// 2. ThemeProvider holds the state and provides the value.
// 3. Any child reads it with the useTheme hook (hooks/useTheme.js).

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState('light')

  const toggleTheme = () =>
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}
