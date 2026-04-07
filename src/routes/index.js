const express = require("express");
const userRoutes = require("./user.routes");
const transactionRoutes = require("./transaction.routes");

const router = express.Router();

router.get("/", (req, res) => {
  res.json({
    status: "success",
    message: "API del Proyecto Módulo 7 funcionando correctamente",
    data: null
  });
});

router.use("/api", userRoutes);
router.use("/api", transactionRoutes);

module.exports = router;