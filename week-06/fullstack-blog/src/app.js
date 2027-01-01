// Lessons 138-140 - Project Integration with Backend (Parts 1-3)
// Backend half of the integration: REST endpoints the frontend client calls.
import express from "express";
import { createStore } from "./data/store.js";
import { Post } from "./models/Post.js";

export function createApp(store = createStore()) {
  const app = express();
  app.use(express.json());
  app.disable("x-powered-by");

  app.get("/api/health", (req, res) => res.json({ ok: true }));

  app.get("/api/posts", (req, res) => {
    const { category, tag, search } = req.query;
    res.json({ data: store.list({ category, tag, search }) });
  });

  app.get("/api/posts/stats/by-category", (req, res) =>
    res.json({ data: store.statsByCategory() }));
  app.get("/api/posts/stats/top-tags", (req, res) =>
    res.json({ data: store.topTags() }));
  app.get("/api/posts/stats/top-authors", (req, res) =>
    res.json({ data: store.topAuthors() }));

  app.get("/api/posts/:slug", (req, res) => {
    const post = store.findBySlug(req.params.slug);
    if (!post || !post.published) return res.status(404).json({ error: "Post not found" });
    res.json({ data: post });
  });

  app.post("/api/posts", async (req, res) => {
    const body = req.body || {};
    const slug = body.slug || String(body.title || "").toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    if (store.findBySlug(slug)) return res.status(409).json({ error: "Slug already exists (unique index)" });
    try {
      const doc = new Post({ ...body, slug });
      await doc.validate();
    } catch (err) {
      return res.status(422).json({ error: "Validation failed", details: Object.keys(err.errors || {}) });
    }
    const post = store.add({ ...body, slug });
    res.status(201).location(`/api/posts/${slug}`).json({ data: post });
  });

  app.use((req, res) => res.status(404).json({ error: "Route not found" }));
  return app;
}
export default createApp();
