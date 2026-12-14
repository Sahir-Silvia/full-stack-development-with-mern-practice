// Batch 4 — Reusable components: one Button used everywhere, styled by
// a `variant` prop instead of copying class strings into every page.
// `children` is whatever is placed between <Button>...</Button>;
// extra props (...rest) pass through to the real <button> element.
const variants = {
  primary: 'bg-indigo-600 text-white hover:bg-indigo-500',
  secondary: 'bg-slate-200 text-slate-800 hover:bg-slate-300',
  danger: 'bg-red-600 text-white hover:bg-red-500',
}

export default function Button({
  variant = 'primary',
  type = 'button',
  children,
  ...rest
}) {
  return (
    <button
      type={type}
      className={`rounded-lg px-4 py-2 text-sm font-medium transition disabled:cursor-not-allowed disabled:opacity-50 ${variants[variant] ?? variants.primary}`}
      {...rest}
    >
      {children}
    </button>
  )
}
