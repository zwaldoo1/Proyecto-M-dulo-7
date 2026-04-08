const uploadFile = async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        status: "error",
        message: "No se recibió ningún archivo",
        data: null
      });
    }

    return res.status(201).json({
      status: "success",
      message: "Archivo subido correctamente",
      data: {
        filename: req.file.filename,
        path: `/uploads/${req.file.filename}`
      }
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  uploadFile
};