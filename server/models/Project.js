// server/models/Project.js
import { DataTypes } from "sequelize";

export default (sequelize) => {
  const Project = sequelize.define(
    "Project",
    {
      id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
      name: { type: DataTypes.STRING, allowNull: false },
      budget: { type: DataTypes.DECIMAL(15, 2), allowNull: false },
      spent: { type: DataTypes.DECIMAL(15, 2), defaultValue: 0 },
      status: {
        type: DataTypes.ENUM("ACTIVE", "COMPLETED", "ON_HOLD"),
        defaultValue: "ACTIVE",
      },
      startDate: { type: DataTypes.DATEONLY },
      endDate: { type: DataTypes.DATEONLY },
    },
    { tableName: "projects" }
  );

  return Project;
};
