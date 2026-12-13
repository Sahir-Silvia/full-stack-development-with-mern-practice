import { useState } from 'react'

// FSD404 Week 3 — Batch 3: Events.
// React events are camelCase props (onClick, onChange, onKeyDown) that
// receive a synthetic event object. Pass a FUNCTION, do not call it:
// onClick={handleClick} is correct, onClick={handleClick()} runs at render.
function EventsDemo() {
  const [message, setMessage] = useState('No event yet — click, type, or press a key.')
  const [typed, setTyped] = useState('')

  function handleClick() {
    setMessage('onClick fired — button handler ran.')
  }

  function handleChange(event) {
    setTyped(event.target.value)
    setMessage(`onChange fired — input value is now "${event.target.value}".`)
  }

  function handleKeyDown(event) {
    if (event.key === 'Enter') {
      setMessage(`Enter pressed — submitted text: "${typed}"`)
    }
  }

  return (
    <div className="rounded-xl bg-white p-6 shadow-sm">
      <h3 className="mb-2 text-lg font-semibold text-slate-900">Events</h3>
      <p className="mb-4 text-sm text-slate-500">
        Click the button, type in the box, then press Enter in the box.
      </p>
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={handleClick}
          className="rounded-lg bg-emerald-600 px-4 py-2 font-medium text-white hover:bg-emerald-700"
        >
          Click me
        </button>
        <input
          value={typed}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          placeholder="Type here, Enter to submit"
          className="min-w-56 flex-1 rounded-lg border border-slate-300 px-3 py-2 text-slate-900"
        />
      </div>
      <p className="mt-4 rounded-lg bg-slate-100 px-3 py-2 text-sm text-slate-700">{message}</p>
    </div>
  )
}

export default EventsDemo
