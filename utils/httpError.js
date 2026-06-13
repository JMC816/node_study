class HttpError extends Error {
  constructor(statusCode = 500, message = "Internal Server Error") {
    super(message);
    this.statusCode = statusCode;
  }

  static badRequest(message = "Bad Request") {
    return new HttpError(400, message);
  }
  static notFound(message = "Not Found") {
    return new HttpError(404, message);
  }
  static conflict(message = "Conflict") {
    return new HttpError(409, message);
  }
  static forbidden(message = "Forbidden") {
    return new HttpError(403, message);
  }
  static unprocessable(message = "Unprocessable Entity") {
    return new HttpError(422, message);
  }
}

module.exports = HttpError;
