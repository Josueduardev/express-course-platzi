const ErrorHandler = (err, req, res, next) => {
  const statusCode = err.statusCode || 500;
  const message = err.message || "Ocurrio un Error inesperado";

  console.error(`[ERROR] ${new Date().toISOString()} - ${statusCode} - ${message}`);

  if (err.stack) {
    console.error(err.stack)
  }

  res.status(statusCode).json({
    status: 'ERROR',
    statusCode,
    message,
    ...(process.env.NODE_ENV === 'development' && { stack : err.stack})
  });
}

module.exports = ErrorHandler