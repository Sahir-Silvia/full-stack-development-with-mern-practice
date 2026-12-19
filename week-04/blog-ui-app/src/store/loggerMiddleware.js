// Lesson 98 Async Logic & Middleware: middleware sits between
// dispatch(action) and the reducer — (store) => (next) => (action).
// This logger records every action type (and logs it in dev), then
// passes the action on with next(action). Async thunks also work
// through middleware (redux-thunk is included by Redux Toolkit).
const actionLog = []

export function getActionLog() {
  return [...actionLog]
}

export function clearActionLog() {
  actionLog.length = 0
}

export const loggerMiddleware = () => (next) => (action) => {
  if (action && typeof action.type === 'string') {
    actionLog.push(action.type)
    if (actionLog.length > 50) actionLog.shift()
  }
  return next(action)
}
