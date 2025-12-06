// server/models/Payment.js
import { DataTypes } from "sequelize";

export default (sequelize) => {
  const Payment = sequelize.define(
    "Payment",
    {
      id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
      amount: { type: DataTypes.DECIMAL(15, 2), allowNull: false },
      currency: { type: DataTypes.STRING, defaultValue: "INR" },
      paymentDate: { type: DataTypes.DATEONLY, allowNull: false },
      method: { type: DataTypes.STRING },
    },
    { tableName: "payments" }
  );

  return Payment;
};
