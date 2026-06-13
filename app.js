const express = require("express");
const router = require("./routes");
const morgan = require("morgan");
const { notFound, errorHandler } = require("./middlewares/errorMiddleware");

const app = express();
app.use(express.json());
app.use(morgan("dev"));
app.use("/api", router);

app.use(notFound);
app.use(errorHandler);

module.exports = app;
