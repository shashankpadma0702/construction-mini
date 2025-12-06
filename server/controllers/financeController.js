// server/controllers/financeController.js
import { Op } from "sequelize";
import db from "../models/index.js";

const {
  Account,
  JournalEntry,
  Invoice,
  Payment,
  Vendor,
  Customer,
  ExchangeRate,
} = db;

/* Accounts */
export const getAccounts = async (req, res) => {
  try {
    const accounts = await Account.findAll({ order: [["code", "ASC"]] });
    res.json(accounts);
  } catch (err) {
    console.error("Get accounts error:", err);
    res.status(500).json({ message: "Failed to fetch accounts" });
  }
};

export const createAccount = async (req, res) => {
  try {
    const { code, name, type } = req.body;
    if (!code || !name || !type) {
      return res
        .status(400)
        .json({ message: "code, name, type are required" });
    }
    const acc = await Account.create({ code, name, type });
    res.status(201).json(acc);
  } catch (err) {
    console.error("Create account error:", err);
    res.status(500).json({ message: "Failed to create account" });
  }
};

/* Journal entries */
export const createJournalEntry = async (req, res) => {
  try {
    const { date, description, debitAccountId, creditAccountId, amount } =
      req.body;

    if (!date || !debitAccountId || !creditAccountId || !amount) {
      return res.status(400).json({
        message: "date, debitAccountId, creditAccountId, amount required",
      });
    }

    const entry = await JournalEntry.create({
      date,
      description,
      debitAccountId,
      creditAccountId,
      amount,
      status: "DRAFT",
    });

    res.status(201).json(entry);
  } catch (err) {
    console.error("Create journal entry error:", err);
    res.status(500).json({ message: "Failed to create journal entry" });
  }
};

export const approveJournalEntry = async (req, res) => {
  try {
    const { id } = req.params;
    const entry = await JournalEntry.findByPk(id);
    if (!entry) {
      return res.status(404).json({ message: "Journal entry not found" });
    }
    entry.status = "APPROVED";
    await entry.save();
    res.json(entry);
  } catch (err) {
    console.error("Approve journal entry error:", err);
    res.status(500).json({ message: "Failed to approve journal entry" });
  }
};

/* Vendors & Customers */
export const getVendors = async (req, res) => {
  try {
    const vendors = await Vendor.findAll();
    res.json(vendors);
  } catch (err) {
    console.error("Get vendors error:", err);
    res.status(500).json({ message: "Failed to fetch vendors" });
  }
};

export const createVendor = async (req, res) => {
  try {
    const { name, email, phone } = req.body;
    const vendor = await Vendor.create({ name, email, phone });
    res.status(201).json(vendor);
  } catch (err) {
    console.error("Create vendor error:", err);
    res.status(500).json({ message: "Failed to create vendor" });
  }
};

export const getCustomers = async (req, res) => {
  try {
    const customers = await Customer.findAll();
    res.json(customers);
  } catch (err) {
    console.error("Get customers error:", err);
    res.status(500).json({ message: "Failed to fetch customers" });
  }
};

export const createCustomer = async (req, res) => {
  try {
    const { name, email, phone } = req.body;
    const customer = await Customer.create({ name, email, phone });
    res.status(201).json(customer);
  } catch (err) {
    console.error("Create customer error:", err);
    res.status(500).json({ message: "Failed to create customer" });
  }
};

/* Invoices & Payments */
export const getInvoices = async (req, res) => {
  try {
    const invoices = await Invoice.findAll({
      include: [Customer, Vendor],
      order: [["id", "DESC"]],
    });
    res.json(invoices);
  } catch (err) {
    console.error("Get invoices error:", err);
    res.status(500).json({ message: "Failed to fetch invoices" });
  }
};

export const createInvoice = async (req, res) => {
  try {
    const {
      invoiceNumber,
      type,
      amount,
      currency = "INR",
      dueDate,
      customerId,
      vendorId,
      projectId,
    } = req.body;

    if (!invoiceNumber || !type || !amount || !dueDate) {
      return res.status(400).json({
        message: "invoiceNumber, type, amount, dueDate are required",
      });
    }

    const invoice = await Invoice.create({
      invoiceNumber,
      type,
      amount,
      currency,
      dueDate,
      customerId: customerId || null,
      vendorId: vendorId || null,
      projectId: projectId || null,
    });

    res.status(201).json(invoice);
  } catch (err) {
    console.error("Create invoice error:", err);
    res.status(500).json({ message: "Failed to create invoice" });
  }
};

export const recordPayment = async (req, res) => {
  try {
    const { invoiceId } = req.params;
    const { amount, currency = "INR", paymentDate, method } = req.body;

    const invoice = await Invoice.findByPk(invoiceId);
    if (!invoice) {
      return res.status(404).json({ message: "Invoice not found" });
    }

    const payment = await Payment.create({
      invoiceId,
      amount,
      currency,
      paymentDate,
      method,
    });

    invoice.paidAmount = Number(invoice.paidAmount) + Number(amount);

    if (invoice.paidAmount >= invoice.amount) {
      invoice.status = "PAID";
    } else if (invoice.paidAmount > 0) {
      invoice.status = "PARTIALLY_PAID";
    }

    await invoice.save();

    res.status(201).json({ invoice, payment });
  } catch (err) {
    console.error("Record payment error:", err);
    res.status(500).json({ message: "Failed to record payment" });
  }
};

/* Multi-currency & summary */
export const setExchangeRate = async (req, res) => {
  try {
    const { fromCurrency, toCurrency, rate, asOfDate } = req.body;
    if (!fromCurrency || !toCurrency || !rate || !asOfDate) {
      return res
        .status(400)
        .json({ message: "fromCurrency, toCurrency, rate, asOfDate required" });
    }

    const ex = await ExchangeRate.create({
      fromCurrency,
      toCurrency,
      rate,
      asOfDate,
    });

    res.status(201).json(ex);
  } catch (err) {
    console.error("Set exchange rate error:", err);
    res.status(500).json({ message: "Failed to set exchange rate" });
  }
};

export const getFinancialSummary = async (req, res) => {
  try {
    const receivablePending = await Invoice.sum("amount", {
      where: { type: "RECEIVABLE", status: { [Op.not]: "PAID" } },
    });
    const payablePending = await Invoice.sum("amount", {
      where: { type: "PAYABLE", status: { [Op.not]: "PAID" } },
    });

    const totalPaid = await Payment.sum("amount");

    res.json({
      receivablePending: Number(receivablePending || 0),
      payablePending: Number(payablePending || 0),
      totalPaid: Number(totalPaid || 0),
    });
  } catch (err) {
    console.error("Financial summary error:", err);
    res.status(500).json({ message: "Failed to get financial summary" });
  }
};
