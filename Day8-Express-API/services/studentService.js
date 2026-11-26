
let students = require("../data/students");

// GET all students
const getAllStudents = () => {
  return students;
};

// GET student by ID
const getStudentById = (id) => {
  return students.find((student) => student.id === Number(id));
};

// POST - Add new student
const addStudent = (studentData) => {
  const newStudent = {
    id: students.length > 0
      ? Math.max(...students.map((s) => s.id)) + 1
      : 1,
    ...studentData,
  };

  students.push(newStudent);
  return newStudent;
};

// PUT - Update student
const updateStudent = (id, studentData) => {
  const index = students.findIndex(
    (student) => student.id === Number(id)
  );

  if (index === -1) {
    return null;
  }

  students[index] = {
    ...students[index],
    ...studentData,
    id: Number(id),
  };

  return students[index];
};

// DELETE - Remove student
const deleteStudent = (id) => {
  const index = students.findIndex(
    (student) => student.id === Number(id)
  );

  if (index === -1) {
    return null;
  }

  const deletedStudent = students[index];
  students.splice(index, 1);

  return deletedStudent;
};

module.exports = {
  getAllStudents,
  getStudentById,
  addStudent,
  updateStudent,
  deleteStudent,
};
