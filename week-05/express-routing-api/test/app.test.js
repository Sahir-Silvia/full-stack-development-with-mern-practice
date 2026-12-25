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

test("POST /api/tasks creates with 201 + Location; bad body gives 400", async () => {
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
  assert.equal(bad.status, 400);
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
