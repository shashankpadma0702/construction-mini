// server/models/JournalEntry.js
import { DataTypes } from "sequelize";

export default (sequelize) => {
  const JournalEntry = sequelize.define(
    "JournalEntry",
    {
      id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
      date: { type: DataTypes.DATEONLY, allowNull: false },
      description: { type: DataTypes.STRING },
      debitAccountId: { type: DataTypes.INTEGER, allowNull: false },
      creditAccountId: { type: DataTypes.INTEGER, allowNull: false },
      amount: { type: DataTypes.DECIMAL(15, 2), allowNull: false },
      status: {
        type: DataTypes.ENUM("DRAFT", "APPROVED"),
        defaultValue: "DRAFT",
      },
    },
    { tableName: "journal_entries" }
  );

  return JournalEntry;
};
