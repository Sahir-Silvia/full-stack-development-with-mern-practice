import { Link, useNavigate, useParams } from 'react-router-dom'
import Button from '../components/ui/Button.jsx'
import Card from '../components/ui/Card.jsx'
import Badge from '../components/ui/Badge.jsx'

// Batch 4 — React Router dynamic route: the route is /topics/:number,
// useParams() reads the value from the URL, and useNavigate() moves
// programmatically (here: back to the Batch 4 page).
const topicDetails = {
  76: 'Install react-router-dom, wrap the app in BrowserRouter, and declare Routes/Route pairs that map URLs to page components.',
  77: 'Navigate without a page reload: Link and NavLink for clickable navigation (NavLink knows when it is active), useNavigate for programmatic moves.',
  78: 'Dynamic segments like /topics/:number capture part of the URL; useParams reads it. A * route catches unknown URLs (404 page).',
  79: 'Context API shares values (theme, user, language) with the whole tree via createContext + Provider + useContext — no prop drilling.',
  80: 'Reusable components (Button, Card, Badge) take variant/children props so the same shell serves many places with consistent styling.',
  81: 'Custom hooks (useLocalStorage, useToggle, useFetch) extract stateful logic into reusable functions whose names start with "use".',
}

export default function TopicDetailPage() {
  const { number } = useParams()
  const navigate = useNavigate()
  const detail = topicDetails[number]

  return (
    <Card
      title={`Lesson ${number}`}
      footer={
        <div className="flex gap-2">
          <Button onClick={() => navigate('/batch4')}>Back to Batch 4</Button>
          <Link
            to="/"
            className="rounded-lg bg-slate-200 px-4 py-2 text-sm font-medium text-slate-800 hover:bg-slate-300"
          >
            Home
          </Link>
        </div>
      }
    >
      <Badge color="indigo">/topics/{number}</Badge>
      <p className="mt-3">
        {detail ?? 'No detail written for this lesson number yet.'}
      </p>
    </Card>
  )
}
