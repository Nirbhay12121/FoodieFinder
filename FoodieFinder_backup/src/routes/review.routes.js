const express = require("express");

const {addReview, getReview} = require("../controllers/review.controller");

const {verifyToken} = require("../middleware/auth.middleware");

const router = express.Router();

router.post("/", verifyToken, addReview);
router.get("/:restaurantId", getReview);

module.exports = router;