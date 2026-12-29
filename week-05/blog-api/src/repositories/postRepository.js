// Lessons 123-125: Project — Blog API (Parts 1-3).
// Repository layer: storage is kept behind this interface so the
// controllers do not care whether documents live in memory (practice /
// tests) or in MongoDB via the BlogPost model (with MONGODB_URI set).
// Documents are always validated through the Mongoose schema first.
const { BlogPost } = require("../models/BlogPost");

let nextId = 1;
const posts = [];

async function validatePost(data) {
  const doc = new BlogPost(data);
  await doc.validate(); // throws ValidationError with per-field messages
  return doc;
}

function toPlain(doc, id) {
  return {
    id,
    title: doc.title,
    slug: doc.slug,
    content: doc.content,
    author: doc.author,
    tags: [...doc.tags],
    published: doc.published,
    views: doc.views,
    summary: doc.summary,
    createdAt: doc.createdAt || new Date(),
    updatedAt: doc.updatedAt || new Date(),
  };
}

async function createPost(data) {
  const doc = await validatePost(data);
  if (posts.some((p) => p.slug === doc.slug)) {
    const err = new Error(`A post with slug "${doc.slug}" already exists`);
    err.statusCode = 409;
    throw err;
  }
  const post = toPlain(doc, nextId++);
  posts.push(post);
  return post;
}

function listPosts({ published } = {}) {
  return posts.filter(
    (p) => published === undefined || p.published === published
  );
}

function getPostById(id) {
  return posts.find((p) => p.id === Number(id)) || null;
}

async function updatePost(id, changes) {
  const existing = getPostById(id);
  if (!existing) return null;
  const merged = { ...existing, ...changes, id: existing.id };
  const doc = await validatePost(merged);
  if (posts.some((p) => p.id !== existing.id && p.slug === doc.slug)) {
    const err = new Error(`A post with slug "${doc.slug}" already exists`);
    err.statusCode = 409;
    throw err;
  }
  const updated = {
    ...toPlain(doc, existing.id),
    createdAt: existing.createdAt,
    updatedAt: new Date(),
  };
  posts[posts.indexOf(existing)] = updated;
  return updated;
}

function deletePost(id) {
  const index = posts.findIndex((p) => p.id === Number(id));
  if (index === -1) return false;
  posts.splice(index, 1);
  return true;
}

// Test helper: reset to the two seed posts.
function resetPosts() {
  posts.length = 0;
  nextId = 1;
  posts.push(
    {
      id: nextId++,
      title: "Learning MongoDB",
      slug: "learning-mongodb",
      content:
        "MongoDB stores data as flexible JSON-like documents in collections, not rows in tables.",
      author: "Emmanueil James",
      tags: ["mongodb", "nosql"],
      published: true,
      views: 12,
      summary:
        "MongoDB stores data as flexible JSON-like documents in collections, not rows in tables.",
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      id: nextId++,
      title: "Mongoose Schemas Draft",
      slug: "mongoose-schemas-draft",
      content:
        "A Mongoose schema defines fields, types, defaults and validation for documents.",
      author: "Emmanueil James",
      tags: ["mongoose"],
      published: false,
      views: 0,
      summary:
        "A Mongoose schema defines fields, types, defaults and validation for documents.",
      createdAt: new Date(),
      updatedAt: new Date(),
    }
  );
}

resetPosts();

module.exports = {
  createPost,
  listPosts,
  getPostById,
  updatePost,
  deletePost,
  resetPosts,
};
