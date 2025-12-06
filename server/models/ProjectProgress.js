// server/models/ProjectProgress.js
import { DataTypes } from "sequelize";

export default (sequelize) => {
  const ProjectProgress = sequelize.define(
    "ProjectProgress",
    {
      id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
      date: { type: DataTypes.DATEONLY, allowNull: false },
      plannedPercent: { type: DataTypes.INTEGER, allowNull: false },
      actualPercent: { type: DataTypes.INTEGER, allowNull: false },
    },
    { tableName: "project_progress" }
  );

  return ProjectProgress;
};
