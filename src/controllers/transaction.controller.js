const { sequelize, User, Order } = require("../models");
const { successResponse, errorResponse } = require("../utils/response");

const createUserWithOrder = async (req, res, next) => {
  const transaction = await sequelize.transaction();

  try {
    const { nombre, email, password, producto, total, forceError } = req.body;

    if (!nombre || !email || !password || !producto || total === undefined) {
      await transaction.rollback();
      return errorResponse(
        res,
        400,
        "Nombre, email, password, producto y total son obligatorios"
      );
    }

    const user = await User.create(
      { nombre, email, password },
      { transaction }
    );

    if (forceError) {
      throw new Error("Error forzado para probar rollback");
    }

    const order = await Order.create(
      {
        producto,
        total,
        userId: user.id
      },
      { transaction }
    );

    await transaction.commit();

    return successResponse(
      res,
      201,
      "Usuario y pedido creados correctamente con transacción",
      {
        user: {
          id: user.id,
          nombre: user.nombre,
          email: user.email
        },
        order
      }
    );
  } catch (error) {
    await transaction.rollback();
    next(error);
  }
};

module.exports = {
  createUserWithOrder
};