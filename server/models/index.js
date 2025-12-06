// server/models/index.js
import sequelize from "../config/db.js";

import UserModel from "./User.js";
import RoleModel from "./Role.js";
import AccountModel from "./Account.js";
import JournalEntryModel from "./JournalEntry.js";
import VendorModel from "./Vendor.js";
import CustomerModel from "./Customer.js";
import InvoiceModel from "./Invoice.js";
import PaymentModel from "./Payment.js";
import ProjectModel from "./Project.js";
import ProjectProgressModel from "./ProjectProgress.js";
import ExchangeRateModel from "./ExchangeRate.js";
import RiskLogModel from "./RiskLog.js";

const User = UserModel(sequelize);
const Role = RoleModel(sequelize);
const Account = AccountModel(sequelize);
const JournalEntry = JournalEntryModel(sequelize);
const Vendor = VendorModel(sequelize);
const Customer = CustomerModel(sequelize);
const Invoice = InvoiceModel(sequelize);
const Payment = PaymentModel(sequelize);
const Project = ProjectModel(sequelize);
const ProjectProgress = ProjectProgressModel(sequelize);
const ExchangeRate = ExchangeRateModel(sequelize);
const RiskLog = RiskLogModel(sequelize);

// relations
Role.hasMany(User, { foreignKey: "roleId" });
User.belongsTo(Role, { foreignKey: "roleId", allowNull: true });

Customer.hasMany(Invoice, { foreignKey: "customerId" });
Invoice.belongsTo(Customer, { foreignKey: "customerId" });

Vendor.hasMany(Invoice, { foreignKey: "vendorId" });
Invoice.belongsTo(Vendor, { foreignKey: "vendorId" });

Project.hasMany(Invoice, { foreignKey: "projectId" });
Invoice.belongsTo(Project, { foreignKey: "projectId" });

Invoice.hasMany(Payment, { foreignKey: "invoiceId" });
Payment.belongsTo(Invoice, { foreignKey: "invoiceId" });

Project.hasMany(ProjectProgress, { foreignKey: "projectId" });
ProjectProgress.belongsTo(Project, { foreignKey: "projectId" });

const db = {
  sequelize,
  User,
  Role,
  Account,
  JournalEntry,
  Vendor,
  Customer,
  Invoice,
  Payment,
  Project,
  ProjectProgress,
  ExchangeRate,
  RiskLog,
};

export default db;
