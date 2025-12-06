// server/models/User.js
import { DataTypes } from "sequelize";

export default (sequelize) => {
  const User = sequelize.define(
    "User",
    {
      id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
      name: { type: DataTypes.STRING, allowNull: false },
      email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
        validate: { isEmail: true },
      },
      passwordHash: { type: DataTypes.STRING, allowNull: false },
      role: {
        type: DataTypes.ENUM("ADMIN", "FINANCE_MANAGER", "PROJECT_MANAGER"),
        allowNull: false,
        defaultValue: "PROJECT_MANAGER",
      },
      isActive: { type: DataTypes.BOOLEAN, defaultValue: true },
    },
    { tableName: "users", timestamps: true }
  );

  return User;
};
