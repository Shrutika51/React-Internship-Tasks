
const pool = require("../config/db");

// 1. Get all students
const getAllStudents = async (req, res, next) => {
    try {
        const result = await pool.query(
            "SELECT * FROM students ORDER BY student_id"
        );

        res.status(200).json({
            success: true,
            total: result.rows.length,
            students: result.rows
        });

    } catch (error) {
        next(error);
    }
};

// 2. Get student by ID
const getStudentById = async (req, res, next) => {
    try {
        const { id } = req.params;

        const result = await pool.query(
            "SELECT * FROM students WHERE student_id = $1",
            [id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Student not found"
            });
        }

        res.status(200).json({
            success: true,
            student: result.rows[0]
        });

    } catch (error) {
        next(error);
    }
};

// 3. Add new student
const createStudent = async (req, res, next) => {
    try {
        const { student_name, email, phone, city } = req.body;

        if (!student_name || !email) {
            return res.status(400).json({
                success: false,
                message: "Student name and email are required"
            });
        }

        const result = await pool.query(
            `INSERT INTO students
            (student_name, email, phone, city)
            VALUES ($1, $2, $3, $4)
            RETURNING *`,
            [student_name, email, phone || null, city || null]
        );

        res.status(201).json({
            success: true,
            message: "Student added successfully",
            student: result.rows[0]
        });

    } catch (error) {
        next(error);
    }
};

// 4. Update student
const updateStudent = async (req, res, next) => {
    try {
        const { id } = req.params;
        const { student_name, email, phone, city } = req.body;

        if (!student_name || !email) {
            return res.status(400).json({
                success: false,
                message: "Student name and email are required"
            });
        }

        const result = await pool.query(
            `UPDATE students
            SET student_name = $1,
                email = $2,
                phone = $3,
                city = $4
            WHERE student_id = $5
            RETURNING *`,
            [student_name, email, phone || null, city || null, id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Student not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Student updated successfully",
            student: result.rows[0]
        });

    } catch (error) {
        next(error);
    }
};

// 5. Delete student
const deleteStudent = async (req, res, next) => {
    try {
        const { id } = req.params;

        const result = await pool.query(
            "DELETE FROM students WHERE student_id = $1 RETURNING *",
            [id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Student not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Student deleted successfully",
            student: result.rows[0]
        });

    } catch (error) {
        next(error);
    }
};

module.exports = {
    getAllStudents,
    getStudentById,
    createStudent,
    updateStudent,
    deleteStudent
};
