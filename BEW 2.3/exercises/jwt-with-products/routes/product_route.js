const express = require("express")
const product_controller = require("../controllers/product_controller")
const auth = require("../middlewares/auth")

const router = express.Router()

router.use(express.json())

router.get("/", auth, product_controller.allProducts)
router.get("/:id", auth, product_controller.getProductById)

module.exports = router