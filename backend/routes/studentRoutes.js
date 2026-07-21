const express = require("express");
const router = express.Router();

const {
  addStudent,
  getStudentsById,
  updateStudent,
  deleteStudent,
} = require("../controllers/studentController");

router.post("/", addStudent);

router.get("/", getStudentsById);

router.put("/:id", updateStudent);

router.delete("/:id", deleteStudent);

module.exports = router;