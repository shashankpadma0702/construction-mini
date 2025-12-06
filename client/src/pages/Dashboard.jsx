// client/src/pages/Dashboard.jsx
import React, { useEffect, useState } from "react";
import Layout from "../components/Layout.jsx";
import api from "../services/api.js";

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await api.get("/dashboard");
        setStats(res.data);
      } catch (err) {
        console.error("Dashboard error:", err);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  return (
    <Layout title="Dashboard">
      {loading && <p>Loading...</p>}
      {!loading && stats && (
        <>
          <div className="grid grid-3">
            <div className="card">
              <div className="card-title">Projects</div>
              <p>Total: {stats.projects.total}</p>
              <p>Active: {stats.projects.active}</p>
            </div>
            <div className="card">
              <div className="card-title">Receivables</div>
              <p>Invoices: {stats.invoices.total}</p>
              <p>Receivables: ₹{stats.invoices.receivables}</p>
              <p>Payables: ₹{stats.invoices.payables}</p>
            </div>
            <div className="card">
              <div className="card-title">Cash Collected</div>
              <p>₹{stats.cashFlow.totalPaid}</p>
            </div>
          </div>

          <div className="card">
            <div className="card-title">Alerts</div>
            {stats.alerts.length === 0 && (
              <p style={{ fontSize: 14, color: "#6b7280" }}>
                No alerts right now.
              </p>
            )}
            {stats.alerts.map((a) => (
              <div
                key={a.id}
                style={{
                  fontSize: 14,
                  padding: "6px 0",
                  borderBottom: "1px solid #e5e7eb",
                }}
              >
                <strong>{a.type}</strong> – {a.message}
              </div>
            ))}
          </div>
        </>
      )}
    </Layout>
  );
};

export default Dashboard;
