// server/models/Invoice.js
import { DataTypes } from "sequelize";

export default (sequelize) => {
  const Invoice = sequelize.define(
    "Invoice",
    {
      id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
      invoiceNumber: { type: DataTypes.STRING, allowNull: false, unique: true },
      type: {
        type: DataTypes.ENUM("RECEIVABLE", "PAYABLE"),
        allowNull: false,
      },
      amount: { type: DataTypes.DECIMAL(15, 2), allowNull: false },
      currency: { type: DataTypes.STRING, defaultValue: "INR" },
      dueDate: { type: DataTypes.DATEONLY, allowNull: false },
      status: {
        type: DataTypes.ENUM("PENDING", "PARTIALLY_PAID", "PAID", "OVERDUE"),
        defaultValue: "PENDING",
      },
      paidAmount: { type: DataTypes.DECIMAL(15, 2), defaultValue: 0 },
    },
    { tableName: "invoices" }
  );

  return Invoice;
};
