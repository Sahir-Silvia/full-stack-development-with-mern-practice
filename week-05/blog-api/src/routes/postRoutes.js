// Lessons 123-125 + 130: REST CRUD routes for blog posts.
// Lesson 135: /stats/summary must be registered before /:id so
// "stats" is not treated as a post id.
const express = require("express");
const controller = require("../controllers/postController");

const router = express.Router();

router.get("/stats/summary", controller.postStats);
router.get("/", controller.listPosts);
router.get("/:id", controller.getPost);
router.post("/", controller.createPost);
router.put("/:id", controller.updatePost);
router.patch("/:id", controller.updatePost); // Lesson 130: partial update
router.delete("/:id", controller.deletePost);

module.exports = router;
