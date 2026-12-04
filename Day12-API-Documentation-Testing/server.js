
require("dotenv").config();

const express = require("express");
const pool = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const studentRoutes = require("./routes/studentRoutes");
const errorMiddleware = require("./middleware/errorMiddleware");

const swaggerUi = require("swagger-ui-express");
const swaggerSpec = require("./config/swagger");

const app = express();

app.use(express.json());
// Swagger API Documentation
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// Authentication Routes
app.use("/api/auth", authRoutes);

// Home Route
app.get("/", (req, res) => {
    res.send("Day 12 API Documentation and Testing is Running!");
});

// Database Test Route
app.get("/test-db", async (req, res, next) => {
    try {
        const result = await pool.query("SELECT NOW()");

        res.status(200).json({
            success: true,
            message: "PostgreSQL Connected Successfully!",
            time: result.rows[0].now
        });
    } catch (error) {
        next(error);
    }
});

// Student Routes
app.use("/api/students", studentRoutes);

// 404 Route
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "API route not found"
    });
});

// Error Middleware
app.use(errorMiddleware);

const PORT = process.env.PORT || 5000;

// Start server only when running directly
if (require.main === module) {
    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
}

module.exports = app;
