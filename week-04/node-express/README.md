# Node + Express Practice — FSD404 Week 4, Batch 4 (Lessons 103-108)

| Lesson | Topic | Practice |
|---|---|---|
| 103 | Node.js Modules Part 1 | `src/math.js` — local CommonJS module, `module.exports` + `require()` |
| 104 | Node.js Modules Part 2 | `src/greeter.js` — `exports.*` named exports, module requiring a module; `src/esm-demo.mjs` — ES module `import`/`export`, importing CommonJS from ESM |
| 105 | npm Basics | `package.json` — `npm init` fields, `dependencies` (express), scripts: `start`, `dev` (`node --watch`), `test` |
| 106 | Express Setup | `src/app.js` builds the app, `src/server.js` listens on `PORT` (default 3000) |
| 107 | Express Middleware Basics | `src/middleware.js` — application-level `requestLogger`, route-level `requireApiKey`, 4-argument `errorHandler`; middleware order matters |
| 108 | Built-in Middleware | `express.json()`, `express.urlencoded()`, `express.static()` serving `public/` |

## Routes

- `GET /` — greeting JSON (logger middleware adds `x-request-time` header)
- `GET /api/marks?marks=80,90,70` — average + grade from local modules
- `POST /api/echo` — JSON body parsed by `express.json()`
- `POST /api/form` — form body parsed by `express.urlencoded()`
- `GET /index.html` — static file from `public/`
- `GET /api/private` — needs header `x-api-key: practice-key` (route middleware)
- `GET /api/boom` — deliberate error, handled by error middleware

## How to run

```bash
npm install
npm start        # http://localhost:3000
npm test         # node --test, 8 tests
node src/esm-demo.mjs
```

## Verification (21 Dec 2026)

- `npm install` — OK (65 packages, express ^5.3.0).
- `npm test` — **8/8 passed** (modules, logger header, marks route, JSON body, form body, static file, api-key middleware block/allow, error handler + 404).
- `node src/esm-demo.mjs` — ran, `doubled(21) = 42`.
- `node_modules/` git-ignored, not tracked.
