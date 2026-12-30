// Lesson 132: Data Relationships — author routes.
const express = require("express");
const controller = require("../controllers/authorController");

const router = express.Router();

router.get("/", controller.listAuthors);
router.get("/:id", controller.getAuthor);
router.post("/", controller.createAuthor);

module.exports = router;
