const { ValidationError, UniqueConstraintError } = require("sequelize");
const { errorResponse } = require("../utils/response");

const errorMiddleware = (error, req, res, next) => {
  console.error("ERROR:", error.message);

  if (error instanceof ValidationError || error instanceof UniqueConstraintError) {
    return errorResponse(
      res,
      400,
      "Error de validación",
      error.errors.map((err) => err.message)
    );
  }

  return errorResponse(res, 500, error.message || "Error interno del servidor");
};

module.exports = errorMiddleware;