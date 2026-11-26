
const express = require("express");

const router = express.Router();

const studentController = require("../controllers/studentController");

// GET - Get all students
router.get("/", studentController.getAllStudents);

// GET - Get student by ID
router.get("/:id", studentController.getStudentById);

// POST - Add new student
router.post("/", studentController.addStudent);

// PUT - Update student
router.put("/:id", studentController.updateStudent);

// DELETE - Delete student
router.delete("/:id", studentController.deleteStudent);

module.exports = router;
