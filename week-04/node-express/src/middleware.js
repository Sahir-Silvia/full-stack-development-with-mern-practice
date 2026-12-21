// Lesson 107 — Express Middleware Basics: functions (req, res, next)
// that run between the request arriving and the route handler.

// Application-level middleware: logs method + path, stamps the request.
function requestLogger(req, res, next) {
  req.requestTime = new Date().toISOString();
  res.setHeader('x-request-time', req.requestTime);
  console.log(`[${req.requestTime}] ${req.method} ${req.originalUrl}`);
  next(); // pass control to the next middleware / route
}

// Route-level middleware: only runs where it is attached.
function requireApiKey(req, res, next) {
  if (req.get('x-api-key') !== 'practice-key') {
    return res.status(401).json({ error: 'Missing or wrong x-api-key header' });
  }
  next();
}

// Error-handling middleware: four arguments — Express recognises it by arity.
// eslint-disable-next-line no-unused-vars
function errorHandler(err, req, res, next) {
  console.error('Error:', err.message);
  res.status(err.status || 500).json({ error: err.message || 'Internal Server Error' });
}

module.exports = { requestLogger, requireApiKey, errorHandler };
