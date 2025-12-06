// client/src/pages/FinanceDashboard.jsx
import React, { useEffect, useState } from "react";
import Layout from "../components/Layout.jsx";
import api from "../services/api.js";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

const FinanceDashboard = () => {
  const [summary, setSummary] = useState(null);
  const [forecast, setForecast] = useState(null);

  useEffect(() => {
    const load = async () => {
      try {
        const [sumRes, cfRes] = await Promise.all([
          api.get("/finance/summary"),
          api.get("/insights/cashflow-forecast"),
        ]);
        setSummary(sumRes.data);
        setForecast(cfRes.data);
      } catch (err) {
        console.error("Finance dashboard error:", err);
      }
    };
    load();
  }, []);

  const chartData =
    forecast?.history?.map((m) => ({
      month: m.month,
      net: m.net,
    })) || [];

  return (
    <Layout title="Finance Dashboard">
      {!summary && !forecast && <p>Loading...</p>}

      {summary && (
        <div className="grid grid-3">
          <div className="card">
            <div className="card-title">Pending Receivables</div>
            <p>₹{summary.receivablePending}</p>
          </div>
          <div className="card">
            <div className="card-title">Pending Payables</div>
            <p>₹{summary.payablePending}</p>
          </div>
          <div className="card">
            <div className="card-title">Total Collected</div>
            <p>₹{summary.totalPaid}</p>
          </div>
        </div>
      )}

      {forecast && (
        <div className="card">
          <div className="card-title">Cash Flow (last 6 months & forecast)</div>
          {chartData.length === 0 ? (
            <p style={{ fontSize: 14, color: "#6b7280" }}>
              Not enough data to show chart yet.
            </p>
          ) : (
            <LineChart width={700} height={260} data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="net" />
            </LineChart>
          )}

          <p style={{ marginTop: 12, fontSize: 14 }}>
            Next month ({forecast.forecast.month}) projected net cash flow:{" "}
            <strong>₹{forecast.forecast.projectedNetCashFlow}</strong>
          </p>
        </div>
      )}
    </Layout>
  );
};

export default FinanceDashboard;
