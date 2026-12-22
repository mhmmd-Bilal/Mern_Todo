// Runs when no route matched the URL -> make a 404 error and pass it on.
const notFound = (req, res, next) => {
  res.status(404);
  next(new Error(`Not Found - ${req.originalUrl}`));
};

// Express knows this is an ERROR handler because it has 4 arguments (err first).
// Every thrown error (or next(error)) ends up here.
const errorHandler = (err, req, res, next) => {
  // If a controller didn't set a status before throwing, it's still 200 -> use 500 (server error).
  let statusCode = res.statusCode === 200 ? 500 : res.statusCode;
  let message = err.message;

  // Bad MongoDB id like /api/todos/123 -> treat as "not found" instead of a crash.
  if (err.name === "CastError" && err.kind === "ObjectId") {
    statusCode = 404;
    message = "Resource not found";
  }

  res.status(statusCode).json({
    message,
    // Show the stack trace only while developing, never in production.
    stack: process.env.NODE_ENV === "production" ? null : err.stack,
  });
};

export { notFound, errorHandler };
