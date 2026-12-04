const express = require('express');
const cors = require('cors');
require('dotenv').config();

const errorHandler = require('./middleware/errorHandler');
const requestLogger = require('./middleware/requestLogger');
const studentRoutes = require('./routes/studentRoutes');

const app = express();

// Middleware
app.use(cors({
    origin: process.env.CLIENT_URL
}));

app.use(requestLogger);
app.use(express.json());

// Home route
app.get('/', (req, res) => {
    res.json({
        message: 'Day 20 Student API is running!'
    });
});

// Student routes
app.use('/api/students', studentRoutes);

// Error handling (must be last)
app.use(errorHandler);

// Start server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
   console.log(`Day 20 Server running on http://localhost:${PORT}`);
});