const errorHandler = (err, req, res, next) => {
  console.error(err);

  const statusCode =
    err.name === "ValidationError"
      ? 400
      : err.name === "CastError"
        ? 400
        : err.name === "MulterError"
          ? 400
          : 500;

  res.status(statusCode).json({
    success: false,
    message:
      statusCode === 500
        ? "Something went wrong while processing your document"
        : err.message,
  });
};

export default errorHandler;
