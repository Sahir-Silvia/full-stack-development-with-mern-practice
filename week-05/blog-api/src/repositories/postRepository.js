// Lessons 123-125: Project — Blog API (Parts 1-3).
// Lesson 130: CRUD Operations — create/read/update/delete for posts
//   and authors behind this repository interface.
// Lesson 131: Querying Data — filter/search/sort/paginate in queryPosts().
// Lesson 132: Data Relationships — posts reference authors by authorId;
//   populateAuthor() joins the author document (Mongoose populate()
//   equivalent for this in-memory practice store).
// Lesson 135: Advanced Queries — aggregation-style stats in postStats()
//   (the $match/$group/$sort pipeline idea, run over the documents).
// Storage is in-memory here; documents are always validated through the
// real Mongoose schemas first. With MONGODB_URI set, the same operations
// map to BlogPost.create/find/findByIdAndUpdate/findByIdAndDelete,
// find().sort().skip().limit(), populate("authorId") and aggregate().
const { BlogPost } = require("../models/BlogPost");
const { Author } = require("../models/Author");

let nextId = 1;
let nextAuthorId = 1;
const posts = [];
const authors = [];

async function validatePost(data) {
  const doc = new BlogPost(data);
  await doc.validate(); // throws ValidationError with per-field messages
  return doc;
}

function authorById(id) {
  return authors.find((a) => a.id === Number(id)) || null;
}

// Lesson 132: populate — attach the referenced author document.
function populateAuthor(post) {
  if (!post) return post;
  const author = post.authorId ? authorById(post.authorId) : null;
  return { ...post, authorDetails: author ? { ...author } : null };
}

function toPlain(doc, id) {
  return {
    id,
    title: doc.title,
    slug: doc.slug,
    content: doc.content,
    author: doc.author,
    authorId: doc.authorId ?? null,
    category: doc.category,
    tags: [...doc.tags],
    published: doc.published,
    views: doc.views,
    wordCount: doc.wordCount,
    summary: doc.summary,
    createdAt: doc.createdAt || new Date(),
    updatedAt: doc.updatedAt || new Date(),
  };
}

function assertAuthorExists(authorId) {
  if (authorId !== null && authorId !== undefined && !authorById(authorId)) {
    const err = new Error(`Author ${authorId} does not exist`);
    err.statusCode = 422;
    throw err;
  }
}

// --- Lesson 130: CRUD — posts -------------------------------------------

async function createPost(data) {
  const doc = await validatePost(data);
  assertAuthorExists(doc.authorId);
  if (posts.some((p) => p.slug === doc.slug)) {
    const err = new Error(`A post with slug "${doc.slug}" already exists`);
    err.statusCode = 409;
    throw err;
  }
  const post = toPlain(doc, nextId++);
  posts.push(post);
  return populateAuthor(post);
}

// Lesson 131: querying — every condition is optional and combinable,
// like building a Mongoose query: find(filter).sort().skip().limit().
function queryPosts({
  published,
  search,
  tag,
  author,
  authorId,
  category,
  minViews,
  sort = "-createdAt",
  page = 1,
  limit = 20,
} = {}) {
  let result = [...posts];
  if (published !== undefined) {
    result = result.filter((p) => p.published === published);
  }
  if (search) {
    const needle = String(search).toLowerCase();
    result = result.filter(
      (p) =>
        p.title.toLowerCase().includes(needle) ||
        p.content.toLowerCase().includes(needle)
    );
  }
  if (tag) {
    result = result.filter((p) => p.tags.includes(String(tag).toLowerCase()));
  }
  if (author) {
    result = result.filter(
      (p) => p.author.toLowerCase() === String(author).toLowerCase()
    );
  }
  if (authorId !== undefined) {
    result = result.filter((p) => p.authorId === Number(authorId));
  }
  if (category) {
    result = result.filter((p) => p.category === category);
  }
  if (minViews !== undefined) {
    result = result.filter((p) => p.views >= Number(minViews));
  }

  const total = result.length;
  const descending = sort.startsWith("-");
  const field = descending ? sort.slice(1) : sort;
  const sortable = ["createdAt", "updatedAt", "views", "title", "wordCount"];
  if (sortable.includes(field)) {
    result.sort((a, b) => {
      const left = a[field];
      const right = b[field];
      const order = left < right ? -1 : left > right ? 1 : a.id - b.id;
      return descending ? -order : order;
    });
  }

  const safePage = Math.max(1, Number(page) || 1);
  const safeLimit = Math.min(100, Math.max(1, Number(limit) || 20));
  const start = (safePage - 1) * safeLimit;
  return {
    data: result.slice(start, start + safeLimit).map(populateAuthor),
    total,
    page: safePage,
    limit: safeLimit,
    totalPages: Math.max(1, Math.ceil(total / safeLimit)),
  };
}

function listPosts({ published } = {}) {
  return queryPosts({ published, limit: 100 }).data;
}

function getPostById(id) {
  const post = posts.find((p) => p.id === Number(id)) || null;
  return post ? populateAuthor(post) : null;
}

// PUT (full) and PATCH (partial) share this: changes are merged onto
// the stored document and the whole document is re-validated, so an
// update can never store an invalid document.
async function updatePost(id, changes) {
  const existing = posts.find((p) => p.id === Number(id));
  if (!existing) return null;
  const { authorDetails, summary, ...stored } = existing;
  const merged = { ...stored, ...changes, id: existing.id };
  // A new title without an explicit slug regenerates the slug (hook).
  if (changes.title && !changes.slug) delete merged.slug;
  const doc = await validatePost(merged);
  assertAuthorExists(doc.authorId);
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
  return populateAuthor(updated);
}

function deletePost(id) {
  const index = posts.findIndex((p) => p.id === Number(id));
  if (index === -1) return false;
  posts.splice(index, 1);
  return true;
}

// --- Lesson 135: advanced queries / aggregation --------------------------
// Mirrors an aggregation pipeline: $match published -> $group by
// category/tag/author with counts and view totals -> $sort by views.
function postStats() {
  const groupBy = (keyOf) => {
    const groups = {};
    for (const post of posts) {
      for (const key of keyOf(post)) {
        groups[key] = groups[key] || { count: 0, totalViews: 0 };
        groups[key].count += 1;
        groups[key].totalViews += post.views;
      }
    }
    return groups;
  };
  const totalViews = posts.reduce((sum, p) => sum + p.views, 0);
  return {
    totalPosts: posts.length,
    publishedPosts: posts.filter((p) => p.published).length,
    draftPosts: posts.filter((p) => !p.published).length,
    totalViews,
    averageViews: posts.length
      ? Math.round((totalViews / posts.length) * 100) / 100
      : 0,
    totalWords: posts.reduce((sum, p) => sum + (p.wordCount || 0), 0),
    byCategory: groupBy((p) => [p.category]),
    byTag: groupBy((p) => p.tags),
    byAuthor: groupBy((p) => [p.author]),
    topViewed: [...posts]
      .sort((a, b) => b.views - a.views)
      .slice(0, 5)
      .map((p) => ({ id: p.id, title: p.title, slug: p.slug, views: p.views })),
    distinctTags: [...new Set(posts.flatMap((p) => p.tags))].sort(),
  };
}

// --- Lesson 132: CRUD — authors (the referenced collection) --------------

async function createAuthor(data) {
  const doc = new Author(data);
  await doc.validate();
  if (authors.some((a) => a.email === doc.email)) {
    const err = new Error(`An author with email "${doc.email}" already exists`);
    err.statusCode = 409;
    throw err;
  }
  const author = {
    id: nextAuthorId++,
    name: doc.name,
    email: doc.email,
    bio: doc.bio,
    createdAt: doc.createdAt || new Date(),
    updatedAt: doc.updatedAt || new Date(),
  };
  authors.push(author);
  return { ...author };
}

function listAuthors() {
  return authors.map((a) => ({
    ...a,
    postCount: posts.filter((p) => p.authorId === a.id).length,
  }));
}

function getAuthorById(id) {
  const author = authorById(id);
  if (!author) return null;
  // Reverse relationship: the author's posts (one-to-many).
  return {
    ...author,
    posts: posts.filter((p) => p.authorId === author.id).map(populateAuthor),
  };
}

// Test helper: reset to the seed author + two seed posts.
function resetPosts() {
  posts.length = 0;
  authors.length = 0;
  nextId = 1;
  nextAuthorId = 1;
  authors.push({
    id: nextAuthorId++,
    name: "Emmanueil James",
    email: "emmanueiljames@gmail.com",
    bio: "DigiSkills Batch-05 trainee — Full Stack Development with MERN.",
    createdAt: new Date(),
    updatedAt: new Date(),
  });
  posts.push(
    {
      id: nextId++,
      title: "Learning MongoDB",
      slug: "learning-mongodb",
      content:
        "MongoDB stores data as flexible JSON-like documents in collections, not rows in tables.",
      author: "Emmanueil James",
      authorId: 1,
      category: "tutorial",
      tags: ["mongodb", "nosql"],
      published: true,
      views: 12,
      wordCount: 14,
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
      authorId: 1,
      category: "notes",
      tags: ["mongoose"],
      published: false,
      views: 0,
      wordCount: 11,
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
  queryPosts,
  getPostById,
  updatePost,
  deletePost,
  postStats,
  createAuthor,
  listAuthors,
  getAuthorById,
  resetPosts,
};
