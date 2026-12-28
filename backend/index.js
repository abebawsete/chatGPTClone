// /* ===== Import required modules ===== */

// import "dotenv/config"; // Load environment variables
// import express from "express";

// import dbConfig from "./db/db.config.js";
// import mainRouter from "./src/api/main.routes.js"; // Import main router

// import { errorHandler } from "./src/middleware/error-handler.js"; // Import error handler middleware

// import cors from "cors";

// // Define port
// const PORT = process.env.PORT || 3887;
// const app = express(); //call express function to create an instance of the express application
// /* == Middleware == */
// app.use(express.json()); //from json data in req.body
// app.use(express.urlencoded({ extended: true })); //from form data in req.body

// // Allow requests from your Vite/React frontend
// app.use(
//   cors({
//     origin: "http://localhost:5173",
//     credentials: true,
//   }),
// );

// app.use("/api", mainRouter); // Mount main router at /api
// app.use(errorHandler); // Use error handler middleware

// // Start server
// async function startServer() {
//   let connection;
//   try {
//     // Check database connection
//     connection = await dbConfig.getConnection();
//     console.log("Database Connected!");
//     // Release database connection
//     connection.release();
//     connection = null;
//     // Start listening
//     app.listen(PORT, () => {
//       console.log(`Server starting at http://localhost:${PORT}`);
//     });
//   } catch (error) {
//     console.log("Error:", error.message);
//     // Release connection if an error occurs
//     if (connection) {
//       connection.release();
//     }
//   }
// }
// startServer();

import "dotenv/config";

import express from "express";
import cors from "cors";

import db from "./db/db.config.js";
import mainRouter from "./src/api/main.routes.js";
import { errorHandler } from "./src/middleware/error-handler.js";

const app = express();

const PORT = process.env.PORT || 3887;

app.use(
  cors({
    origin: process.env.FRONTEND_URL || "http://localhost:5173",
    credentials: true,
  }),
);

app.use(express.json({ limit: "1mb" }));
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "ChatGPT Clone API is running",
  });
});

app.use("/api", mainRouter);

app.use(errorHandler);

async function startServer() {
  try {
    const connection = await db.getConnection();

    console.log("Database connected successfully!");

    connection.release();

    app.listen(PORT, () => {
      console.log(`Server running at http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("Server startup failed:", error.message);
    process.exit(1);
  }
}

startServer();
