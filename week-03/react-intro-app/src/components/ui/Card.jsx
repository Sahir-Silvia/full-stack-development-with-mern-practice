// Batch 4 — Reusable components: Card is a layout shell. Callers pass a
// title, body content as children, and an optional footer — the card
// itself knows nothing about what it displays.
export default function Card({ title, children, footer }) {
  return (
    <div className="rounded-xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
      {title && (
        <h3 className="mb-2 text-base font-semibold text-slate-900">{title}</h3>
      )}
      <div className="text-sm text-slate-600">{children}</div>
      {footer && (
        <div className="mt-4 border-t border-slate-100 pt-3">{footer}</div>
      )}
    </div>
  )
}
