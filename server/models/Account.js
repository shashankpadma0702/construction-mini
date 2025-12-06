// server/models/Account.js
import { DataTypes } from "sequelize";

export default (sequelize) => {
  const Account = sequelize.define(
    "Account",
    {
      id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
      code: { type: DataTypes.STRING, allowNull: false, unique: true },
      name: { type: DataTypes.STRING, allowNull: false },
      type: {
        type: DataTypes.ENUM(
          "ASSET",
          "LIABILITY",
          "EQUITY",
          "REVENUE",
          "EXPENSE"
        ),
        allowNull: false,
      },
      isActive: { type: DataTypes.BOOLEAN, defaultValue: true },
    },
    { tableName: "accounts" }
  );

  return Account;
};
