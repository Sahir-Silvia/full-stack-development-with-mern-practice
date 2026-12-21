// Lessons 106-108 — Express Setup, Middleware Basics, Built-in Middleware.
// The app is built here and exported WITHOUT listening, so tests can
// start it on an ephemeral port. src/server.js is the real entry point.
const path = require('node:path');
const express = require('express');
const { greet, marksSummary } = require('./greeter');
const { requestLogger, requireApiKey, errorHandler } = require('./middleware');

const app = express();

// Lesson 108 — Built-in middleware shipped with Express:
// 1) express.json()       parses JSON request bodies into req.body
// 2) express.urlencoded() parses HTML form bodies into req.body
// 3) express.static()     serves files from public/ as-is
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Lesson 107 — custom application-level middleware runs for every route.
// Middleware order matters: the logger is registered before the routes
// (and before express.static below), so every response carries its header.
app.use(requestLogger);

app.get('/', (req, res) => {
  res.json({ message: greet('Sir'), course: 'FSD404 Week 4 — Node + Express', time: req.requestTime });
});

app.get('/api/marks', (req, res) => {
  const marks = String(req.query.marks || '80,90,70').split(',').map(Number);
  res.json(marksSummary(marks));
});

// JSON body parsed by express.json()
app.post('/api/echo', (req, res) => {
  res.status(201).json({ received: req.body });
});

// Form body parsed by express.urlencoded()
app.post('/api/form', (req, res) => {
  res.json({ name: req.body.name || null, course: req.body.course || null });
});

// Route-level middleware guards only this route.
app.get('/api/private', requireApiKey, (req, res) => {
  res.json({ secret: 'Middleware let you through.' });
});

// Deliberate error to prove the error-handling middleware works.
app.get('/api/boom', (req, res, next) => {
  const err = new Error('Practice error from /api/boom');
  err.status = 418;
  next(err);
});

// Built-in static file serving — registered after the API routes so
// GET / returns the JSON greeting, while /index.html serves public/.
app.use(express.static(path.join(__dirname, '..', 'public')));

// 404 handler for anything unmatched.
app.use((req, res) => {
  res.status(404).json({ error: `No route for ${req.method} ${req.originalUrl}` });
});

app.use(errorHandler);

module.exports = app;
