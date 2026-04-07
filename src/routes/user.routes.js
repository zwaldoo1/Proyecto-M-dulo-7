const express = require("express");
const {
  getAllUsers,
  getUsersRawSQL,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
  getUsersWithOrders,
  getUserWithOrdersById
} = require("../controllers/user.controller");

const router = express.Router();

router.get("/usuarios", getAllUsers);
router.get("/usuarios-sql", getUsersRawSQL);
router.get("/usuarios-con-pedidos", getUsersWithOrders);
router.get("/usuarios/:id", getUserById);
router.get("/usuarios/:id/pedidos", getUserWithOrdersById);
router.post("/usuarios", createUser);
router.put("/usuarios/:id", updateUser);
router.delete("/usuarios/:id", deleteUser);

module.exports = router;