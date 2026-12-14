import { useTheme } from '../hooks/useTheme.js'
import Button from './ui/Button.jsx'
import Badge from './ui/Badge.jsx'

// Batch 4 — Context API demo: this component is deep in the tree, yet it
// reads and changes the theme without receiving any theme props. The
// value comes from ThemeProvider (see context/ThemeContext.jsx).
export default function ContextDemo() {
  const { theme, toggleTheme } = useTheme()

  return (
    <div
      className={`rounded-xl p-5 ring-1 ${
        theme === 'dark'
          ? 'bg-slate-900 text-slate-100 ring-slate-700'
          : 'bg-white text-slate-800 ring-slate-200'
      }`}
    >
      <div className="mb-2 flex items-center gap-2">
        <h3 className="text-base font-semibold">Context API — theme</h3>
        <Badge color={theme === 'dark' ? 'slate' : 'amber'}>{theme}</Badge>
      </div>
      <p className="mb-4 text-sm opacity-80">
        Current theme from context: <strong>{theme}</strong>. Toggling here
        updates every component that consumes the same context — no props
        were passed down to this component.
      </p>
      <Button onClick={toggleTheme}>
        Switch to {theme === 'light' ? 'dark' : 'light'} theme
      </Button>
    </div>
  )
}
