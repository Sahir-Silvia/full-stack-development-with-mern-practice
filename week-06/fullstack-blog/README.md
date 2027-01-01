# Fullstack Blog — Week 6 Practice (Lessons 136-142)

Full Stack Development with MERN, DigiSkills Batch-05, Week 6 Batch 1
(1 Jan 2027).

| Lesson | Topic | Practice |
|---|---|---|
| 136 | Indexing | `src/models/Post.js` — unique slug, compound author+createdAt and category+views, multikey tags, text index on title/content |
| 137 | Aggregation | `src/data/store.js` — stats by category ($match/$group/$sort), top tags ($unwind/$group/$limit), top authors |
| 138-140 | Project Integration with Backend Parts 1-3 | Express API (`src/app.js`) + Axios client (`src/client/apiClient.js`) wired end to end |
| 141 | HTTP Clients Overview | Fetch vs Axios notes in `src/client/apiClient.js` |
| 142 | Axios Setup | `axios.create` instance, baseURL, timeout, request/response interceptors, error normalisation |

Honest note: no MongoDB Atlas cluster is connected in this environment.
The API runs on an in-memory repository; writes are validated through the
real Mongoose schema and aggregation helpers mirror the exact pipeline
stages, so they move to `Post.aggregate([...])` unchanged with a cluster.

## Run

```bash
npm install
npm test     # node --test, 9 tests
npm start    # API on http://localhost:3000
```

Endpoints: `GET /api/posts` (?category=&tag=&search=),
`GET /api/posts/:slug`, `POST /api/posts`,
`GET /api/posts/stats/by-category`, `/stats/top-tags`, `/stats/top-authors`.
