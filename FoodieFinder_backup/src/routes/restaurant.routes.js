const express = require("express");
const { getRestaurants, getRestaurantById, addRestaurant } = require("../controllers/restaurant.controller");
const { verifyToken } = require("../middleware/auth.middleware");

const router = express.Router();

router.get("/", getRestaurants);
router.get("/:id", getRestaurantById);
router.post("/", verifyToken, addRestaurant); // Only logged-in users can add a restaurant

module.exports = router;
