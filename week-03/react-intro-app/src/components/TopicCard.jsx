// TopicCard — one card per Batch 1 lesson topic, rendered from props.
// Lesson 59 (project structure): components live in src/components/,
// one component per file, imported by App.jsx.
export default function TopicCard({ number, title, detail }) {
  return (
    <article className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <p className="text-sm font-semibold uppercase tracking-wide text-sky-600">
        Lesson {number}
      </p>
      <h3 className="mt-1 text-lg font-semibold text-slate-900">{title}</h3>
      <p className="mt-1 text-slate-600">{detail}</p>
    </article>
  )
}
