import React from "react";
import { Link, Outlet } from "react-router-dom";

export default function App() {
  return (
    <div style={{ fontFamily: "Arial, sans-serif", padding: 20 }}>
      <header style={{ marginBottom: 20 }}>
        <h1>Bug Tracker</h1>
        <nav>
          <Link to="/">Login</Link> | <Link to="/register">Register</Link> | <Link to="/dashboard">Dashboard</Link>
        </nav>
      </header>
      <main>
        <Outlet />
      </main>
    </div>
  );
}

