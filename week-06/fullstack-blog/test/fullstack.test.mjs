import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { createApp } from "../src/app.js";
import { createApiClient } from "../src/client/apiClient.js";
import { postSchema } from "../src/models/Post.js";

let server, api;
before(async () => {
  server = createApp().listen(0);
  await new Promise((r) => server.once("listening", r));
  api = createApiClient(`http://127.0.0.1:${server.address().port}/api`);
});
after(() => server.close());

test("L136 schema declares unique, compound, multikey and text indexes", () => {
  const indexes = postSchema.indexes().map(([keys]) => JSON.stringify(keys));
  assert.ok(indexes.some((i) => i.includes('"author":1') && i.includes('"createdAt":-1')));
  assert.ok(indexes.some((i) => i.includes('"category":1') && i.includes('"views":-1')));
  assert.ok(indexes.some((i) => i.includes('"tags":1')));
  assert.ok(indexes.some((i) => i.includes('"title":"text"')));
  assert.equal(postSchema.path("slug").options.unique, true);
});

test("L137 aggregation: stats by category grouped, summed, sorted", async () => {
  const stats = await api.fetchCategoryStats();
  assert.equal(stats[0].category, "technology");
  assert.equal(stats[0].posts, 2);
  assert.equal(stats[0].totalViews, 215);
  assert.equal(stats[0].avgViews, 107.5);
});

test("L137 aggregation: top tags unwinds and counts", async () => {
  const tags = await api.fetchTopTags();
  assert.deepEqual(tags[0], { tag: "mern", count: 2 });
  assert.deepEqual(tags[1], { tag: "react", count: 2 });
});

test("L137 aggregation: top authors by views", async () => {
  const authors = await api.fetchTopAuthors();
  assert.equal(authors[0].author, "Emmanueil");
  assert.equal(authors[0].totalViews, 215);
});

test("L138-140 integration: Axios client lists published posts only", async () => {
  const posts = await api.fetchPosts();
  assert.equal(posts.length, 4);
  assert.ok(posts.every((p) => p.published));
});

test("L138-140 integration: category/tag/search filters", async () => {
  assert.equal((await api.fetchPosts({ category: "technology" })).length, 2);
  assert.equal((await api.fetchPosts({ tag: "react" })).length, 2);
  assert.equal((await api.fetchPosts({ search: "axios" })).length, 1);
});

test("L141-142 Axios create + fetch by slug, duplicate slug rejected 409", async () => {
  const created = await api.createPost({ title: "Week Six Practice", content: "Indexing and Axios", author: "Emmanueil", category: "education", tags: ["mern"], published: true });
  assert.equal(created.slug, "week-six-practice");
  const fetched = await api.fetchPost("week-six-practice");
  assert.equal(fetched.title, "Week Six Practice");
  await assert.rejects(
    () => api.createPost({ title: "Week Six Practice", content: "again", author: "Emmanueil" }),
    (err) => err.status === 409
  );
});

test("validation error normalised by Axios interceptor (422)", async () => {
  await assert.rejects(
    () => api.createPost({ title: "x", content: "", author: "" }),
    (err) => err.status === 422
  );
});

test("missing post returns normalised 404", async () => {
  await assert.rejects(() => api.fetchPost("no-such-post"), (err) => err.status === 404);
});
