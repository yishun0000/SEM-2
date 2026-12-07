const express = require('express')
const review_controller = require("../controllers/review_controller")
const router = express.Router()

router.get("/", review_controller.getAllReviews)
router.get("/:id", review_controller.getReviewById)

module.exports = router