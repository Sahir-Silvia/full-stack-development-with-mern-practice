import { useState } from 'react'

// FSD404 Week 3 — Batch 3: Forms (controlled inputs + validation).
// A controlled input's value comes from state and every keystroke updates
// state through onChange — React is the single source of truth.
// onSubmit must call event.preventDefault() or the browser reloads the page.
function SignupForm() {
  const [form, setForm] = useState({ name: '', email: '', course: 'mern' })
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(null)

  function handleChange(event) {
    const { name, value } = event.target
    // Immutable update: copy previous object, overwrite one field.
    setForm((prev) => ({ ...prev, [name]: value }))
    setErrors((prev) => ({ ...prev, [name]: '' }))
  }

  function validate(values) {
    const next = {}
    if (values.name.trim().length < 3) next.name = 'Name must be at least 3 characters.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) next.email = 'Enter a valid email address.'
    return next
  }

  function handleSubmit(event) {
    event.preventDefault()
    const nextErrors = validate(form)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) {
      setSubmitted(null)
      return
    }
    setSubmitted({ ...form })
  }

  return (
    <div className="rounded-xl bg-white p-6 shadow-sm">
      <h3 className="mb-2 text-lg font-semibold text-slate-900">Forms — controlled inputs</h3>
      <p className="mb-4 text-sm text-slate-500">
        One state object holds every field; validation runs on submit and errors show inline.
      </p>
      <form onSubmit={handleSubmit} noValidate className="space-y-3">
        <div>
          <label htmlFor="signup-name" className="mb-1 block text-sm font-medium text-slate-700">
            Name
          </label>
          <input
            id="signup-name"
            name="name"
            value={form.name}
            onChange={handleChange}
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-slate-900"
            placeholder="Your name"
          />
          {errors.name && <p className="mt-1 text-sm text-red-600">{errors.name}</p>}
        </div>
        <div>
          <label htmlFor="signup-email" className="mb-1 block text-sm font-medium text-slate-700">
            Email
          </label>
          <input
            id="signup-email"
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-slate-900"
            placeholder="you@example.com"
          />
          {errors.email && <p className="mt-1 text-sm text-red-600">{errors.email}</p>}
        </div>
        <div>
          <label htmlFor="signup-course" className="mb-1 block text-sm font-medium text-slate-700">
            Course
          </label>
          <select
            id="signup-course"
            name="course"
            value={form.course}
            onChange={handleChange}
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-slate-900"
          >
            <option value="mern">Full Stack Development with MERN</option>
            <option value="mobile">Mobile Game and App Development</option>
          </select>
        </div>
        <button
          type="submit"
          className="rounded-lg bg-emerald-600 px-4 py-2 font-medium text-white hover:bg-emerald-700"
        >
          Submit
        </button>
      </form>
      {submitted && (
        <p className="mt-4 rounded-lg bg-emerald-50 px-3 py-2 text-sm text-emerald-800">
          Submitted: {submitted.name} · {submitted.email} · course = {submitted.course}
        </p>
      )}
    </div>
  )
}

export default SignupForm
