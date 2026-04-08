const express = require("express");
const authRoutes = require("./auth.routes");
const orderRoutes = require("./order.routes");
const userRoutes = require("./user.routes");

const router = express.Router();

router.get("/", (req, res) => {
  res.status(200).json({
    status: "success",
    message: "API del Proyecto Módulo 8 funcionando correctamente",
    data: null
  });
});

router.use("/api", authRoutes);
router.use("/api", orderRoutes);
router.use("/api", userRoutes);

module.exports = router;