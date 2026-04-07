const sequelize = require("../config/db");
const User = require("./User");
const Order = require("./Order");

User.hasMany(Order, {
  foreignKey: "userId",
  as: "orders",
  onDelete: "CASCADE"
});

Order.belongsTo(User, {
  foreignKey: "userId",
  as: "user"
});

module.exports = {
  sequelize,
  User,
  Order
};