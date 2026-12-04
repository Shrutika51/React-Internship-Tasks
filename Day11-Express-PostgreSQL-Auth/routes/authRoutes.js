
const express = require("express");
const router = express.Router();

const {
    registerUser,
    loginUser,
    getProfile,
    getAdminDashboard
} = require("../controllers/authController");

const {
    authenticateToken,
    authorizeRoles
} = require("../middleware/authMiddleware");

// Registration
router.post("/register", registerUser);

// Login
router.post("/login", loginUser);

// Protected Profile
router.get("/profile", authenticateToken, getProfile);

// Admin Only Dashboard
router.get(
    "/admin",
    authenticateToken,
    authorizeRoles("admin"),
    getAdminDashboard
);

module.exports = router;
