const { test, before, after } = require("node:test");
const assert = require("node:assert/strict");
const app = require("../src/app");
const { BlogPost, slugify } = require("../src/models/BlogPost");
const { resetPosts } = require("../src/repositories/postRepository");

let server;
let base;
before(async () => {
  resetPosts();
  await new Promise((resolve) => {
    server = app.listen(0, resolve);
  });
  base = `http://127.0.0.1:${server.address().port}`;
});
after(() => server.close());

function postJson(path, body, method = "POST") {
  return fetch(`${base}${path}`, {
    method,
    headers: { "content-type": "application/json" },
    body: JSON.stringify(body),
  });
}

// Lesson 129: schema defaults, slug hook, virtual, instance method.
test("BlogPost schema applies defaults, slug hook, summary virtual, publish()", async () => {
  const doc = new BlogPost({
    title: "Hello NoSQL World!",
    content: "Documents instead of rows — that is the NoSQL idea in one line.",
  });
  await doc.validate();
  assert.equal(doc.slug, "hello-nosql-world");
  assert.equal(doc.author, "Emmanueil James");
  assert.equal(doc.published, false);
  assert.equal(doc.views, 0);
  assert.deepEqual([...doc.tags], []);
  assert.ok(doc.summary.endsWith("..."));
  doc.publish();
  assert.equal(doc.published, true);
  assert.equal(slugify("  Schemas & Models  "), "schemas-models");
});

// Lesson 129: schema validation rejects bad documents with field messages.
test("BlogPost validation rejects missing/short fields and negative views", async () => {
  const doc = new BlogPost({ title: "Hi", content: "short", views: -1 });
  await assert.rejects(doc.validate(), (err) => {
    assert.equal(err.name, "ValidationError");
    assert.match(err.errors.title.message, /at least 3/);
    assert.match(err.errors.content.message, /at least 10/);
    assert.match(err.errors.views.message, /negative/);
    return true;
  });
});

// Lessons 123-125: Blog API CRUD.
test("GET /api/posts lists seed posts and filters by published", async () => {
  const all = await fetch(`${base}/api/posts`);
  assert.equal(all.status, 200);
  assert.equal(all.headers.get("x-total-count"), "2");
  const published = await fetch(`${base}/api/posts?published=true`);
  const body = await published.json();
  assert.equal(body.data.length, 1);
  assert.equal(body.data[0].slug, "learning-mongodb");
});

test("POST /api/posts creates with 201 + Location and auto slug", async () => {
  const res = await postJson("/api/posts", {
    title: "Atlas Setup Notes",
    content: "Create cluster, database user, network access, then copy the URI.",
    tags: ["atlas"],
    published: true,
  });
  assert.equal(res.status, 201);
  assert.match(res.headers.get("location"), /^\/api\/posts\/\d+$/);
  const body = await res.json();
  assert.equal(body.data.slug, "atlas-setup-notes");
});

test("POST /api/posts with invalid body gives 422 with field details", async () => {
  const res = await postJson("/api/posts", { title: "Hi", content: "short" });
  assert.equal(res.status, 422);
  const body = await res.json();
  assert.equal(body.success, false);
  assert.match(body.details.title, /at least 3/);
  assert.match(body.details.content, /at least 10/);
});

test("POST /api/posts with duplicate slug gives 409", async () => {
  const res = await postJson("/api/posts", {
    title: "Learning MongoDB",
    content: "Same title means same slug, which must be unique.",
  });
  assert.equal(res.status, 409);
});

test("PUT /api/posts/:id updates and revalidates; missing id gives 404", async () => {
  const res = await postJson(
    "/api/posts/2",
    { published: true, views: 5 },
    "PUT"
  );
  assert.equal(res.status, 200);
  const body = await res.json();
  assert.equal(body.data.published, true);
  assert.equal(body.data.views, 5);
  const missing = await postJson("/api/posts/999", { views: 1 }, "PUT");
  assert.equal(missing.status, 404);
});

test("DELETE /api/posts/:id removes the post; second delete gives 404", async () => {
  const created = await postJson("/api/posts", {
    title: "Temporary Post",
    content: "This post exists only to be deleted in the test.",
  });
  const { data } = await created.json();
  const del = await fetch(`${base}/api/posts/${data.id}`, {
    method: "DELETE",
  });
  assert.equal(del.status, 204);
  const again = await fetch(`${base}/api/posts/${data.id}`, {
    method: "DELETE",
  });
  assert.equal(again.status, 404);
});
