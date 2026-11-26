
const express = require("express");

const app = express();

const studentRoutes = require("./routes/studentRoutes");

const {
  notFound,
  errorHandler,
} = require("./middleware/errorMiddleware");

// Middleware to read JSON request data
app.use(express.json());

// Request logging middleware
app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

// Home route
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Welcome to Student Management REST API",
  });
});

// Caching middleware
app.use("/api/students", (req, res, next) => {
  if (req.method === "GET") {
    res.set("Cache-Control", "private, max-age=10");
  } else {
    res.set("Cache-Control", "no-store");
  }

  next();
});

// Student API routes
app.use("/api/students", studentRoutes);


// Error middleware (must be at the end)
app.use(notFound);
app.use(errorHandler);

// Start server
const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
