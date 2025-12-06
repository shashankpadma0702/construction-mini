// server/models/Vendor.js
import { DataTypes } from "sequelize";

export default (sequelize) => {
  const Vendor = sequelize.define(
    "Vendor",
    {
      id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
      name: { type: DataTypes.STRING, allowNull: false },
      email: { type: DataTypes.STRING },
      phone: { type: DataTypes.STRING },
    },
    { tableName: "vendors" }
  );

  return Vendor;
};
