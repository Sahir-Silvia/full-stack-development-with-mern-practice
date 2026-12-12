import { useState } from 'react'

// FSD404 Week 3 — Batch 2, Lesson 68: State Lifting.
// When two child components need the SAME state, lift that state UP to
// their closest common parent. The parent owns the value and passes
// value + handler down as props; children stay simple and in sync.

function CountDisplay({ count }) {
  return <p className="text-3xl font-bold text-slate-900">{count}</p>
}

function CountButtons({ onIncrement, onDecrement, onReset }) {
  return (
    <div className="flex gap-2">
      <button
        type="button"
        onClick={onDecrement}
        className="rounded-lg bg-slate-200 px-4 py-2 font-medium text-slate-800 hover:bg-slate-300"
      >
        -1
      </button>
      <button
        type="button"
        onClick={onReset}
        className="rounded-lg bg-slate-200 px-4 py-2 font-medium text-slate-800 hover:bg-slate-300"
      >
        Reset
      </button>
      <button
        type="button"
        onClick={onIncrement}
        className="rounded-lg bg-emerald-600 px-4 py-2 font-medium text-white hover:bg-emerald-700"
      >
        +1
      </button>
    </div>
  )
}

function LiftedState() {
  // The lifted state lives HERE, in the parent — not in either child.
  const [count, setCount] = useState(0)

  return (
    <div className="rounded-xl bg-white p-6 shadow-sm">
      <h3 className="mb-2 text-lg font-semibold text-slate-900">
        State lifting (Lesson 68)
      </h3>
      <p className="mb-4 text-sm text-slate-500">
        Display and buttons are separate children; both use the parent&apos;s
        state, so they always agree.
      </p>
      <CountDisplay count={count} />
      <div className="mt-4">
        <CountButtons
          onIncrement={() => setCount((prev) => prev + 1)}
          onDecrement={() => setCount((prev) => prev - 1)}
          onReset={() => setCount(0)}
        />
      </div>
    </div>
  )
}

export default LiftedState
