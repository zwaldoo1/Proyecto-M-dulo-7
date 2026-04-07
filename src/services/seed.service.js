const { User, Order } = require("../models");

const seedDatabase = async () => {
  const totalUsers = await User.count();

  if (totalUsers === 0) {
    const user1 = await User.create({
      nombre: "Juan Pérez",
      email: "juan@example.com",
      password: "123456"
    });

    const user2 = await User.create({
      nombre: "María López",
      email: "maria@example.com",
      password: "123456"
    });

    const user3 = await User.create({
      nombre: "Carlos Díaz",
      email: "carlos@example.com",
      password: "123456"
    });

    await Order.bulkCreate([
      { producto: "Mouse", total: 15.99, userId: user1.id },
      { producto: "Teclado", total: 35.5, userId: user1.id },
      { producto: "Monitor", total: 220.0, userId: user2.id }
    ]);

    console.log("Seed inicial cargado correctamente.");
  }
};

module.exports = seedDatabase;