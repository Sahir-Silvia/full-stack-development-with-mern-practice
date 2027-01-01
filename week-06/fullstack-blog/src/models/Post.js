// Lesson 136 - Indexing
// Indexes speed up queries at the cost of write speed / storage.
// Types practised here: unique, compound, single-field, text index.
import mongoose from "mongoose";

const postSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true, minlength: 3 },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    content: { type: String, required: true },
    author: { type: String, required: true, trim: true },
    category: {
      type: String,
      required: true,
      enum: ["technology", "health", "education", "sports", "general"],
      default: "general",
    },
    tags: { type: [String], default: [] },
    views: { type: Number, default: 0, min: 0 },
    published: { type: Boolean, default: false },
  },
  { timestamps: true }
);

// Compound index: "posts by this author, newest first" (author + createdAt desc)
postSchema.index({ author: 1, createdAt: -1 });
// Compound index: category listing sorted by popularity
postSchema.index({ category: 1, views: -1 });
// Multikey index on array field: find posts by tag
postSchema.index({ tags: 1 });
// Text index: full-text search on title + content ($text / $search)
postSchema.index({ title: "text", content: "text" });
// Partial-style filter field used by every public listing
postSchema.index({ published: 1, createdAt: -1 });

export const Post =
  mongoose.models.Post || mongoose.model("Post", postSchema);
export { postSchema };
