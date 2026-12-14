import { Link } from 'react-router-dom'
import Card from '../components/ui/Card.jsx'

// Batch 4 — React Router catch-all route (path="*"): any URL that does
// not match a declared route lands here instead of a blank page.
export default function NotFoundPage() {
  return (
    <Card title="404 — Page not found">
      <p className="mb-3">
        This URL does not match any route in the app.
      </p>
      <Link to="/" className="font-medium text-indigo-700 hover:underline">
        Go back home
      </Link>
    </Card>
  )
}
