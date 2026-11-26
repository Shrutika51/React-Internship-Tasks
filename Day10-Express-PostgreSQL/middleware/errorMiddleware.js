
const errorMiddleware = (err, req, res, next) => {
    console.error("Error:", err.message);

    // Duplicate email error
    if (err.code === "23505") {
        return res.status(409).json({
            success: false,
            message: "Email already exists"
        });
    }

    // Invalid student ID
    if (err.code === "22P02") {
        return res.status(400).json({
            success: false,
            message: "Invalid student ID"
        });
    }

    // Foreign key constraint error
    if (err.code === "23503") {
        return res.status(400).json({
            success: false,
            message: "Related record does not exist or is being used"
        });
    }

    res.status(500).json({
        success: false,
        message: "Internal Server Error"
    });
};

module.exports = errorMiddleware;
