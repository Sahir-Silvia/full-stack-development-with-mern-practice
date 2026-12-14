import { useLocalStorage } from '../hooks/useLocalStorage.js'
import { useToggle } from '../hooks/useToggle.js'
import { useFetch } from '../hooks/useFetch.js'
import Button from './ui/Button.jsx'
import Card from './ui/Card.jsx'
import Badge from './ui/Badge.jsx'

// Batch 4 — Custom hooks demo: three hooks from src/hooks/ used in one
// component. Each hook hides its useState/useEffect logic; this
// component only consumes the returned values.
export default function CustomHooksDemo() {
  // useLocalStorage: name survives a page reload.
  const [name, setName] = useLocalStorage('fsd404-week3-name', '')
  // useToggle: boolean + named actions.
  const [showDetails, { toggle }] = useToggle(false)
  // useFetch: Batch 3 fetch pattern as a reusable hook.
  const { data: post, loading, error } = useFetch(
    'https://jsonplaceholder.typicode.com/posts/1',
  )

  return (
    <div className="space-y-4">
      <Card title="useLocalStorage + useToggle">
        <label className="mb-1 block text-sm font-medium text-slate-700">
          Your name (saved in localStorage — reload the page, it stays)
        </label>
        <input
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder="Type your name"
          className="mb-3 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
        />
        <div className="flex items-center gap-3">
          <Button variant="secondary" onClick={toggle}>
            {showDetails ? 'Hide details' : 'Show details'}
          </Button>
          {name && <Badge color="green">Hello, {name}</Badge>}
        </div>
        {showDetails && (
          <p className="mt-3">
            Details are visible because useToggle returned true. The hook
            owns the boolean state; this component only calls toggle().
          </p>
        )}
      </Card>

      <Card title="useFetch">
        {loading && <p>Loading post from JSONPlaceholder…</p>}
        {error && <p className="text-red-600">Error: {error}</p>}
        {post && (
          <>
            <p className="font-medium text-slate-900">{post.title}</p>
            <p className="mt-1">{post.body}</p>
          </>
        )}
      </Card>
    </div>
  )
}
