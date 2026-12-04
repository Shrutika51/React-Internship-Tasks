const pool = require('../config/db');

// Student validation
const validateStudent = (name, email, course) => {

    if (
        typeof name !== 'string' ||
        typeof email !== 'string' ||
        typeof course !== 'string'
    ) {
        return 'Name, email and course are required';
    }

    if (!name.trim() || !email.trim() || !course.trim()) {
        return 'Name, email and course cannot be empty';
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
        return 'Please enter a valid email address';
    }

    if (name.trim().length > 100 || course.trim().length > 100) {
        return 'Name and course must not exceed 100 characters';
    }

    return null;
};

// Get students with pagination
exports.getStudents = async (req, res, next) => {
    try {
        const page = Math.max(parseInt(req.query.page) || 1, 1);
        const limit = Math.min(Math.max(parseInt(req.query.limit) || 5, 1), 50);
        const offset = (page - 1) * limit;

        const countResult = await pool.query(
            'SELECT COUNT(*) FROM students'
        );

        const result = await pool.query(
            'SELECT * FROM students ORDER BY id DESC LIMIT $1 OFFSET $2',
            [limit, offset]
        );

        const total = parseInt(countResult.rows[0].count);

        res.json({
            students: result.rows,
            currentPage: page,
            totalPages: Math.ceil(total / limit),
            totalStudents: total
        });

    } catch (error) {
        next(error);
    }
};

// Add student
exports.addStudent = async (req, res, next) => {
    try {
        const { name, email, course } = req.body || {};

        const validationError = validateStudent(name, email, course);

        if (validationError) {
            return res.status(400).json({ message: validationError });
        }

        const result = await pool.query(
            'INSERT INTO students (name, email, course) VALUES ($1, $2, $3) RETURNING *',
            [name.trim(), email.trim(), course.trim()]
        );

        res.status(201).json(result.rows[0]);

    } catch (error) {
        next(error);
    }
};

// Update student
exports.updateStudent = async (req, res, next) => {
    try {
        const { name, email, course } = req.body || {};
        const id = req.params.id;

        if (!/^[1-9]\d*$/.test(id)) {
            return res.status(400).json({ message: 'Invalid student ID' });
        }

        const validationError = validateStudent(name, email, course);

        if (validationError) {
            return res.status(400).json({ message: validationError });
        }

        const result = await pool.query(
            'UPDATE students SET name=$1, email=$2, course=$3 WHERE id=$4 RETURNING *',
            [name.trim(), email.trim(), course.trim(), id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({ message: 'Student not found' });
        }

        res.json(result.rows[0]);

    } catch (error) {
        next(error);
    }
};

// Delete student
exports.deleteStudent = async (req, res, next) => {
    try {
        const id = req.params.id;

        if (!/^[1-9]\d*$/.test(id)) {
            return res.status(400).json({ message: 'Invalid student ID' });
        }

        const result = await pool.query(
            'DELETE FROM students WHERE id=$1 RETURNING *',
            [id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({ message: 'Student not found' });
        }

        res.json({ message: 'Student deleted successfully' });

    } catch (error) {
        next(error);
    }
};