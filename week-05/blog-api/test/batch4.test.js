// Week 5 Batch 4 tests — Lessons 130-135:
// 130 CRUD Operations, 131 Querying Data, 132 Data Relationships,
// 133 Data Validation, 134 Middleware & Hooks, 135 Advanced Queries.
const { test, before, after } = require("node:test");
const assert = require("node:assert/strict");
const app = require("../src/app");
const { BlogPost } = require("../src/models/BlogPost");
const { Author } = require("../src/models/Author");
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

function sendJson(path, body, method = "POST") {
  return fetch(`${base}${path}`, {
    method,
    headers: { "content-type": "application/json" },
    body: JSON.stringify(body),
  });
}

// Lesson 134: hooks normalise tags, compute wordCount, set validatedAt;
// statics + query helpers exist on the model.
test("hooks: slug, tag normalisation, wordCount, post-validate stamp", async () => {
  const doc = new BlogPost({
    title: "Hooks In Action",
    content: "One two three four five six seven eight nine ten.",
    tags: [" MongoDB ", "mongodb", "Hooks", ""],
  });
  await doc.validate();
  assert.equal(doc.slug, "hooks-in-action");
  assert.deepEqual([...doc.tags], ["mongodb", "hooks"]);
  assert.equal(doc.wordCount, 10);
  assert.ok(doc.$locals.validatedAt instanceof Date);
  assert.deepEqual(BlogPost.publishedFilter(), { published: true });
  assert.equal(typeof BlogPost.find().byTag, "function");
});

// Lesson 133: enum, custom validators (tags limit, integer views,
// authorId), author email format.
test("validation: category enum, max 5 tags, integer views, email format", async () => {
  const badPost = new BlogPost({
    title: "Valid Title Here",
    content: "This content is long enough to pass the length rule.",
    category: "random",
    tags: ["a", "b", "c", "d", "e", "f"],
    views: 1.5,
    authorId: -2,
  });
  await assert.rejects(badPost.validate(), (err) => {
    assert.match(err.errors.category.message, /tutorial, notes, project or general/);
    assert.match(err.errors.tags.message, /at most 5 tags/);
    assert.match(err.errors.views.message, /whole number/);
    assert.match(err.errors.authorId.message, /positive integer/);
    return true;
  });

  const badAuthor = new Author({ name: "Test Author", email: "not-an-email" });
  await assert.rejects(badAuthor.validate(), (err) => {
    assert.match(err.errors.email.message, /valid email/);
    return true;
  });
});

// Lesson 132: relationships — create author, post references author,
// populated authorDetails, reverse posts list, unknown author rejected.
test("relationships: author CRUD + populated posts + unknown author 422", async () => {
  const created = await sendJson("/api/authors", {
    name: "Guest Writer",
    email: "Guest@Example.com",
    bio: "Writes guest posts.",
  });
  assert.equal(created.status, 201);
  const author = (await created.json()).data;
  assert.equal(author.email, "guest@example.com");

  const duplicate = await sendJson("/api/authors", {
    name: "Guest Writer",
    email: "guest@example.com",
  });
  assert.equal(duplicate.status, 409);

  const post = await sendJson("/api/posts", {
    title: "Guest Post On Queries",
    content: "Querying data with filters, sorting and pagination explained.",
    author: "Guest Writer",
    authorId: author.id,
    category: "tutorial",
    tags: ["Queries"],
    published: true,
    views: 30,
  });
  assert.equal(post.status, 201);
  const postBody = (await post.json()).data;
  assert.equal(postBody.authorDetails.name, "Guest Writer");
  assert.deepEqual(postBody.tags, ["queries"]);
  assert.ok(postBody.wordCount > 0);

  const authorPage = await fetch(`${base}/api/authors/${author.id}`);
  const authorBody = (await authorPage.json()).data;
  assert.equal(authorBody.posts.length, 1);
  assert.equal(authorBody.posts[0].slug, "guest-post-on-queries");

  const orphan = await sendJson("/api/posts", {
    title: "Orphan Post Title",
    content: "This post points at an author that does not exist at all.",
    authorId: 999,
  });
  assert.equal(orphan.status, 422);
});

// Lesson 131: querying — search, tag, category, minViews, sort, paging.
test("querying: search/tag/category/minViews/sort/pagination + meta", async () => {
  const byTag = await fetch(`${base}/api/posts?tag=mongodb`);
  const byTagBody = await byTag.json();
  assert.equal(byTagBody.data.length, 1);
  assert.equal(byTagBody.data[0].slug, "learning-mongodb");
  assert.equal(byTagBody.meta.total, 1);

  const search = await fetch(`${base}/api/posts?search=queries`);
  assert.equal((await search.json()).data.length, 1);

  const popular = await fetch(`${base}/api/posts?minViews=10&sort=-views`);
  const popularBody = await popular.json();
  assert.ok(popularBody.data.length >= 2);
  assert.equal(popularBody.data[0].views, 30);

  const page1 = await fetch(`${base}/api/posts?limit=2&page=1&sort=title`);
  const page1Body = await page1.json();
  assert.equal(page1Body.data.length, 2);
  assert.equal(page1Body.meta.page, 1);
  assert.ok(page1Body.meta.totalPages >= 2);
  assert.equal(page1.headers.get("x-total-count"), String(page1Body.meta.total));
});

// Lesson 130: PATCH partial update keeps other fields, revalidates,
// and regenerates the slug when the title changes.
test("CRUD: PATCH partial update + slug regeneration + invalid PATCH 422", async () => {
  const patched = await sendJson("/api/posts/2", { published: true }, "PATCH");
  assert.equal(patched.status, 200);
  const patchedBody = (await patched.json()).data;
  assert.equal(patchedBody.published, true);
  assert.equal(patchedBody.title, "Mongoose Schemas Draft");

  const renamed = await sendJson(
    "/api/posts/2",
    { title: "Mongoose Schemas Final" },
    "PATCH"
  );
  assert.equal((await renamed.json()).data.slug, "mongoose-schemas-final");

  const invalid = await sendJson("/api/posts/2", { category: "nope" }, "PATCH");
  assert.equal(invalid.status, 422);
});

// Lesson 135: advanced queries — aggregation summary.
test("advanced queries: stats summary groups, totals, top viewed, tags", async () => {
  const res = await fetch(`${base}/api/posts/stats/summary`);
  assert.equal(res.status, 200);
  const stats = (await res.json()).data;
  assert.equal(stats.totalPosts, 3);
  assert.equal(stats.publishedPosts, 3);
  assert.equal(stats.draftPosts, 0);
  assert.equal(stats.totalViews, 42);
  assert.equal(stats.averageViews, 14);
  assert.equal(stats.byCategory.tutorial.count, 2);
  assert.equal(stats.byTag.mongodb.count, 1);
  assert.equal(stats.byAuthor["Guest Writer"].totalViews, 30);
  assert.equal(stats.topViewed[0].slug, "guest-post-on-queries");
  assert.ok(stats.distinctTags.includes("queries"));
  assert.ok(stats.totalWords > 0);
});
