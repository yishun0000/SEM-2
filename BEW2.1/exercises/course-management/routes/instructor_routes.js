const express = require("express");
const instructor_controller = require("../conr=trollers/instructor_controller");

const router = express.Router();

router.use(express.json());

router.post("/", instructor_controller.createInstructor);

module.exports = router;
