const Course = require("../models/Course");

exports.createCourse = async (req, res) => {
  const newCourse = new Course(req.body);
  await newCourse.save();

  const instructorId = req.body.instructor;
  const coursesTaughtByInstructor = await Course.find({
    instructor: instructorId,
  }); // Find all course taught by same instructor
  const numberOfCourses = coursesTaughtByInstructor.length;

  const instructor = await Instructor.findById(instructorId); // Find the instructor
  instructor.coursesTaught = numberOfCourses; // Update his number of curses taught based on latest number
  res.json(newCourse);
};
