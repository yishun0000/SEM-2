const express = require("express");
const instructor_controller = require("../controller/instructor_controller");

const router = express.Router();

router.use(express.json());

router.post("/", instructor_controller.createInstructor);

module.exports = router;
