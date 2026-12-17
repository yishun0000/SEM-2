const express = require("express");
const course_controller = require("../controllers/course_controller");

const router = express.Router();

router.use(express.json());

module.exports = router;
