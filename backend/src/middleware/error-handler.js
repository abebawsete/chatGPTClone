// export const errorHandler = (err, req, res, next) => {
//   console.error("Error in request:", err.message);

//   // Check if a response or stream has already started
//   if (res.headersSent) {
//     return next(err);
//   }

//   res.status(err.status || 500).json({
//     success: false,
//     message: err.message || "Internal Server Error",
//   });
// };
export const errorHandler = (err, req, res, next) => {
  console.error("Error:", err.message);

  if (res.headersSent) {
    return next(err);
  }

  res.status(err.status || 500).json({
    success: false,
    message: err.message || "Internal Server Error",
  });
};
