import React, { useState } from "react";
import "./App.css";

function App() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loggedIn, setLoggedIn] = useState(false);
  const [userId, setUserId] = useState(null);
  const [accounts, setAccounts] = useState([]);

  const login = async () => {
    try {
      const response = await fetch("http://localhost/bof-api/auth/login.php", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ email, password })
      });

      const data = await response.json();

      if (data.status === "success") {
        setLoggedIn(true);
        setUserId(data.user_id);
      } else {
        alert(data.message);
      }
    } catch (error) {
      console.error(error);
      alert("Login failed");
    }
  };

  const loadAccounts = async () => {
    try {
      const response = await fetch(
        `http://localhost/bof-api/accounts/getAccounts.php?user_id=${userId}`
      );
      const data = await response.json();

      if (Array.isArray(data)) {
        setAccounts(data);
      } else {
        alert(data.message || "Could not load accounts");
      }
    } catch (error) {
      console.error(error);
      alert("Failed to load accounts");
    }
  };

  const logout = () => {
    setLoggedIn(false);
    setUserId(null);
    setAccounts([]);
    setEmail("");
    setPassword("");
  };

  if (!loggedIn) {
    return (
      <div className="login-page">
        <div className="login-card">
          <h1 className="bank-title">Bank of Fiji</h1>
          <p className="login-subtitle">Secure Online Banking Portal</p>

          <input
            type="email"
            placeholder="Enter email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Enter password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button onClick={login}>Login</button>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard-layout">
      <aside className="sidebar">
        <div>
          <h2 className="sidebar-logo">BoF</h2>
          <p className="sidebar-user">User #{userId}</p>

          <nav className="sidebar-menu">
            <button className="menu-item active">Dashboard</button>
            <button className="menu-item" onClick={loadAccounts}>
              My Accounts
            </button>
            <button className="menu-item">Transfers</button>
            <button className="menu-item">Statements</button>
            <button className="menu-item">Settings</button>
          </nav>
        </div>

        <button className="logout-btn" onClick={logout}>
          Logout
        </button>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div>
            <h1>Dashboard</h1>
            <p>Welcome back to your banking portal</p>
          </div>

          <button className="primary-btn" onClick={loadAccounts}>
            Load Accounts
          </button>
        </header>

        <section className="summary-cards">
          <div className="summary-card">
            <h3>Total Accounts</h3>
            <p>{accounts.length}</p>
          </div>

          <div className="summary-card">
            <h3>Total Balance</h3>
            <p>
              $
              {accounts
                .reduce((sum, acc) => sum + parseFloat(acc.balance || 0), 0)
                .toFixed(2)}
            </p>
          </div>

          <div className="summary-card">
            <h3>Status</h3>
            <p>Active</p>
          </div>
        </section>

        <section className="accounts-section">
          <div className="section-header">
            <h2>My Accounts</h2>
          </div>

          {accounts.length === 0 ? (
            <div className="empty-state">
              No accounts loaded yet. Click <strong>Load Accounts</strong>.
            </div>
          ) : (
            <div className="accounts-grid">
              {accounts.map((acc) => (
                <div className="account-card" key={acc.account_id}>
                  <div className="account-card-top">
                    <span className="account-badge">Account</span>
                    <span className="account-id">#{acc.account_id}</span>
                  </div>

                  <h3>Available Balance</h3>
                  <p className="balance">${acc.balance}</p>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default App;