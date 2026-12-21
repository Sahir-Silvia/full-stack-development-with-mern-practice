// Verification for Lessons 103-108 practice — run with: npm test
const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const app = require('../src/app');
const { add, average } = require('../src/math');
const { greet, marksSummary } = require('../src/greeter');

let server;
let base;

before(async () => {
  await new Promise((resolve) => {
    server = app.listen(0, resolve);
  });
  base = `http://127.0.0.1:${server.address().port}`;
});

after(() => server.close());

test('L103-104 modules: math + greeter', () => {
  assert.equal(add(2, 3), 5);
  assert.equal(average([80, 90, 70]), 80);
  assert.equal(average([]), 0);
  assert.match(greet('Sir'), /Sir/);
  assert.deepEqual(marksSummary([80, 90, 70]), { count: 3, average: 80, grade: 'A' });
});

test('L106-107 GET / runs logger middleware', async () => {
  const res = await fetch(`${base}/`);
  assert.equal(res.status, 200);
  assert.ok(res.headers.get('x-request-time'));
  const body = await res.json();
  assert.match(body.message, /Sir/);
});

test('GET /api/marks uses query + local modules', async () => {
  const res = await fetch(`${base}/api/marks?marks=60,60,60`);
  assert.deepEqual(await res.json(), { count: 3, average: 60, grade: 'B' });
});

test('L108 express.json() parses JSON body', async () => {
  const res = await fetch(`${base}/api/echo`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ topic: 'middleware' }),
  });
  assert.equal(res.status, 201);
  assert.deepEqual(await res.json(), { received: { topic: 'middleware' } });
});

test('L108 express.urlencoded() parses form body', async () => {
  const res = await fetch(`${base}/api/form`, {
    method: 'POST',
    headers: { 'content-type': 'application/x-www-form-urlencoded' },
    body: 'name=Emmanueil&course=FSD404',
  });
  assert.deepEqual(await res.json(), { name: 'Emmanueil', course: 'FSD404' });
});

test('L108 express.static() serves public/index.html', async () => {
  const res = await fetch(`${base}/index.html`);
  assert.equal(res.status, 200);
  assert.match(await res.text(), /express\.static/);
});

test('L107 route middleware blocks without api key, allows with it', async () => {
  assert.equal((await fetch(`${base}/api/private`)).status, 401);
  const ok = await fetch(`${base}/api/private`, { headers: { 'x-api-key': 'practice-key' } });
  assert.equal(ok.status, 200);
});

test('error-handling middleware + 404 handler', async () => {
  const boom = await fetch(`${base}/api/boom`);
  assert.equal(boom.status, 418);
  assert.match((await boom.json()).error, /Practice error/);
  assert.equal((await fetch(`${base}/nope`)).status, 404);
});
