// Lesson 132: Data Relationships — author endpoints. A post references
// an author by authorId; GET /api/authors/:id returns the author with
// their posts (one-to-many), and posts carry populated authorDetails.
const repo = require("../repositories/postRepository");

async function listAuthors(req, res, next) {
  try {
    const data = repo.listAuthors();
    res.set("X-Total-Count", String(data.length));
    res.json({ success: true, data });
  } catch (err) {
    next(err);
  }
}

async function getAuthor(req, res, next) {
  try {
    const author = repo.getAuthorById(req.params.id);
    if (!author) {
      return res
        .status(404)
        .json({ success: false, error: `Author ${req.params.id} not found` });
    }
    res.json({ success: true, data: author });
  } catch (err) {
    next(err);
  }
}

async function createAuthor(req, res, next) {
  try {
    const author = await repo.createAuthor(req.body || {});
    res
      .status(201)
      .location(`/api/authors/${author.id}`)
      .json({ success: true, data: author });
  } catch (err) {
    next(err);
  }
}

module.exports = { listAuthors, getAuthor, createAuthor };
