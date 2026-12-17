const Instructor = require("../models/Instructor");

exports.createInstructor = async (req, res) => {
  const newInstructor = new Instructor(req.body);
  newInstructor.save();
  res.json(newInstructor);
};

exports.updateInstructor = async (req, res) => {
  const instructor = req.param.id;
};
