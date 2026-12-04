
const express = require("express");

const router = express.Router();

const {
    getAllStudents,
    getStudentById,
    createStudent,
    updateStudent,
    deleteStudent
} = require("../controllers/studentController");
  

/**
 * @swagger
 * /api/students:
 *   get:
 *     summary: Get all students
 *     description: Retrieve all students from the database
 *     tags: [Students]
 *     responses:
 *       200:
 *         description: Students fetched successfully
 *       500:
 *         description: Internal server error
 */
// GET all students
router.get("/", getAllStudents);

/**
 * @swagger
 * /api/students/{id}:
 *   get:
 *     summary: Get student by ID
 *     description: Retrieve a student using their student ID
 *     tags: [Students]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Student ID
 *     responses:
 *       200:
 *         description: Student fetched successfully
 *       404:
 *         description: Student not found
 *       500:
 *         description: Internal server error
 */
// GET student by ID
router.get("/:id", getStudentById);

/**
 * @swagger
 * /api/students:
 *   post:
 *     summary: Create a new student
 *     description: Add a new student to the database
 *     tags: [Students]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - student_name
 *               - email
 *             properties:
 *               student_name:
 *                 type: string
 *                 example: Shrutika Mehare
 *               email:
 *                 type: string
 *                 example: shrutika@gmail.com
 *     responses:
 *       201:
 *         description: Student created successfully
 *       400:
 *         description: Student name and email are required
 *       500:
 *         description: Internal server error
 */
router.post("/", createStudent);
// POST new student
router.post("/", createStudent);

/**
 * @swagger
 * /api/students/{id}:
 *   put:
 *     summary: Update student details
 *     description: Update an existing student using their ID
 *     tags: [Students]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Student ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - student_name
 *               - email
 *             properties:
 *               student_name:
 *                 type: string
 *                 example: Shrutika Mehare
 *               email:
 *                 type: string
 *                 example: shrutika@gmail.com
 *     responses:
 *       200:
 *         description: Student updated successfully
 *       400:
 *         description: Student name and email are required
 *       404:
 *         description: Student not found
 *       500:
 *         description: Internal server error
 */
router.put("/:id", updateStudent);
// PUT update student
router.put("/:id", updateStudent);

/**
 * @swagger
 * /api/students/{id}:
 *   delete:
 *     summary: Delete a student
 *     description: Delete an existing student using their ID
 *     tags: [Students]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Student ID
 *     responses:
 *       200:
 *         description: Student deleted successfully
 *       404:
 *         description: Student not found
 *       500:
 *         description: Internal server error
 */
router.delete("/:id", deleteStudent);
// DELETE student
router.delete("/:id", deleteStudent);

module.exports = router;
