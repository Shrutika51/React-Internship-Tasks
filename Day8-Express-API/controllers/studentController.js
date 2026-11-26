
const studentService = require("../services/studentService");

// GET - All students
const getAllStudents = (req, res) => {
  const students = studentService.getAllStudents();

  res.status(200).json({
    success: true,
    message: "Students fetched successfully",
    data: students,
  });
};

// GET - Student by ID
const getStudentById = (req, res) => {
  const student = studentService.getStudentById(req.params.id);

  if (!student) {
    return res.status(404).json({
      success: false,
      message: "Student not found",
    });
  }

  res.status(200).json({
    success: true,
    data: student,
  });
};

// POST - Add student
const addStudent = (req, res) => {
  const { name, email, course } = req.body;

  if (!name || !email || !course) {
    return res.status(400).json({
      success: false,
      message: "Name, email and course are required",
    });
  }

  const newStudent = studentService.addStudent({
    name,
    email,
    course,
  });

  res.status(201).json({
    success: true,
    message: "Student added successfully",
    data: newStudent,
  });
};

// PUT - Update student
const updateStudent = (req, res) => {
  const { name, email, course } = req.body;

  if (!name || !email || !course) {
    return res.status(400).json({
      success: false,
      message: "Name, email and course are required",
    });
  }

  const updatedStudent = studentService.updateStudent(
    req.params.id,
    { name, email, course }
  );

  if (!updatedStudent) {
    return res.status(404).json({
      success: false,
      message: "Student not found",
    });
  }

  res.status(200).json({
    success: true,
    message: "Student updated successfully",
    data: updatedStudent,
  });
};

// DELETE - Remove student
const deleteStudent = (req, res) => {
  const deletedStudent = studentService.deleteStudent(req.params.id);

  if (!deletedStudent) {
    return res.status(404).json({
      success: false,
      message: "Student not found",
    });
  }

  res.status(200).json({
    success: true,
    message: "Student deleted successfully",
    data: deletedStudent,
  });
};

module.exports = {
  getAllStudents,
  getStudentById,
  addStudent,
  updateStudent,
  deleteStudent,
};
