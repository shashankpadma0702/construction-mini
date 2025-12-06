// server/models/Role.js
import { DataTypes } from "sequelize";

export default (sequelize) => {
  const Role = sequelize.define(
    "Role",
    {
      id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
      name: {
        type: DataTypes.ENUM("ADMIN", "FINANCE_MANAGER", "PROJECT_MANAGER"),
        allowNull: false,
        unique: true,
      },
      description: { type: DataTypes.STRING },
    },
    { tableName: "roles", timestamps: false }
  );

  return Role;
};
