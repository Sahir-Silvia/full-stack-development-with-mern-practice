// Header — a simple presentational component that takes props.
// Lessons 55-56: React overview, components and props.
export default function Header({ title, subtitle }) {
  return (
    <header className="bg-slate-900 px-6 py-8 text-white">
      <h1 className="text-3xl font-bold">{title}</h1>
      <p className="mt-2 text-slate-300">{subtitle}</p>
    </header>
  )
}
