const express = require('express')
const author_controller = require("../controllers/author_controller")
const router = express.Router()

router.get("/", author_controller.getAllAuthors)
router.get("/:id", author_controller.getAuthorById)

module.exports = router