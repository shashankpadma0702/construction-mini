// client/src/pages/AdminUsers.jsx
import React from "react";
import Layout from "../components/Layout.jsx";

const AdminUsers = () => {
  return (
    <Layout title="User Management">
      <div className="card">
        <div className="card-title">User Management</div>
        <p style={{ fontSize: 14, color: "#6b7280" }}>
          In a full version, this screen would list all users, allow role
          changes and show audit logs. For this prototype, focus on Finance,
          Dashboard and AI insights.
        </p>
      </div>
    </Layout>
  );
};

export default AdminUsers;
