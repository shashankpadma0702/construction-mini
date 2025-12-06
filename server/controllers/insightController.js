// server/controllers/insightController.js
import { Op } from "sequelize";
import db from "../models/index.js";

const { Project, ProjectProgress, Invoice, Payment } = db;

/* 1. Project risk */
export const getProjectRisk = async (req, res) => {
  try {
    const { projectId } = req.params;

    const project = await Project.findByPk(projectId);
    if (!project) {
      return res.status(404).json({ message: "Project not found" });
    }

    const progress = await ProjectProgress.findOne({
      where: { projectId },
      order: [["date", "DESC"]],
    });

    const latestProgress = progress ? progress.actualPercent : 0;

    const today = new Date().toISOString().slice(0, 10);
    const delayedInvoicesCount = await Invoice.count({
      where: {
        projectId,
        type: "RECEIVABLE",
        dueDate: { [Op.lt]: today },
        status: { [Op.not]: "PAID" },
      },
    });

    let riskScore = 0;

    const budgetUsedPercent =
      (Number(project.spent || 0) / Number(project.budget || 1)) * 100;
    if (budgetUsedPercent > latestProgress + 20) {
      riskScore += 40;
    }

    if (delayedInvoicesCount >= 3) riskScore += 30;
    else if (delayedInvoicesCount > 0) riskScore += 15;

    if (latestProgress < 30) riskScore += 20;

    if (riskScore > 100) riskScore = 100;

    let riskLevel = "Low";
    if (riskScore >= 70) riskLevel = "High";
    else if (riskScore >= 40) riskLevel = "Medium";

    res.json({
      project_id: Number(projectId),
      risk_score: Math.round(riskScore),
      risk_level: riskLevel,
      metrics: {
        budgetUsedPercent: Math.round(budgetUsedPercent),
        latestProgress,
        delayedInvoicesCount,
      },
    });
  } catch (err) {
    console.error("Project risk error:", err);
    res.status(500).json({ message: "Failed to calculate project risk" });
  }
};

/* 2. Cash flow forecast (next month) */
export const getCashFlowForecast = async (req, res) => {
  try {
    const today = new Date();
    const pastMonths = [];

    for (let i = 5; i >= 0; i--) {
      const d = new Date(today.getFullYear(), today.getMonth() - i, 1);
      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(
        2,
        "0"
      )}`;
      pastMonths.push(key);
    }

    const monthlyNet = [];

    for (const ym of pastMonths) {
      const [year, month] = ym.split("-");
      const start = new Date(Number(year), Number(month) - 1, 1);
      const end = new Date(Number(year), Number(month), 0);

      const incoming = await Payment.sum("amount", {
        where: { paymentDate: { [Op.between]: [start, end] } },
      });

      const payable = await Invoice.sum("amount", {
        where: {
          type: "PAYABLE",
          status: "PAID",
          dueDate: { [Op.between]: [start, end] },
        },
      });

      const net = Number(incoming || 0) - Number(payable || 0);
      monthlyNet.push({ month: ym, net });
    }

    const avgNet =
      monthlyNet.reduce((sum, m) => sum + m.net, 0) / (monthlyNet.length || 1);

    const nextMonthDate = new Date(
      today.getFullYear(),
      today.getMonth() + 1,
      1
    );
    const nextMonthKey = `${nextMonthDate.getFullYear()}-${String(
      nextMonthDate.getMonth() + 1
    ).padStart(2, "0")}`;

    res.json({
      history: monthlyNet,
      forecast: {
        month: nextMonthKey,
        projectedNetCashFlow: Math.round(avgNet),
      },
    });
  } catch (err) {
    console.error("Cash flow forecast error:", err);
    res.status(500).json({ message: "Failed to forecast cash flow" });
  }
};

/* 3. Project progress insight */
export const getProjectProgressInsight = async (req, res) => {
  try {
    const { projectId } = req.params;
    const project = await Project.findByPk(projectId);
    if (!project) {
      return res.status(404).json({ message: "Project not found" });
    }

    const progress = await ProjectProgress.findOne({
      where: { projectId },
      order: [["date", "DESC"]],
    });

    if (!progress) {
      return res.json({
        project_id: Number(projectId),
        status: "No data",
        message: "No progress data recorded yet",
      });
    }

    const dev = progress.actualPercent - progress.plannedPercent;

    let health = "On Track";
    let message = "Project is on track";

    if (dev <= -20) {
      health = "Critical";
      message = "Actual progress is much lower than planned";
    } else if (dev <= -10) {
      health = "At Risk";
      message = "Actual progress is behind planned milestones";
    }

    res.json({
      project_id: Number(projectId),
      plannedPercent: progress.plannedPercent,
      actualPercent: progress.actualPercent,
      deviation: dev,
      health_status: health,
      message,
    });
  } catch (err) {
    console.error("Project progress insight error:", err);
    res.status(500).json({ message: "Failed to compute project progress" });
  }
};
