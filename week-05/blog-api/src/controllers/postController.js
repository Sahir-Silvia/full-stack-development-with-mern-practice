// Lessons 123-125: Blog API controllers — HTTP in/out only,
// storage and validation live in the repository + Mongoose model.
// Lesson 130: CRUD endpoints incl. PATCH partial update.
// Lesson 131: query-string querying (search/tag/author/category/
//   minViews/sort/page/limit) with pagination metadata.
// Lesson 135: aggregation stats endpoint.
const repo = require("../repositories/postRepository");

function notFound(res, id) {
  return res
    .status(404)
    .json({ success: false, error: `Post ${id} not found` });
}

async function listPosts(req, res, next) {
  try {
    const { published, search, tag, author, authorId, category, minViews, sort, page, limit } =
      req.query;
    const result = repo.queryPosts({
      published: published === undefined ? undefined : published === "true",
      search,
      tag,
      author,
      authorId,
      category,
      minViews,
      sort: sort || "-createdAt",
      page,
      limit,
    });
    res.set("X-Total-Count", String(result.total));
    res.json({
      success: true,
      data: result.data,
      meta: {
        total: result.total,
        page: result.page,
        limit: result.limit,
        totalPages: result.totalPages,
      },
    });
  } catch (err) {
    next(err);
  }
}

async function getPost(req, res, next) {
  try {
    const post = repo.getPostById(req.params.id);
    if (!post) return notFound(res, req.params.id);
    res.json({ success: true, data: post });
  } catch (err) {
    next(err);
  }
}

async function createPost(req, res, next) {
  try {
    const post = await repo.createPost(req.body || {});
    res
      .status(201)
      .location(`/api/posts/${post.id}`)
      .json({ success: true, data: post });
  } catch (err) {
    next(err);
  }
}

async function updatePost(req, res, next) {
  try {
    const post = await repo.updatePost(req.params.id, req.body || {});
    if (!post) return notFound(res, req.params.id);
    res.json({ success: true, data: post });
  } catch (err) {
    next(err);
  }
}

async function deletePost(req, res, next) {
  try {
    if (!repo.deletePost(req.params.id)) return notFound(res, req.params.id);
    res.status(204).send();
  } catch (err) {
    next(err);
  }
}

// Lesson 135: advanced queries — aggregation summary over all posts.
async function postStats(req, res, next) {
  try {
    res.json({ success: true, data: repo.postStats() });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  listPosts,
  getPost,
  createPost,
  updatePost,
  deletePost,
  postStats,
};
