// server/models/ExchangeRate.js
import { DataTypes } from "sequelize";

export default (sequelize) => {
  const ExchangeRate = sequelize.define(
    "ExchangeRate",
    {
      id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
      fromCurrency: { type: DataTypes.STRING, allowNull: false },
      toCurrency: { type: DataTypes.STRING, allowNull: false },
      rate: { type: DataTypes.DECIMAL(18, 6), allowNull: false },
      asOfDate: { type: DataTypes.DATEONLY, allowNull: false },
    },
    { tableName: "exchange_rates" }
  );

  return ExchangeRate;
};
