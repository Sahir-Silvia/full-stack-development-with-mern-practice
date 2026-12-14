import { useContext } from 'react'
import { ThemeContext } from '../context/theme-context.js'

// Batch 4 — Context API + custom hooks: components call useTheme()
// instead of useContext(ThemeContext), and misuse outside the provider
// fails loudly instead of silently returning null.
export function useTheme() {
  const context = useContext(ThemeContext)
  if (context === null) {
    throw new Error('useTheme must be used inside <ThemeProvider>')
  }
  return context
}
