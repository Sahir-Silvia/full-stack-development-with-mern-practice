// Lessons 123-125: Blog API controllers — HTTP in/out only,
// storage and validation live in the repository + Mongoose model.
const repo = require("../repositories/postRepository");

function notFound(res, id) {
  return res
    .status(404)
    .json({ success: false, error: `Post ${id} not found` });
}

async function listPosts(req, res, next) {
  try {
    const published =
      req.query.published === undefined
        ? undefined
        : req.query.published === "true";
    const data = repo.listPosts({ published });
    res.set("X-Total-Count", String(data.length));
    res.json({ success: true, data });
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

module.exports = { listPosts, getPost, createPost, updatePost, deletePost };
