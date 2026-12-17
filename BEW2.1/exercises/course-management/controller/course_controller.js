const Course = require("../models/Course");
const Instructor = require("../models/Instructor");

exports.createCourse = async (req, res) => {
  const newCourse = new Course(req.body);
  await newCourse.save();

  const instructorId = req.body.instructor;

  const coursesTaughtByInstructor = await Course.find({
    instructor: instructorId,
  }); // Find all courses taught by same instructor
  const numberOfCourses = coursesTaughtByInstructor.length; // Get the number of courses

  const instructor = await Instructor.findById(instructorId); // Find the instructor
  instructor.coursesTaught = numberOfCourses; // Update his number of courses taught based on latest number
  res.json(newCourse);
};

exports.updateCourse = async (req, res) => {
  const courseId = req.params.id;
  const course = await Course.findById(courseId);

  const {
    title,
    instructor: instructorId,
    startDate,
    endDate,
    subject,
    description,
    enrollmentCount,
  } = req.body;

  if (title !== undefined) course.title = title;
  if (startDate !== undefined) course.startDate = startDate;
  if (endDate !== undefined) course.endDate = endDate;
  if (subject !== undefined) course.subject = subject;
  if (description !== undefined) course.description = description;
  if (enrollmentCount !== undefined) course.enrollmentCount = enrollmentCount;
  if (instructorId !== undefined) course.instructor = instructor;

  course.save();

  if (instructorId !== undefined) {
    const coursesTaughtByInstructor = await Course.find({
      instructor: instructorId,
    }); // Find all courses taught by same instructor
    const numberOfCourses = coursesTaughtByInstructor.length; // Get the number of courses

    const instructor = await Instructor.findById(instructorId); // Find the instructor
    instructor.coursesTaught = numberOfCourses; // Update his number of courses taught based on latest number
    await instructor.save();
  }
  res.json(course);
};
