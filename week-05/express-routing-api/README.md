# Express Routing API — Week 5 Practice

Full Stack Development with MERN (FSD404), Week 5.
Batch 1, Lessons 109-115 (25 Dec 2026): Routing Basics, Express Router,
Controller Pattern, Request Object, Response Object, Custom Middleware,
Error Handling Part 1.
Batch 2, Lessons 116-122 (27 Dec 2026): Error Handling Part 2,
Environment Variables, File Uploads Parts 1-2, Input Validation
Parts 1-2, Security Best Practices.

## Structure

- `src/app.js` — app setup, security middleware, router mounting, error handlers last
- `src/server.js` — entry point (config from env)
- `src/config/env.js` — Lesson 117: validated environment config (dotenv)
- `src/routes/taskRoutes.js` — Express Router for `/api/tasks` (+ validation)
- `src/routes/uploadRoutes.js` — Lessons 118-119: `/api/uploads`
- `src/controllers/taskController.js` — task handlers (AppError + asyncHandler)
- `src/controllers/uploadController.js` — upload metadata handlers
- `src/validators/taskValidators.js` — Lessons 120-121: validation chains
- `src/middleware/customMiddleware.js` — request logger + JSON content-type guard
- `src/middleware/validate.js` — 422 validation responses with field details
- `src/middleware/upload.js` — multer storage, size limit, type allow-list
- `src/middleware/security.js` — Lesson 122: helmet, CORS allow-list, rate limit
- `src/middleware/errorHandler.js` — Lessons 115-116: 404 + central error handler
- `src/utils/AppError.js`, `src/utils/asyncHandler.js` — Lesson 116 helpers
- `src/data/tasks.js` — in-memory sample tasks
- `.env.example` — documented env names (copy to `.env`; `.env` is git-ignored)
- `test/app.test.js` — node:test suite (14 tests)

## Routes

| Method | Path | Purpose |
|---|---|---|
| GET | `/` | Welcome JSON |
| GET | `/health` | Plain-text OK |
| GET | `/api/tasks?priority=&completed=` | List + filter tasks (validated query) |
| POST | `/api/tasks` | Create task (201 + Location, validated body) |
| GET | `/api/tasks/:id` | One task (validated id) |
| PUT | `/api/tasks/:id` | Update task (validated, empty update rejected) |
| DELETE | `/api/tasks/:id` | Delete task |
| POST | `/api/uploads` | Upload one file, multipart field `attachment` (png/jpg/gif/pdf/txt, size limit from env) |
| GET | `/api/uploads` | List uploaded-file metadata |

## Run

```bash
npm install
cp .env.example .env   # optional, defaults work without it
npm start
npm test
```
