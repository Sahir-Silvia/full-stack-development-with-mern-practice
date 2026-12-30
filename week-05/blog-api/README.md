# Blog API — Full Stack Development with MERN, Week 5 (Lessons 123-135)

Practice for Batch 3 (29 Dec 2026, Lessons 123-129) and Batch 4
(30 Dec 2026, Lessons 130-135) of Week 5:

| Lesson | Topic | Practice |
|---|---|---|
| 123 | Project: Blog API (Part 1) | Express app + `/api/posts` routes (`src/routes/postRoutes.js`) |
| 124 | Project: Blog API (Part 2) | Controllers + repository layer, REST CRUD (`src/controllers/`, `src/repositories/`) |
| 125 | Project: Blog API (Part 3) | Published filter, 201 + Location, 404/409/422 error responses, central error handler |
| 126 | NoSQL Concepts | Documents/collections instead of rows/tables — modelled in `src/models/BlogPost.js` comments and seed data |
| 127 | MongoDB Atlas Setup | `src/config/db.js` connects with `MONGODB_URI`; Atlas steps below; `.env.example` |
| 128 | Mongoose Introduction | Mongoose installed; model registration, `doc.validate()` used for every write |
| 129 | Schemas & Models | Schema types/required/defaults/min-max, slug pre-validate hook, `publish()` instance method, `summary` virtual, timestamps |
| 130 | CRUD Operations | Full create/read/update/delete + `PATCH` partial update (merged + re-validated, slug regenerates on rename) |
| 131 | Querying Data | `?search=&tag=&author=&authorId=&category=&minViews=&published=&sort=&page=&limit=` with pagination `meta`; `byTag` query helper |
| 132 | Data Relationships | `Author` model/collection, post `authorId` reference, populated `authorDetails`, `GET /api/authors/:id` returns author + posts, unknown author → 422 |
| 133 | Data Validation | Category enum, max-5-tags custom validator, integer views, positive authorId, author email format — all 422 with field details |
| 134 | Middleware & Hooks | `pre("validate")` slug + tag normalisation + `wordCount`, `post("validate")` stamp, `publishedFilter()` static |
| 135 | Advanced Queries | `GET /api/posts/stats/summary` — aggregation-style grouping by category/tag/author, totals, average views, top viewed, distinct tags |

## MongoDB Atlas setup (Lesson 127)

1. Create a free cluster at MongoDB Atlas.
2. Create a database user (username + password).
3. In Network Access, allow your IP address.
4. Copy the connection string into `.env` as `MONGODB_URI` (see `.env.example`). Never commit the real URI.

No Atlas cluster is connected in this practice environment, so without
`MONGODB_URI` the API runs on an in-memory repository — but every create
and update is still validated through the real Mongoose schema, and the
tests prove the schema rules. Set `MONGODB_URI` to connect for real.

## Run

```bash
npm install
npm start        # http://localhost:3000
npm test         # node --test
```

## Endpoints

- `GET /api/posts` — query: `published`, `search`, `tag`, `author`, `authorId`, `category`, `minViews`, `sort` (e.g. `-views`), `page`, `limit`; `X-Total-Count` header + pagination `meta`
- `GET /api/posts/stats/summary` — aggregation summary (Lesson 135)
- `GET /api/posts/:id` — includes populated `authorDetails`
- `POST /api/posts` — `{ title, content, author?, authorId?, category?, tags?, published? }`, slug auto-generated
- `PUT /api/posts/:id` / `PATCH /api/posts/:id` (partial)
- `DELETE /api/posts/:id`
- `GET /api/authors`, `GET /api/authors/:id` (author + posts), `POST /api/authors`

Verified 30 Dec 2026: `npm test` **14/14 passed** (8 Batch 3 + 6 Batch 4).
