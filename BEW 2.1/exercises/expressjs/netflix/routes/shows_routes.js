const express = require("express");
const showController = require("../controllers/shows_controller");

const router = express.Router();

router.use(express.json());

router.post("/", showController.addNewShow);

router.put("/:id", showController.updateShow);

router.delete("/:id", showController.deleteShow);

router.get("/", showController.getAllShows);
router.get("/:id", showController.getShowById);
router.get("/genre", showController.getShowByGenre);
router.get("/rating", showController.getShowByMinimumRating);
router.get("/premiereyear", showController.getShowByMinPremiereYear);

module.exports = router;
