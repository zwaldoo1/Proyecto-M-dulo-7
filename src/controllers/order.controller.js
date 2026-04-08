const { Order } = require("../models");

const getAllOrders = async (req, res, next) => {
  try {
    const orders = await Order.findAll();

    return res.status(200).json({
      status: "success",
      message: "Pedidos obtenidos correctamente",
      data: orders
    });
  } catch (error) {
    next(error);
  }
};

const createOrder = async (req, res, next) => {
  try {
    const { producto, total, userId } = req.body;

    if (!producto || total == null || !userId) {
      return res.status(400).json({
        status: "error",
        message: "producto, total y userId son obligatorios",
        data: null
      });
    }

    const order = await Order.create({ producto, total, userId });

    return res.status(201).json({
      status: "success",
      message: "Pedido creado correctamente",
      data: order
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAllOrders,
  createOrder
};