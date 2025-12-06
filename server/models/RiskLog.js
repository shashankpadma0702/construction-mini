// server/models/RiskLog.js
import { DataTypes } from "sequelize";

export default (sequelize) => {
  const RiskLog = sequelize.define(
    "RiskLog",
    {
      id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
      description: { type: DataTypes.STRING, allowNull: false },
      level: {
        type: DataTypes.ENUM("LOW", "MEDIUM", "HIGH", "CRITICAL"),
        defaultValue: "LOW",
      },
    },
    { tableName: "risk_logs" }
  );

  return RiskLog;
};
