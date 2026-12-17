const Instructor = require("../models/Instructor");

exports.createInstructor = async (req, res) => {
  const newInstructor = new Instructor(req.body);
  newInstructor.save();
  res.json(newInstructor);
};

exports.updateInstructor = async (req, res) => {
  const instructorId = req.param.id;
  const instructor = await Instructor.findById(instructorId);
};
