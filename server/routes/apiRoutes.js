// server/routes/apiRoutes.js
import { Router } from "express";
import { authMiddleware } from "../middleware/authMiddleware.js";
import { requireRole } from "../middleware/roleMiddleware.js";
import {
  getAccounts,
  createAccount,
  createJournalEntry,
  approveJournalEntry,
  getVendors,
  createVendor,
  getCustomers,
  createCustomer,
  getInvoices,
  createInvoice,
  recordPayment,
  setExchangeRate,
  getFinancialSummary,
} from "../controllers/financeController.js";
import {
  getProjectRisk,
  getCashFlowForecast,
  getProjectProgressInsight,
} from "../controllers/insightController.js";
import db from "../models/index.js";
import { Op } from "sequelize";

const router = Router();

/* ----- Dashboard KPI API ----- */
router.get("/dashboard", authMiddleware, async (req, res) => {
  try {
    const { Project, Invoice, Payment } = db;
    const totalProjects = await Project.count();
    const activeProjects = await Project.count({
      where: { status: "ACTIVE" },
    });

    const totalInvoices = await Invoice.count();
    const totalReceivables = await Invoice.sum("amount", {
      where: { type: "RECEIVABLE" },
    });
    const totalPayables = await Invoice.sum("amount", {
      where: { type: "PAYABLE" },
    });

    const totalPaid = await Payment.sum("amount");

    const today = new Date().toISOString().slice(0, 10);
    const overdueInvoices = await Invoice.findAll({
      where: {
        dueDate: { [Op.lt]: today },
        status: { [Op.not]: "PAID" },
      },
    });

    const alerts = overdueInvoices.map((inv) => ({
      id: inv.id,
      invoiceNumber: inv.invoiceNumber,
      type: "OVERDUE_INVOICE",
      message: `Invoice ${inv.invoiceNumber} is overdue`,
    }));

    res.json({
      projects: {
        total: totalProjects,
        active: activeProjects,
      },
      invoices: {
        total: totalInvoices,
        receivables: Number(totalReceivables || 0),
        payables: Number(totalPayables || 0),
      },
      cashFlow: {
        totalPaid: Number(totalPaid || 0),
      },
      alerts,
    });
  } catch (err) {
    console.error("Dashboard error:", err);
    res.status(500).json({ message: "Failed to fetch dashboard data" });
  }
});

/* ----- Finance routes ----- */

// Accounts
router.get(
  "/finance/accounts",
  authMiddleware,
  requireRole("ADMIN", "FINANCE_MANAGER"),
  getAccounts
);
router.post(
  "/finance/accounts",
  authMiddleware,
  requireRole("ADMIN", "FINANCE_MANAGER"),
  createAccount
);

// Journal entries
router.post(
  "/finance/journal-entries",
  authMiddleware,
  requireRole("ADMIN", "FINANCE_MANAGER"),
  createJournalEntry
);
router.post(
  "/finance/journal-entries/:id/approve",
  authMiddleware,
  requireRole("ADMIN", "FINANCE_MANAGER"),
  approveJournalEntry
);

// Vendors / Customers
router.get(
  "/finance/vendors",
  authMiddleware,
  requireRole("ADMIN", "FINANCE_MANAGER"),
  getVendors
);
router.post(
  "/finance/vendors",
  authMiddleware,
  requireRole("ADMIN", "FINANCE_MANAGER"),
  createVendor
);

router.get(
  "/finance/customers",
  authMiddleware,
  requireRole("ADMIN", "FINANCE_MANAGER"),
  getCustomers
);
router.post(
  "/finance/customers",
  authMiddleware,
  requireRole("ADMIN", "FINANCE_MANAGER"),
  createCustomer
);

// Invoices / Payments
router.get(
  "/finance/invoices",
  authMiddleware,
  requireRole("ADMIN", "FINANCE_MANAGER", "PROJECT_MANAGER"),
  getInvoices
);
router.post(
  "/finance/invoices",
  authMiddleware,
  requireRole("ADMIN", "FINANCE_MANAGER"),
  createInvoice
);
router.post(
  "/finance/invoices/:invoiceId/payments",
  authMiddleware,
  requireRole("ADMIN", "FINANCE_MANAGER"),
  recordPayment
);

// Exchange rates & summary
router.post(
  "/finance/exchange-rates",
  authMiddleware,
  requireRole("ADMIN", "FINANCE_MANAGER"),
  setExchangeRate
);
router.get(
  "/finance/summary",
  authMiddleware,
  requireRole("ADMIN", "FINANCE_MANAGER"),
  getFinancialSummary
);

/* ----- AI Insight routes ----- */

router.get("/insights/project/:projectId/risk", authMiddleware, getProjectRisk);
router.get("/insights/cashflow-forecast", authMiddleware, getCashFlowForecast);
router.get(
  "/insights/project/:projectId/progress",
  authMiddleware,
  getProjectProgressInsight
);

export default router;
