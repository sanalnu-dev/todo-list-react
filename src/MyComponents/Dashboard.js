import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import '../Dashboard.css';

export const Dashboard = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const name = location.state?.name || 'Friend';

  const handleLogout = () => {
    localStorage.removeItem('user');
    navigate('/');
  };

  return (
    <div className="dashboard-page">
      <div className="dashboard-card">
        <h1 className="dashboard-greeting">Hey, {name}! 🌸</h1>
        <p className="dashboard-sub">What would you like to do today?</p>

        <div className="dashboard-buttons">
          <button className="dash-btn primary" onClick={() => navigate('/home')}>
            📝 Go to My ToDos
          </button>
          <button className="dash-btn secondary" onClick={handleLogout}>
            🚪 Logout
          </button>
        </div>
      </div>
    </div>
  );
};