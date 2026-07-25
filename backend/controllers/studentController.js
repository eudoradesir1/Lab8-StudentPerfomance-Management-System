const Student = require("../models/Student");

// Grade Function
function calculateGrade(marks) {
  if (marks >= 93) {
    return {
      grade: "A",
      meaning: "Excellent",
      color: "green",
      status: "Pass"
    };
  }
  if (marks >= 90) {
    return {
      grade: "A-",
      meaning: "Excellent",
      color: "green",
      status: "Pass"
    };
  }
  if (marks >= 87) {
    return {
      grade: "B+",
      meaning: "Very Good",
      color: "blue",
      status: "Pass"
    };
  }
  if (marks >= 83) {
    return {
      grade: "B",
      meaning: "Good",
      color: "blue",
      status: "Pass"
    };
  }
  if (marks >= 80) {
    return {
      grade: "B-",
      meaning: "Good",
      color: "blue",
      status: "Pass"
    };
  }
  if (marks >= 77) {
    return {
      grade: "C+",
      meaning: "Satisfactory",
      color: "orange",
      status: "Pass"
    };
  }
  if (marks >= 73) {
    return {
      grade: "C",
      meaning: "Satisfactory",
      color: "orange",
      status: "Pass"
    };
  }
  if (marks >= 70) {
    return {
      grade: "C-",
      meaning: "Satisfactory",
      color: "orange",
      status: "Pass"
    };
  }
  if (marks >= 67) {
    return {
      grade: "D+",
      meaning: "Poor",
      color: "red",
      status: "Pass"
    };
  }
  if (marks >= 60) {
    return {
      grade: "D",
      meaning: "Poor",
      color: "red",
      status: "Pass"
    };
  }

  return {
    grade: "F",
    meaning: "Fail",
    color: "darkred",
    status: "Fail"
  };
}
exports.addStudent = async (req, res) => {

  try {

    const { name, major, course, marks } = req.body;

    const existingStudent = await Student.findOne({
    name,
    major,
    course
});

if(existingStudent){

    return res.status(400).json({
        message:"This student already exists."
    });

}

    // Required fields

    if (!name || !major || !course || marks === undefined) {

      return res.status(400).json({
        message: "All fields are required"
      });

    }



    // Name validation

    if (!/^[a-zA-Z\s]+$/.test(name)) {

      return res.status(400).json({

        message:
        "Student name can only contain letters"

      });

    }



    // Marks validation

    if (isNaN(marks)) {

      return res.status(400).json({

        message:
        "Marks must be a number"

      });

    }



    if (marks < 0 || marks > 100) {

      return res.status(400).json({

        message:
        "Marks must be between 0 and 100"

      });

    }

    const gradeInfo = calculateGrade(marks);

    const student = new Student({
      name,
      major,
      course,
      marks,
      grade: gradeInfo.grade,
      meaning: gradeInfo.meaning,
      color: gradeInfo.color,
      status: gradeInfo.status
    });

    await student.save();

    res.status(201).json(student);

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

exports.getStudents = async (req,res)=>{
  try {

    const students = await Student.find();

    res.json(students);

  } catch(error){

    res.status(500).json({
      message:error.message
    });

  }
};

exports.getStudentById = async (req,res)=>{

  try {

    const student = await Student.findById(req.params.id);


    if(!student){

      return res.status(404).json({
        message:"Student not found"
      });

    }


    res.json(student);


  } catch(error){

    res.status(500).json({
      message:error.message
    });

  }

};
exports.updateStudent = async (req, res) => {
  try {

    const { name, major, course, marks } = req.body;


    // Required fields
    if (!name || !major || !course || marks === undefined) {
      return res.status(400).json({
        message: "All fields are required"
      });
    }


    // Name validation
    if (!/^[a-zA-Z\s]+$/.test(name)) {
      return res.status(400).json({
        message: "Student name can only contain letters"
      });
    }


    // Marks validation
    if (isNaN(marks)) {
      return res.status(400).json({
        message: "Marks must be a number"
      });
    }


    if (marks < 0 || marks > 100) {
      return res.status(400).json({
        message: "Marks must be between 0 and 100"
      });
    }


    const gradeInfo = calculateGrade(Number(marks));


    const updatedStudent = await Student.findByIdAndUpdate(
      req.params.id,
      {
        name,
        major,
        course,
        marks,
        grade: gradeInfo.grade,
        meaning: gradeInfo.meaning,
        color: gradeInfo.color,
        status: gradeInfo.status
      },
      {
        new: true
      }
    );


    if (!updatedStudent) {
      return res.status(404).json({
        message:"Student not found"
      });
    }


    res.json(updatedStudent);


  } catch(error){

    res.status(500).json({
      message:error.message
    });

  }
};
// DELETE STUDENT
exports.deleteStudent = async (req, res) => {
  try {

    await Student.findByIdAndDelete(req.params.id);

    res.json({
      message: "Student deleted successfully"
    });

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }
};