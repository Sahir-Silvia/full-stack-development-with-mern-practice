// Lessons 128-129: Mongoose Introduction + Schemas & Models.
// Lessons 132-134 extend this schema: author relationship (132),
// stronger validation (133), middleware/hooks (134).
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
    // Lesson 132: relationship — reference to an Author document.
    // In live MongoDB: { type: ObjectId, ref: "Author" } + populate().
    authorId: {
      type: Number,
      default: null,
      validate: {
        validator: (value) =>
          value === null || (Number.isInteger(value) && value > 0),
        message: "authorId must be a positive integer",
      },
    },
    // Lesson 133: enum validation — only these categories are allowed.
    category: {
      type: String,
      enum: {
        values: ["tutorial", "notes", "project", "general"],
        message: "Category must be tutorial, notes, project or general",
      },
      default: "general",
    },
    tags: {
      type: [String],
      default: [],
      // Lesson 133: custom array validator.
      validate: {
        validator: (tags) => tags.length <= 5,
        message: "A post can have at most 5 tags",
      },
    },
    // Lesson 134: filled by the pre-validate hook, never sent by clients.
    wordCount: {
      type: Number,
      default: 0,
      min: [0, "Word count cannot be negative"],
    },
    published: {
      type: Boolean,
      default: false,
    },
    views: {
      type: Number,
      default: 0,
      min: [0, "Views cannot be negative"],
      // Lesson 133: custom validator — views must be a whole number.
      validate: {
        validator: (value) => Number.isInteger(value),
        message: "Views must be a whole number",
      },
    },
  },
  { timestamps: true } // adds createdAt / updatedAt automatically
);

// Lesson 129 + 134: middleware/hooks — code Mongoose runs automatically
// around document operations. pre("validate") runs before validation:
// generate the slug, normalise tags, and compute the word count so the
// stored document is always consistent.
blogPostSchema.pre("validate", function () {
  if (!this.slug && this.title) {
    this.slug = slugify(this.title);
  }
  if (Array.isArray(this.tags)) {
    this.tags = [
      ...new Set(
        this.tags.map((tag) => String(tag).trim().toLowerCase()).filter(Boolean)
      ),
    ];
  }
  this.wordCount = this.content
    ? this.content.trim().split(/\s+/).filter(Boolean).length
    : 0;
});

// Lesson 134: post hook — runs after validation succeeds.
blogPostSchema.post("validate", function (doc) {
  doc.$locals = doc.$locals || {};
  doc.$locals.validatedAt = new Date();
});

// Lesson 134: static — reusable model-level query condition.
blogPostSchema.statics.publishedFilter = function () {
  return { published: true };
};

// Lesson 131: query helper — chainable condition, e.g.
// BlogPost.find().byTag("mongodb") in live Mongoose.
blogPostSchema.query.byTag = function (tag) {
  return this.where({ tags: String(tag).toLowerCase() });
};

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
