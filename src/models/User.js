const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const User = sequelize.define(
  "User",
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true
    },
    nombre: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        notEmpty: {
          msg: "El nombre es obligatorio"
        }
      }
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: {
        msg: "El email ya está registrado"
      },
      validate: {
        isEmail: {
          msg: "Debe ingresar un email válido"
        },
        notEmpty: {
          msg: "El email es obligatorio"
        }
      }
    },
    password: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        notEmpty: {
          msg: "La contraseña es obligatoria"
        },
        len: {
          args: [6, 100],
          msg: "La contraseña debe tener al menos 6 caracteres"
        }
      }
    }
  },
  {
    tableName: "users",
    timestamps: true
  }
);

module.exports = User;