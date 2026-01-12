const express = require("express");
const { getMenuByRestaurant, getMenuItemById, addMenuItem, deleteMenuItem } = require("../controllers/menu.controller");
const { verifyToken } = require("../middleware/auth.middleware");

const router = express.Router();

router.get("/:restaurantId", getMenuByRestaurant);
router.get("/item/:id", getMenuItemById);
router.post("/", verifyToken, addMenuItem); // Secure route: Only logged-in users can add menu items
router.delete("/:id", verifyToken, deleteMenuItem); // Secure route: Only logged-in users can delete

module.exports = router;
