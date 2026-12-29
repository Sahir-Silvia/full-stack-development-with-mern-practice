// Lessons 128-129: Mongoose Introduction + Schemas & Models.
// A Schema defines the shape of documents in a MongoDB collection
// (Lesson 126: NoSQL documents instead of SQL rows/tables).
// A Model is the class built from the schema, used to create/query documents.
const mongoose = require("mongoose");

function slugify(text) {
  return String(text)
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

const blogPostSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Title is required"],
      trim: true,
      minlength: [3, "Title must be at least 3 characters"],
      maxlength: [120, "Title must be at most 120 characters"],
    },
    slug: {
      type: String,
      unique: true,
      lowercase: true,
      trim: true,
    },
    content: {
      type: String,
      required: [true, "Content is required"],
      trim: true,
      minlength: [10, "Content must be at least 10 characters"],
    },
    author: {
      type: String,
      required: [true, "Author is required"],
      trim: true,
      default: "Emmanueil James",
    },
    tags: {
      type: [String],
      default: [],
    },
    published: {
      type: Boolean,
      default: false,
    },
    views: {
      type: Number,
      default: 0,
      min: [0, "Views cannot be negative"],
    },
  },
  { timestamps: true } // adds createdAt / updatedAt automatically
);

// Lesson 129: schema hooks — generate the slug from the title before
// validation, so every document has a URL-friendly unique slug.
blogPostSchema.pre("validate", function () {
  if (!this.slug && this.title) {
    this.slug = slugify(this.title);
  }
});

// Lesson 129: instance method on documents.
blogPostSchema.methods.publish = function () {
  this.published = true;
  return this;
};

// Lesson 129: virtual — computed value, not stored in the document.
blogPostSchema.virtual("summary").get(function () {
  const text = this.content || "";
  return text.length > 60 ? `${text.slice(0, 60)}...` : text;
});

// Guard against re-registering the model (hot reload / tests).
const BlogPost =
  mongoose.models.BlogPost || mongoose.model("BlogPost", blogPostSchema);

module.exports = { BlogPost, blogPostSchema, slugify };
