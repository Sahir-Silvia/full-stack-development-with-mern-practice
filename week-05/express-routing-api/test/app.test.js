const { test, before, after } = require("node:test");
const assert = require("node:assert/strict");
const app = require("../src/app");

let server;
let base;
before(async () => {
  await new Promise((resolve) => { server = app.listen(0, resolve); });
  base = `http://127.0.0.1:${server.address().port}`;
});
after(() => server.close());

test("GET / returns welcome JSON with request time header", async () => {
  const res = await fetch(`${base}/`);
  assert.equal(res.status, 200);
  assert.ok(res.headers.get("x-request-time"));
  const body = await res.json();
  assert.equal(body.success, true);
});

test("GET /api/tasks lists tasks and supports query filter", async () => {
  const res = await fetch(`${base}/api/tasks?priority=high`);
  assert.equal(res.status, 200);
  assert.equal(res.headers.get("x-total-count"), "1");
  const body = await res.json();
  assert.equal(body.data[0].title, "Learn Express routing");
});

test("GET /api/tasks/:id uses route params; missing id gives 404 error JSON", async () => {
  const ok = await fetch(`${base}/api/tasks/2`);
  assert.equal(ok.status, 200);
  const missing = await fetch(`${base}/api/tasks/999`);
  assert.equal(missing.status, 404);
  const body = await missing.json();
  assert.equal(body.success, false);
  assert.match(body.error, /not found/);
});

test("POST /api/tasks creates with 201 + Location; bad body gives 422 validation", async () => {
  const res = await fetch(`${base}/api/tasks`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ title: "New practice task", priority: "low" }),
  });
  assert.equal(res.status, 201);
  assert.match(res.headers.get("location"), /^\/api\/tasks\/\d+$/);
  const bad = await fetch(`${base}/api/tasks`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ priority: "urgent" }),
  });
  assert.equal(bad.status, 422);
});

test("POST without JSON content-type is blocked by custom middleware (415)", async () => {
  const res = await fetch(`${base}/api/tasks`, {
    method: "POST",
    headers: { "content-type": "text/plain" },
    body: "title=hello",
  });
  assert.equal(res.status, 415);
});

test("PUT updates and DELETE removes a task", async () => {
  const put = await fetch(`${base}/api/tasks/3`, {
    method: "PUT",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ completed: true }),
  });
  assert.equal(put.status, 200);
  assert.equal((await put.json()).data.completed, true);
  const del = await fetch(`${base}/api/tasks/3`, { method: "DELETE" });
  assert.equal(del.status, 200);
  const gone = await fetch(`${base}/api/tasks/3`);
  assert.equal(gone.status, 404);
});

test("unknown route returns 404 error JSON", async () => {
  const res = await fetch(`${base}/no-such-route`);
  assert.equal(res.status, 404);
  const body = await res.json();
  assert.equal(body.success, false);
});

// ---- Week 5 Batch 2 (Lessons 116-122, 27 Dec 2026) ----

test("Lesson 116: AppError is operational; asyncHandler forwards rejections", async () => {
  const { AppError } = require("../src/utils/AppError");
  const { asyncHandler } = require("../src/utils/asyncHandler");
  const err = new AppError("Nope", 418, [{ field: "x" }]);
  assert.equal(err.status, 418);
  assert.equal(err.isOperational, true);
  const forwarded = await new Promise((resolve) => {
    asyncHandler(async () => { throw err; })({}, {}, resolve);
  });
  assert.equal(forwarded, err);
});

test("Lesson 116: malformed JSON gives clean 400, not 500", async () => {
  const res = await fetch(`${base}/api/tasks`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: "{not json",
  });
  assert.equal(res.status, 400);
  assert.match((await res.json()).error, /not valid JSON/);
});

test("Lesson 117: env config has safe defaults and a secret-free summary", () => {
  const { config, configSummary } = require("../src/config/env");
  assert.ok(config.port > 0);
  assert.ok(config.uploadMaxBytes > 0);
  assert.ok(Array.isArray(config.corsOrigins) && config.corsOrigins.length > 0);
  assert.deepEqual(Object.keys(configSummary()).sort(),
    ["corsOrigins", "jsonBodyLimit", "nodeEnv", "port", "uploadMaxBytes"]);
});

test("Lessons 118-119: upload a text file, list it, reject bad type and no file", async () => {
  const form = new FormData();
  form.append("attachment", new Blob(["hello upload"], { type: "text/plain" }), "note.txt");
  const res = await fetch(`${base}/api/uploads`, { method: "POST", body: form });
  assert.equal(res.status, 201);
  const body = await res.json();
  assert.equal(body.data.originalName, "note.txt");
  assert.match(body.data.storedName, /\.txt$/);
  assert.equal(body.data.sizeBytes, 12);
  assert.ok(!("path" in body.data), "server path must not leak");

  const list = await fetch(`${base}/api/uploads`);
  assert.equal(list.status, 200);
  assert.ok((await list.json()).count >= 1);

  const badForm = new FormData();
  badForm.append("attachment", new Blob(["MZ"], { type: "application/x-msdownload" }), "evil.exe");
  const bad = await fetch(`${base}/api/uploads`, { method: "POST", body: badForm });
  assert.equal(bad.status, 415);

  const empty = await fetch(`${base}/api/uploads`, { method: "POST", body: new FormData() });
  assert.equal(empty.status, 400);
});

test("Lessons 120-121: validation rejects short title, bad id, bad query, empty update with details", async () => {
  const short = await fetch(`${base}/api/tasks`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ title: "ab" }),
  });
  assert.equal(short.status, 422);
  const shortBody = await short.json();
  assert.equal(shortBody.error, "Validation failed");
  assert.ok(shortBody.details.some((d) => d.field === "title"));

  const badId = await fetch(`${base}/api/tasks/abc`);
  assert.equal(badId.status, 422);

  const badQuery = await fetch(`${base}/api/tasks?priority=urgent`);
  assert.equal(badQuery.status, 422);

  const emptyUpdate = await fetch(`${base}/api/tasks/1`, {
    method: "PUT",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({}),
  });
  assert.equal(emptyUpdate.status, 422);

  const xss = await fetch(`${base}/api/tasks`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ title: "<script>alert(1)</script> task" }),
  });
  assert.equal(xss.status, 201);
  assert.ok(!(await xss.json()).data.title.includes("<script>"), "title must be escaped");
});

test("Lesson 122: security headers present, x-powered-by hidden, CORS allow-list enforced", async () => {
  const res = await fetch(`${base}/`);
  assert.equal(res.headers.get("x-powered-by"), null);
  assert.equal(res.headers.get("x-content-type-options"), "nosniff");
  assert.ok(res.headers.get("content-security-policy"));

  const allowed = await fetch(`${base}/`, { headers: { origin: "http://localhost:3000" } });
  assert.equal(allowed.headers.get("access-control-allow-origin"), "http://localhost:3000");

  const blocked = await fetch(`${base}/`, { headers: { origin: "https://evil.example" } });
  assert.equal(blocked.status, 403);
});

test("Lesson 122: rate limiter blocks after the limit with 429", async () => {
  const { rateLimit } = require("../src/middleware/security");
  const limiter = rateLimit({ windowMs: 60_000, max: 2 });
  const run = () => new Promise((resolve) => {
    const res = { set() {} };
    limiter({ ip: "203.0.113.9" }, res, (err) => resolve(err || null));
  });
  assert.equal(await run(), null);
  assert.equal(await run(), null);
  const third = await run();
  assert.equal(third.status, 429);
});
