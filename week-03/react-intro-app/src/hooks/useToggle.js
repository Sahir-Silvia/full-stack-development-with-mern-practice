import { useCallback, useState } from 'react'

// Batch 4 — Custom hooks: boolean state with named actions instead of
// repeating setX((prev) => !prev) in every component.
export function useToggle(initialValue = false) {
  const [value, setValue] = useState(initialValue)

  const toggle = useCallback(() => setValue((prev) => !prev), [])
  const setTrue = useCallback(() => setValue(true), [])
  const setFalse = useCallback(() => setValue(false), [])

  return [value, { toggle, setTrue, setFalse }]
}
