import { Link } from 'react-router-dom'
import ContextDemo from '../components/ContextDemo.jsx'
import ReusableDemo from '../components/ReusableDemo.jsx'
import CustomHooksDemo from '../components/CustomHooksDemo.jsx'
import Badge from '../components/ui/Badge.jsx'

// Batch 4 (Lessons 76-81): React Router, Context API, reusable
// components, custom hooks. This page itself is reached through a route
// (/batch4) — see the <Routes> setup in App.jsx. The topic links below
// use a dynamic route segment: /topics/:number
const batch4Topics = [
  { number: 76, title: 'React Router — setup & routes' },
  { number: 77, title: 'React Router — navigation & links' },
  { number: 78, title: 'React Router — dynamic routes & params' },
  { number: 79, title: 'Context API' },
  { number: 80, title: 'Reusable components' },
  { number: 81, title: 'Custom hooks' },
]

export default function Batch4Page() {
  return (
    <div className="space-y-6">
      <section>
        <h2 className="mb-2 text-xl font-semibold text-slate-900">
          Batch 4 interactive practice (Lessons 76–81)
        </h2>
        <p className="mb-4 text-sm text-slate-600">
          You reached this page through React Router. Open a topic to see a
          dynamic route (<code>/topics/:number</code>) read its parameter
          with <code>useParams</code>:
        </p>
        <ul className="space-y-2">
          {batch4Topics.map((topic) => (
            <li key={topic.number}>
              <Link
                to={`/topics/${topic.number}`}
                className="flex items-center gap-2 rounded-lg bg-white px-4 py-2 text-sm font-medium text-indigo-700 ring-1 ring-slate-200 hover:bg-indigo-50"
              >
                <Badge>Lesson {topic.number}</Badge>
                {topic.title}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2 className="mb-4 text-xl font-semibold text-slate-900">
          Context API
        </h2>
        <ContextDemo />
      </section>

      <section>
        <h2 className="mb-4 text-xl font-semibold text-slate-900">
          Reusable components
        </h2>
        <ReusableDemo />
      </section>

      <section>
        <h2 className="mb-4 text-xl font-semibold text-slate-900">
          Custom hooks
        </h2>
        <CustomHooksDemo />
      </section>
    </div>
  )
}
