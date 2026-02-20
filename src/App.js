import React, { useState } from "react";
import Login from "./components/Login";
import RoleDashboard from "./components/RoleDashboard";
import "./App.css";

function App() {
  const [user, setUser] = useState(null);

  const handleLogin = (userData) => {
    setUser(userData);
  };

  const handleLogout = () => {
    setUser(null);
  };

  return (
    <div className="container">
      <h1>Class Performance Dashboard</h1>

      {!user ? (
        <Login onLogin={handleLogin} />
      ) : (
        <RoleDashboard user={user} onLogout={handleLogout} />
      )}
    </div>
  );
}

export default App;