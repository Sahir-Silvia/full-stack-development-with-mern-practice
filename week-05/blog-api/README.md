# Blog API — Full Stack Development with MERN, Week 5 (Lessons 123-129)

Practice for Batch 3 of Week 5 (29 Dec 2026):

| Lesson | Topic | Practice |
|---|---|---|
| 123 | Project: Blog API (Part 1) | Express app + `/api/posts` routes (`src/routes/postRoutes.js`) |
| 124 | Project: Blog API (Part 2) | Controllers + repository layer, REST CRUD (`src/controllers/`, `src/repositories/`) |
| 125 | Project: Blog API (Part 3) | Published filter, 201 + Location, 404/409/422 error responses, central error handler |
| 126 | NoSQL Concepts | Documents/collections instead of rows/tables — modelled in `src/models/BlogPost.js` comments and seed data |
| 127 | MongoDB Atlas Setup | `src/config/db.js` connects with `MONGODB_URI`; Atlas steps below; `.env.example` |
| 128 | Mongoose Introduction | Mongoose installed; model registration, `doc.validate()` used for every write |
| 129 | Schemas & Models | Schema types/required/defaults/min-max, slug pre-validate hook, `publish()` instance method, `summary` virtual, timestamps |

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

- `GET /api/posts` — list (`?published=true|false` filter, `X-Total-Count` header)
- `GET /api/posts/:id`
- `POST /api/posts` — `{ title, content, author?, tags?, published? }`, slug auto-generated
- `PUT /api/posts/:id`
- `DELETE /api/posts/:id`
