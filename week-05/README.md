# Week 05 — Full Stack Development with MERN

Lesson range: **Lessons 109-135** (Week 5, Quiz week).
Batch 1 done: **Lessons 109-115** (25 Dec 2026) — Week 5 progress **7/27**.

## Batch 1 — Lessons 109-115 (25 Dec 2026)

| Lesson | Topic | Practice |
|---|---|---|
| 109 | Routing Basics | Method + path routes on the app (`GET /`, `GET /health`) and router |
| 110 | Express Router | `src/routes/taskRoutes.js` mounted at `/api/tasks` |
| 111 | Controller Pattern | `src/controllers/taskController.js` — handlers separate from routes |
| 112 | Request Object | `req.params`, `req.query`, `req.body`, `req.headers` used in controllers/middleware |
| 113 | Response Object | `res.status().json()`, `res.set()`, `res.location()`, `res.send()` |
| 114 | Custom Middleware | Request logger (X-Request-Time) + JSON content-type guard (415) |
| 115 | Error Handling Part 1 | 404 handler + central 4-arg error handler, `next(err)` from controllers |

App: `express-routing-api/` — Node.js + Express 5, in-memory tasks API.

## How to run

```bash
cd express-routing-api
npm install
npm start
npm test
```
