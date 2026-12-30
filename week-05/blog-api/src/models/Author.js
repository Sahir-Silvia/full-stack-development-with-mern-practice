// Lesson 132: Data Relationships — an Author is its own document in its
// own collection; BlogPost documents reference an author by authorId
// (in a live MongoDB this would be an ObjectId with ref: "Author" and
// Mongoose populate() would join it; here the repository does the join).
// Lesson 133: Data Validation — email format + required/length rules.
const mongoose = require("mongoose");

const authorSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Author name is required"],
      trim: true,
      minlength: [3, "Author name must be at least 3 characters"],
      maxlength: [80, "Author name must be at most 80 characters"],
    },
    email: {
      type: String,
      required: [true, "Author email is required"],
      trim: true,
      lowercase: true,
      unique: true,
      validate: {
        validator: (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value),
        message: "Author email must be a valid email address",
      },
    },
    bio: {
      type: String,
      trim: true,
      maxlength: [300, "Bio must be at most 300 characters"],
      default: "",
    },
  },
  { timestamps: true }
);

const Author =
  mongoose.models.Author || mongoose.model("Author", authorSchema);

module.exports = { Author, authorSchema };
