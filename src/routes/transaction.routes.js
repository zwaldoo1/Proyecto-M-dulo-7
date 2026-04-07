const express = require("express");
const { createUserWithOrder } = require("../controllers/transaction.controller");

const router = express.Router();

router.post("/transacciones/usuario-pedido", createUserWithOrder);

module.exports = router;