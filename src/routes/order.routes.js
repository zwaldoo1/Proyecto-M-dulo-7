const express = require("express");
const authMiddleware = require("../middlewares/auth.middleware");
const {
  getAllOrders,
  createOrder
} = require("../controllers/order.controller");

const router = express.Router();

router.get("/orders", authMiddleware, getAllOrders);
router.post("/orders", authMiddleware, createOrder);

module.exports = router;