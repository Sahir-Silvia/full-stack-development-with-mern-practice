// Lesson 127: MongoDB Atlas Setup.
// Atlas is MongoDB's cloud database. Setup steps (done in the Atlas
// dashboard, not in code): create a free cluster -> create a database
// user -> allow your IP in Network Access -> copy the connection string
// into MONGODB_URI (see .env.example). Never commit the real URI.
//
// This practice runs without a real Atlas cluster: if MONGODB_URI is not
// set, connectDB() skips connecting and the API uses the in-memory
// repository, while Mongoose still validates documents against the schema.
const mongoose = require("mongoose");

async function connectDB(uri = process.env.MONGODB_URI) {
  if (!uri) {
    console.log(
      "MONGODB_URI not set — skipping MongoDB connection (in-memory practice mode)."
    );
    return null;
  }
  const connection = await mongoose.connect(uri);
  console.log(`MongoDB connected: ${connection.connection.host}`);
  return connection;
}

module.exports = { connectDB };
