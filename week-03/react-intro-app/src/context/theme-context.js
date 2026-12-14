import { createContext } from 'react'

// Batch 4 — Context API: the context object lives in its own file so
// the provider component file only exports a component (fast refresh).
export const ThemeContext = createContext(null)
