import { useState } from 'react'

// FSD404 Week 3 — Batch 2: Props (parts 1-2) + State with objects.
// - Props: this component RECEIVES data from App via props (read-only).
// - Object state: one useState holds a whole student object; updates must
//   create a NEW object with spread (...prev) — never mutate prev directly,
//   or React may not notice the change and skip the re-render.
function StudentProfile({ courseName, batch }) {
  const [student, setStudent] = useState({
    name: 'Emmanueil James',
    city: 'Faisalabad',
    lessonsDone: 61,
    goal: 'Full Stack Development with MERN',
  })

  const markLessonDone = () => {
    setStudent((prev) => ({ ...prev, lessonsDone: prev.lessonsDone + 1 }))
  }

  const resetProgress = () => {
    setStudent((prev) => ({ ...prev, lessonsDone: 61 }))
  }

  return (
    <div className="rounded-xl bg-white p-6 shadow-sm">
      <h3 className="mb-2 text-lg font-semibold text-slate-900">
        Student profile — props + object state
      </h3>
      <p className="text-sm text-slate-500">
        Props from parent: course = {courseName}, batch = {batch}
      </p>
      <dl className="mt-4 space-y-1 text-slate-700">
        <div className="flex gap-2">
          <dt className="font-medium">Name:</dt>
          <dd>{student.name}</dd>
        </div>
        <div className="flex gap-2">
          <dt className="font-medium">City:</dt>
          <dd>{student.city}</dd>
        </div>
        <div className="flex gap-2">
          <dt className="font-medium">Goal:</dt>
          <dd>{student.goal}</dd>
        </div>
        <div className="flex gap-2">
          <dt className="font-medium">Lessons done:</dt>
          <dd>{student.lessonsDone}</dd>
        </div>
      </dl>
      <div className="mt-4 flex gap-2">
        <button
          type="button"
          onClick={markLessonDone}
          className="rounded-lg bg-emerald-600 px-4 py-2 font-medium text-white hover:bg-emerald-700"
        >
          Mark next lesson done
        </button>
        <button
          type="button"
          onClick={resetProgress}
          className="rounded-lg bg-slate-200 px-4 py-2 font-medium text-slate-800 hover:bg-slate-300"
        >
          Reset to 61
        </button>
      </div>
      <p className="mt-3 text-sm text-slate-500">
        Each click replaces the object with {'{ ...prev, lessonsDone: prev.lessonsDone + 1 }'} —
        the other fields stay untouched.
      </p>
    </div>
  )
}

export default StudentProfile
