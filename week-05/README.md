# Week 05 — Full Stack Development with MERN

Lesson range: **Lessons 109-135** (Week 5, Quiz week).
Batch 1 done: **Lessons 109-115** (25 Dec 2026).
Batch 2 done: **Lessons 116-122** (27 Dec 2026) — Week 5 progress **14/27**.
Batch 3 done: **Lessons 123-129** (29 Dec 2026) — Week 5 progress **21/27**.
Batch 4 done: **Lessons 130-135** (30 Dec 2026) — **Week 5 COMPLETE 27/27**.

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

## Batch 2 — Lessons 116-122 (27 Dec 2026)

| Lesson | Topic | Practice |
|---|---|---|
| 116 | Error Handling Part 2 | `AppError` (operational errors), `asyncHandler`, central handler maps bad JSON / multer / validation errors, unknown errors hidden as generic 500, stack only outside production |
| 117 | Environment Variables | `src/config/env.js` + dotenv, validated config (PORT, NODE_ENV, CORS_ORIGINS, UPLOAD_MAX_BYTES, JSON_BODY_LIMIT), `.env.example`, `.env` git-ignored |
| 118 | File Uploads Part 1 | Multer disk storage to `uploads/`, generated safe filenames, `POST /api/uploads` (field `attachment`), `GET /api/uploads` metadata list |
| 119 | File Uploads Part 2 | File-size limit from env (413), type allow-list png/jpg/gif/pdf/txt (415), no-file 400, server path never returned |
| 120 | Input Validation Part 1 | express-validator chains for body/params/query (title length, priority enum, positive-int id) |
| 121 | Input Validation Part 2 | Sanitizers (trim, escape, toInt/toBoolean), 422 with per-field details, empty-update rejected |
| 122 | Security Best Practices | Helmet headers, CORS allow-list from env, per-IP rate limit (429), `x-powered-by` disabled, small JSON body limit |

App: `express-routing-api/` — Node.js + Express 5, in-memory tasks API.
Verified 27 Dec 2026: `npm test` **14/14 passed**.

## Batch 3 — Lessons 123-129 (29 Dec 2026)

| Lesson | Topic | Practice |
|---|---|---|
| 123 | Project: Blog API (Part 1) | New `blog-api/` app — Express + `/api/posts` routes |
| 124 | Project: Blog API (Part 2) | Controllers + repository layer, REST CRUD for posts |
| 125 | Project: Blog API (Part 3) | Published filter, 201 + Location, 404/409/422 errors, central error handler |
| 126 | NoSQL Concepts | Documents/collections instead of rows/tables, modelled in the BlogPost schema |
| 127 | MongoDB Atlas Setup | `src/config/db.js` + `.env.example` (`MONGODB_URI`); Atlas steps in `blog-api/README.md` |
| 128 | Mongoose Introduction | Mongoose model; every write validated via `doc.validate()` |
| 129 | Schemas & Models | Field types/required/defaults/min-max, slug pre-validate hook, `publish()` method, `summary` virtual, timestamps |

App: `blog-api/` — Node.js + Express 5 + Mongoose 8. No Atlas cluster is
connected in this environment, so storage is an in-memory repository while
validation runs through the real Mongoose schema.
Verified 29 Dec 2026: `npm test` **8/8 passed**.

## Batch 4 — Lessons 130-135 (30 Dec 2026)

| Lesson | Topic | Practice |
|---|---|---|
| 130 | CRUD Operations | `blog-api/` full CRUD + `PATCH` partial update (merge + re-validate, slug regenerates on rename) |
| 131 | Querying Data | Search/tag/author/authorId/category/minViews/published filters, sort, page/limit pagination with `meta`; `byTag` query helper |
| 132 | Data Relationships | `Author` model + `/api/authors`, post `authorId` reference, populated `authorDetails`, author-with-posts, unknown author → 422 |
| 133 | Data Validation | Category enum, max-5-tags validator, integer views, positive authorId, author email format |
| 134 | Middleware & Hooks | `pre("validate")` slug/tag-normalise/wordCount, `post("validate")` stamp, `publishedFilter()` static |
| 135 | Advanced Queries | `GET /api/posts/stats/summary` aggregation grouping by category/tag/author, totals, average views, top viewed, distinct tags |

App: `blog-api/` extended. Verified 30 Dec 2026: `npm test` **14/14 passed**.
**Week 5 COMPLETE: 27/27 lessons (109-135).**

## How to run

```bash
cd express-routing-api
npm install
cp .env.example .env   # optional, defaults work without it
npm start
npm test
```
