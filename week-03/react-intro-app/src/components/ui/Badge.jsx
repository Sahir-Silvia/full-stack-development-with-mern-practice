// Batch 4 — Reusable components: small labelled pill; `color` picks a
// preset so every badge in the app looks consistent.
const colors = {
  indigo: 'bg-indigo-100 text-indigo-700',
  green: 'bg-green-100 text-green-700',
  amber: 'bg-amber-100 text-amber-700',
  slate: 'bg-slate-100 text-slate-600',
}

export default function Badge({ color = 'indigo', children }) {
  return (
    <span
      className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-medium ${colors[color] ?? colors.indigo}`}
    >
      {children}
    </span>
  )
}
