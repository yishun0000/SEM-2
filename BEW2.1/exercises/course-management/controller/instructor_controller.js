const Instructor = require("../models/Instructor");

exports.createInstructor = async (req, res) => {
  const newInstructor = new Instructor(req.body);
  newInstructor.save();
  res.json(newInstructor);
};

exports.updateInstructor = async (req, res) => {
  const instructorId = req.param.id;
  const instructor = await Instructor.findById(instructorId);

  const { name, qualification, profile, coursesTaught } = req.body;
  if (name !== undefined) instructor.name = name;
  if (qualification !== undefined) instructor.qualification = qualification;
  if (profile !== undefined) instructor.profile = profile;
  if (coursesTaught !== undefined) instructor.cursesTaught = cursesTaught;

  instructor.save();
  res.json(instructor);
};
