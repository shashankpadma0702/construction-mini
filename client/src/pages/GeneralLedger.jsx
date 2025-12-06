// client/src/pages/GeneralLedger.jsx
import React, { useEffect, useState } from "react";
import Layout from "../components/Layout.jsx";
import api from "../services/api.js";

const GeneralLedger = () => {
  const [accounts, setAccounts] = useState([]);
  const [form, setForm] = useState({
    code: "",
    name: "",
    type: "ASSET",
  });

  const loadAccounts = async () => {
    try {
      const res = await api.get("/finance/accounts");
      setAccounts(res.data);
    } catch (err) {
      console.error("Accounts error:", err);
    }
  };

  useEffect(() => {
    loadAccounts();
  }, []);

  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post("/finance/accounts", form);
      setForm({ code: "", name: "", type: "ASSET" });
      await loadAccounts();
    } catch (err) {
      console.error("Create account error:", err);
      alert("Failed to create account");
    }
  };

  return (
    <Layout title="General Ledger">
      <div className="grid">
        <div className="card">
          <div className="card-title">Create Account</div>
          <form onSubmit={handleSubmit}>
            <div className="form-row">
              <label className="label">Code</label>
              <input
                className="input"
                name="code"
                value={form.code}
                onChange={handleChange}
              />
            </div>
            <div className="form-row">
              <label className="label">Name</label>
              <input
                className="input"
                name="name"
                value={form.name}
                onChange={handleChange}
              />
            </div>
            <div className="form-row">
              <label className="label">Type</label>
              <select
                className="select"
                name="type"
                value={form.type}
                onChange={handleChange}
              >
                <option value="ASSET">ASSET</option>
                <option value="LIABILITY">LIABILITY</option>
                <option value="EQUITY">EQUITY</option>
                <option value="REVENUE">REVENUE</option>
                <option value="EXPENSE">EXPENSE</option>
              </select>
            </div>
            <button className="button" type="submit">
              Save Account
            </button>
          </form>
        </div>

        <div className="card">
          <div className="card-title">Chart of Accounts</div>
          <table className="table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Code</th>
                <th>Name</th>
                <th>Type</th>
              </tr>
            </thead>
            <tbody>
              {accounts.map((acc) => (
                <tr key={acc.id}>
                  <td>{acc.id}</td>
                  <td>{acc.code}</td>
                  <td>{acc.name}</td>
                  <td>{acc.type}</td>
                </tr>
              ))}
              {accounts.length === 0 && (
                <tr>
                  <td colSpan={4} style={{ fontSize: 14, color: "#6b7280" }}>
                    No accounts yet. Create one using the form.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </Layout>
  );
};

export default GeneralLedger;
