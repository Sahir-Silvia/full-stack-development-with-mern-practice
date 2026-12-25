# Express Routing API — Week 5 Practice

Full Stack Development with MERN (FSD404), Week 5 Batch 1, Lessons 109-115
(25 Dec 2026): Routing Basics, Express Router, Controller Pattern,
Request Object, Response Object, Custom Middleware, Error Handling Part 1.

## Structure

- `src/app.js` — app setup, basic routes, router mounting, error handlers last
- `src/server.js` — entry point (PORT env, default 3000)
- `src/routes/taskRoutes.js` — Express Router for `/api/tasks`
- `src/controllers/taskController.js` — controller functions (req/res handling)
- `src/middleware/customMiddleware.js` — request logger + JSON content-type guard
- `src/middleware/errorHandler.js` — 404 handler + central error handler
- `src/data/tasks.js` — in-memory sample tasks
- `test/app.test.js` — node:test suite (7 tests)

## Routes

| Method | Path | Purpose |
|---|---|---|
| GET | `/` | Welcome JSON |
| GET | `/health` | Plain-text OK |
| GET | `/api/tasks?priority=&completed=` | List + filter tasks |
| POST | `/api/tasks` | Create task (201 + Location) |
| GET | `/api/tasks/:id` | One task |
| PUT | `/api/tasks/:id` | Update task |
| DELETE | `/api/tasks/:id` | Delete task |

## Run

```bash
npm install
npm start
npm test
```
