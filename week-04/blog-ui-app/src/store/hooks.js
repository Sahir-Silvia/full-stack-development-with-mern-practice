// Lesson 97 Redux Hooks: useSelector reads state, useDispatch sends
// actions. Wrapping them in app-specific hooks (the pattern Redux
// Toolkit recommends, and the JS equivalent of typed hooks in TS)
// gives components one import and one place to change later.
import { useDispatch, useSelector } from 'react-redux'

export const useAppDispatch = () => useDispatch()
export const useAppSelector = (selector) => useSelector(selector)
