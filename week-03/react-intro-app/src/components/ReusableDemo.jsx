import { useState } from 'react'
import Button from './ui/Button.jsx'
import Card from './ui/Card.jsx'
import Badge from './ui/Badge.jsx'

// Batch 4 — Reusable components demo: the same Button/Card/Badge
// components are reused with different props (variant, color, children,
// footer) instead of duplicating markup and classes.
export default function ReusableDemo() {
  const [message, setMessage] = useState('No button pressed yet.')

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <Card
        title="Reusable Button variants"
        footer={<Badge color="indigo">components/ui/Button.jsx</Badge>}
      >
        <div className="flex flex-wrap gap-2">
          <Button onClick={() => setMessage('Primary pressed.')}>Primary</Button>
          <Button variant="secondary" onClick={() => setMessage('Secondary pressed.')}>
            Secondary
          </Button>
          <Button variant="danger" onClick={() => setMessage('Danger pressed.')}>
            Danger
          </Button>
          <Button disabled>Disabled</Button>
        </div>
        <p className="mt-3">{message}</p>
      </Card>

      <Card
        title="Reusable Card + Badge"
        footer={
          <div className="flex gap-2">
            <Badge color="green">done</Badge>
            <Badge color="amber">pending</Badge>
            <Badge color="slate">draft</Badge>
          </div>
        }
      >
        This card body is passed as <code>children</code>; the badges above
        are the card <code>footer</code>. Same shell, different content.
      </Card>
    </div>
  )
}
