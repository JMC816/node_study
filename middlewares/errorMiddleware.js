const HttpError = require("../utils/httpError");

function notFound(req, res, next) {
  next(HttpError.notFound("Route not found"));
}

function errorHandler(err, req, res, next) {
  const statusCode = err.statusCode || 500;
  res
    .status(statusCode)
    .json({ error: err.message || "Internal Server Error" });
}

module.exports = {
  notFound,
  errorHandler,
};
