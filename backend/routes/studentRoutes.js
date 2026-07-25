const express = require("express");
const router = express.Router();

const {
  addStudent,
  getStudents,
  getStudentById,
  updateStudent,
  deleteStudent
} = require("../controllers/studentController");


// ADD STUDENT
router.post("/", addStudent);


// GET ALL STUDENTS
router.get("/", getStudents);


// GET ONE STUDENT
router.get("/:id", getStudentById);


// UPDATE STUDENT
router.put("/:id", updateStudent);


// DELETE STUDENT
router.delete("/:id", deleteStudent);


module.exports = router;