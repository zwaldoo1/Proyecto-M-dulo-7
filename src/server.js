require("dotenv").config();
const app = require("./app");
const { sequelize } = require("./models");
const seedDatabase = require("./services/seed.service");

const PORT = process.env.PORT || 3000;

const startServer = async () => {
  try {
    await sequelize.authenticate();
    console.log("Conexión a la base de datos establecida correctamente.");

    await sequelize.sync({ alter: true });
    console.log("Modelos sincronizados correctamente.");

    await seedDatabase();

    app.listen(PORT, () => {
      console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("No se pudo iniciar la aplicación:");
    console.error(error);
  }
};

startServer();