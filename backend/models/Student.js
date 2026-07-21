const mongoose = require("mongoose");

const StudentSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Student name is required"],
      trim: true,
    },
    major: {
      type: String,
      required: [true, "Major is required"],
    },
    course: {
      type: String,
      required: [true, "Course is required"],
    },
    marks: {
      type: Number,
      required: [true, "Marks are required"],
      min: 0,
      max: 100,
    },
    grade: {
      type: String,
    },
    meaning: {
      type: String,
    },
    color: {
      type: String,
    },
    status: {
      type: String,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Student", StudentSchema);