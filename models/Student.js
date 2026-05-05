const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Student name is required"],
    },
    email: {
      type: String,
      unique: true,
      required: [true, "Email is required"],
    },
    studentId: {
      type: String,
      unique: true,
      required: [true, "Student ID is required"],
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Student", studentSchema);
