// client/src/components/Layout.jsx
import React from "react";
import { NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

const Layout = ({ children, title }) => {
  const { user, logout } = useAuth();

  return (
    <div className="app-shell">
      <aside className="app-sidebar">
        <h2>Construction ERP</h2>
        <nav>
          <NavLink
            to="/dashboard"
            className={({ isActive }) => (isActive ? "active-link" : undefined)}
          >
            Dashboard
          </NavLink>
          <NavLink
            to="/finance"
            className={({ isActive }) => (isActive ? "active-link" : undefined)}
          >
            Finance Dashboard
          </NavLink>
          <NavLink
            to="/general-ledger"
            className={({ isActive }) => (isActive ? "active-link" : undefined)}
          >
            General Ledger
          </NavLink>
          <NavLink
            to="/invoices"
            className={({ isActive }) => (isActive ? "active-link" : undefined)}
          >
            Invoices & Payments
          </NavLink>
          <NavLink
            to="/admin/users"
            className={({ isActive }) => (isActive ? "active-link" : undefined)}
          >
            User Management
          </NavLink>
        </nav>
      </aside>

      <main className="app-main">
        <div className="app-topbar">
          <h1>{title}</h1>
          <div className="app-topbar-right">
            {user && (
              <>
                <span style={{ marginRight: 12 }}>
                  {user.name} ({user.role})
                </span>
                <button className="button secondary" onClick={logout}>
                  Logout
                </button>
              </>
            )}
          </div>
        </div>
        {children}
      </main>
    </div>
  );
};

export default Layout;
