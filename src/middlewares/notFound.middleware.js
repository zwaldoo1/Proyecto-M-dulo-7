const { errorResponse } = require("../utils/response");

const notFoundMiddleware = (req, res) => {
  return errorResponse(res, 404, "Ruta no encontrada");
};

module.exports = notFoundMiddleware;