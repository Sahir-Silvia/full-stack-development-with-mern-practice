// JsxDemo — JSX basics from Lessons 60-61:
// expressions in curly braces, conditional rendering, list rendering with map().
// No state here on purpose: state basics come in Batch 3 (Lessons 69-75).
const topics = [
  { id: 1, name: 'React overview', done: true },
  { id: 2, name: 'React vs Vanilla JS', done: true },
  { id: 3, name: 'Project setup with Vite', done: true },
  { id: 4, name: 'Project structure', done: true },
  { id: 5, name: 'Tailwind CSS in React', done: true },
  { id: 6, name: 'JSX basics', done: true },
]

export default function JsxDemo({ courseName, week }) {
  // Expression: values computed in JS, then embedded in JSX.
  const total = topics.length
  const doneCount = topics.filter((t) => t.done).length
  const allDone = doneCount === total

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
      <h2 className="text-xl font-semibold text-slate-900">
        JSX demo — {courseName}, Week {week}
      </h2>

      {/* Expressions inside JSX: {total} and {doneCount} are JS values. */}
      <p className="mt-2 text-slate-600">
        {doneCount} of {total} Batch 1 topics practised.
      </p>

      {/* Conditional rendering with a ternary. */}
      {allDone ? (
        <p className="mt-2 inline-block rounded-full bg-green-100 px-3 py-1 text-sm font-medium text-green-800">
          All Batch 1 topics done
        </p>
      ) : (
        <p className="mt-2 inline-block rounded-full bg-amber-100 px-3 py-1 text-sm font-medium text-amber-800">
          Still working through the batch
        </p>
      )}

      {/* List rendering: map() over an array, one <li> per topic.
          Every list item needs a stable key — here topic.id. */}
      <ul className="mt-4 space-y-2">
        {topics.map((topic) => (
          <li
            key={topic.id}
            className="flex items-center gap-2 rounded-lg bg-slate-50 px-3 py-2 text-slate-700"
          >
            <span>{topic.done ? '✅' : '⬜'}</span>
            <span>
              Lesson topic {topic.id}: {topic.name}
            </span>
          </li>
        ))}
      </ul>
    </section>
  )
}
