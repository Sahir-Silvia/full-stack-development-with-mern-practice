// Lesson 106 — Express Setup: entry point that starts the server.
// Run: npm start   (or npm run dev for --watch auto-restart)
const app = require('./app');

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Express practice server listening on http://localhost:${PORT}`);
});
