// Lesson 116: Error Handling (Part 2) — wrap async controllers so a
// rejected promise is forwarded to the central error middleware with
// next(err) instead of crashing / hanging the request.
function asyncHandler(handler) {
  return function wrapped(req, res, next) {
    Promise.resolve(handler(req, res, next)).catch(next);
  };
}

module.exports = { asyncHandler };
