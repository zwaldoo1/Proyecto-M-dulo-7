const { Op, QueryTypes } = require("sequelize");
const { User, Order, sequelize } = require("../models");
const { successResponse, errorResponse } = require("../utils/response");

const sanitizeUser = (user) => {
  const plainUser = user.get ? user.get({ plain: true }) : user;
  delete plainUser.password;
  return plainUser;
};

const getAllUsers = async (req, res, next) => {
  try {
    const { nombre } = req.query;

    const where = {};
    if (nombre) {
      where.nombre = {
        [Op.iLike]: `%${nombre}%`
      };
    }

    const users = await User.findAll({
      where,
      order: [["id", "ASC"]]
    });

    const sanitizedUsers = users.map(sanitizeUser);

    return successResponse(res, 200, "Usuarios obtenidos correctamente", sanitizedUsers);
  } catch (error) {
    next(error);
  }
};

const getUsersRawSQL = async (req, res, next) => {
  try {
    const users = await sequelize.query(
      'SELECT id, nombre, email, "createdAt", "updatedAt" FROM users ORDER BY id ASC',
      { type: QueryTypes.SELECT }
    );

    return successResponse(
      res,
      200,
      "Usuarios obtenidos correctamente mediante SQL manual",
      users
    );
  } catch (error) {
    next(error);
  }
};

const getUserById = async (req, res, next) => {
  try {
    const { id } = req.params;

    const user = await User.findByPk(id);

    if (!user) {
      return errorResponse(res, 404, "Usuario no encontrado");
    }

    return successResponse(res, 200, "Usuario obtenido correctamente", sanitizeUser(user));
  } catch (error) {
    next(error);
  }
};

const createUser = async (req, res, next) => {
  try {
    const { nombre, email, password } = req.body;

    if (!nombre || !email || !password) {
      return errorResponse(res, 400, "Nombre, email y password son obligatorios");
    }

    const newUser = await User.create({ nombre, email, password });

    return successResponse(res, 201, "Usuario creado correctamente", sanitizeUser(newUser));
  } catch (error) {
    next(error);
  }
};

const updateUser = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { nombre, email } = req.body;

    const user = await User.findByPk(id);

    if (!user) {
      return errorResponse(res, 404, "Usuario no encontrado");
    }

    if (nombre !== undefined) user.nombre = nombre;
    if (email !== undefined) user.email = email;

    await user.save();

    return successResponse(res, 200, "Usuario actualizado correctamente", sanitizeUser(user));
  } catch (error) {
    next(error);
  }
};

const deleteUser = async (req, res, next) => {
  try {
    const { id } = req.params;

    const user = await User.findByPk(id);

    if (!user) {
      return errorResponse(res, 404, "Usuario no encontrado");
    }

    await user.destroy();

    return successResponse(res, 200, "Usuario eliminado correctamente");
  } catch (error) {
    next(error);
  }
};

const getUsersWithOrders = async (req, res, next) => {
  try {
    const users = await User.findAll({
      attributes: { exclude: ["password"] },
      include: [
        {
          model: Order,
          as: "orders"
        }
      ],
      order: [["id", "ASC"]]
    });

    return successResponse(
      res,
      200,
      "Usuarios con sus pedidos obtenidos correctamente",
      users
    );
  } catch (error) {
    next(error);
  }
};

const getUserWithOrdersById = async (req, res, next) => {
  try {
    const { id } = req.params;

    const user = await User.findByPk(id, {
      attributes: { exclude: ["password"] },
      include: [
        {
          model: Order,
          as: "orders"
        }
      ]
    });

    if (!user) {
      return errorResponse(res, 404, "Usuario no encontrado");
    }

    return successResponse(
      res,
      200,
      "Usuario con sus pedidos obtenido correctamente",
      user
    );
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAllUsers,
  getUsersRawSQL,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
  getUsersWithOrders,
  getUserWithOrdersById
};