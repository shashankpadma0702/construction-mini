// client/src/pages/Invoices.jsx
import React, { useEffect, useState } from "react";
import Layout from "../components/Layout.jsx";
import api from "../services/api.js";

const Invoices = () => {
  const [invoices, setInvoices] = useState([]);
  const [form, setForm] = useState({
    invoiceNumber: "",
    type: "RECEIVABLE",
    amount: "",
    currency: "INR",
    dueDate: "",
  });

  const loadInvoices = async () => {
    try {
      const res = await api.get("/finance/invoices");
      setInvoices(res.data);
    } catch (err) {
      console.error("Invoices error:", err);
    }
  };

  useEffect(() => {
    loadInvoices();
  }, []);

  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      await api.post("/finance/invoices", {
        ...form,
        amount: Number(form.amount),
      });
      setForm({
        invoiceNumber: "",
        type: "RECEIVABLE",
        amount: "",
        currency: "INR",
        dueDate: "",
      });
      await loadInvoices();
    } catch (err) {
      console.error("Create invoice error:", err);
      alert("Failed to create invoice");
    }
  };

  const handlePay = async (id) => {
    const amount = prompt("Enter payment amount:");
    if (!amount) return;

    const paymentDate = new Date().toISOString().slice(0, 10);
    try {
      await api.post(`/finance/invoices/${id}/payments`, {
        amount: Number(amount),
        paymentDate,
        currency: "INR",
        method: "BANK_TRANSFER",
      });
      await loadInvoices();
    } catch (err) {
      console.error("Payment error:", err);
      alert("Failed to record payment");
    }
  };

  return (
    <Layout title="Invoices & Payments">
      <div className="grid">
        <div className="card">
          <div className="card-title">Create Invoice</div>
          <form onSubmit={handleCreate}>
            <div className="form-row">
              <label className="label">Invoice Number</label>
              <input
                className="input"
                name="invoiceNumber"
                value={form.invoiceNumber}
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
                <option value="RECEIVABLE">RECEIVABLE</option>
                <option value="PAYABLE">PAYABLE</option>
              </select>
            </div>
            <div className="form-row">
              <label className="label">Amount</label>
              <input
                className="input"
                name="amount"
                type="number"
                value={form.amount}
                onChange={handleChange}
              />
            </div>
            <div className="form-row">
              <label className="label">Currency</label>
              <input
                className="input"
                name="currency"
                value={form.currency}
                onChange={handleChange}
              />
            </div>
            <div className="form-row">
              <label className="label">Due Date</label>
              <input
                className="input"
                type="date"
                name="dueDate"
                value={form.dueDate}
                onChange={handleChange}
              />
            </div>
            <button className="button" type="submit">
              Save Invoice
            </button>
          </form>
        </div>

        <div className="card">
          <div className="card-title">Invoices</div>
          <table className="table">
            <thead>
              <tr>
                <th>#</th>
                <th>Number</th>
                <th>Type</th>
                <th>Amount</th>
                <th>Paid</th>
                <th>Status</th>
                <th>Due</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {invoices.map((inv) => (
                <tr key={inv.id}>
                  <td>{inv.id}</td>
                  <td>{inv.invoiceNumber}</td>
                  <td>{inv.type}</td>
                  <td>
                    {inv.currency} {inv.amount}
                  </td>
                  <td>{inv.paidAmount}</td>
                  <td>{inv.status}</td>
                  <td>{inv.dueDate}</td>
                  <td>
                    {inv.status !== "PAID" && (
                      <button
                        className="button"
                        style={{ padding: "4px 8px", fontSize: 12 }}
                        onClick={() => handlePay(inv.id)}
                      >
                        Add Payment
                      </button>
                    )}
                  </td>
                </tr>
              ))}
              {invoices.length === 0 && (
                <tr>
                  <td colSpan={8} style={{ fontSize: 14, color: "#6b7280" }}>
                    No invoices yet. Create one using the form.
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

export default Invoices;
