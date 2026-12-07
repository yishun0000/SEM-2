const express = require('express')
const book_controller = require("../controllers/book_controller")
const router = express.Router()

router.get("/", book_controller.getAllBooks)
router.get("/:id", book_controller.getBookById)

module.exports = router