const AppError = require("../utils/appError");

function sendErrorDev(err, res) {
  res.status(err.statusCode).json({
    error: err.error,
    errorLog: err,
    message: err.message,
    stack: err.stack,
  });
}

function sendErrorProd(err, res) {
  // console.log(err);
  if (err.isOperational) {
    res.status(err.statusCode).json({
      error: err.error,
      message: err.message,
    });
    // console.error("Error", err);
  } else {
    res.status(500).json({
      error: true,
      message: "Something went wrong!",
    });
  }
}

function handleCastErrorDB(err) {
  const message = `Invalid ${err.path}: ${err.value}`;
  return new AppError(message, 400);
}

module.exports = (err, req, res, next) => {
  console.log(err.message);
  err.statusCode = err.statusCode || 500;
  err.error = err.error || true;

  if (process.env.NODE_ENV === "development") {
    sendErrorDev(err, res);
  } else if (process.env.NODE_ENV === "production") {
    let errorCopy = { ...err };
    if (errorCopy.kind === "ObjectId") {
      errorCopy = handleCastErrorDB(errorCopy);
    }
    sendErrorProd(err, res);
  }
};
