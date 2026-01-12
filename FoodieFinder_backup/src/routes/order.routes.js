const express = require("express");

const {placeOrder, getUserOrders, updateOrderStatus} = require("../controllers/order.controller")

const {verifyToken} = require("../middleware/auth.middleware")

const router = express.Router();

router.post("/", verifyToken, placeOrder); //secure route
router.get("/:userId", verifyToken, getUserOrders);
router.put("/:orderId", verifyToken, updateOrderStatus);

module.exports = router;