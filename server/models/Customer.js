// server/models/Customer.js
import { DataTypes } from "sequelize";

export default (sequelize) => {
  const Customer = sequelize.define(
    "Customer",
    {
      id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
      name: { type: DataTypes.STRING, allowNull: false },
      email: { type: DataTypes.STRING },
      phone: { type: DataTypes.STRING },
    },
    { tableName: "customers" }
  );

  return Customer;
};
