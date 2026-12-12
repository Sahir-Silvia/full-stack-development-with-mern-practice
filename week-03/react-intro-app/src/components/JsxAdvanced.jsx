// FSD404 Week 3 — Batch 2 (Lessons 62-68): JSX part 2.
// Fragments (<>...</>), inline style objects, className (not class),
// self-closing tags, and JSX comments all in one small component.
function JsxAdvanced() {
  const highlightStyle = { backgroundColor: '#fef3c7', padding: '0.25rem 0.5rem' }
  const isWeekendPractice = true

  return (
    <>
      {/* A fragment groups elements without adding an extra DOM node. */}
      <section className="rounded-xl bg-white p-6 shadow-sm">
        <h2 className="mb-2 text-xl font-semibold text-slate-900">
          JSX part 2 (Lesson 62)
        </h2>
        <p className="text-slate-700">
          Inline styles take an object:{' '}
          <span style={highlightStyle}>style={'{{ ... }}'}</span> — CSS property
          names become camelCase, e.g. <code>backgroundColor</code>.
        </p>
        <hr className="my-4 border-slate-200" />
        <p className="text-slate-700">
          {isWeekendPractice
            ? 'Conditional rendering with && / ternary still works in part 2.'
            : 'Not shown today.'}
        </p>
      </section>
    </>
  )
}

export default JsxAdvanced
