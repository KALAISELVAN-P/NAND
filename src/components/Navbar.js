import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
  const location = useLocation();

  const navItems = [
    { path: '/', label: '🏠 Dashboard', name: 'dashboard' },
    { path: '/control', label: '⚙️ Control', name: 'control' },
    { path: '/data', label: '📊 Data', name: 'data' },
    { path: '/power', label: '🔋 Power', name: 'power' },
    { path: '/alerts', label: '🔔 Alerts', name: 'alerts' },
    { path: '/settings', label: '⚙️ Settings', name: 'settings' },
    { path: '/about', label: 'ℹ️ About', name: 'about' }
  ];

  return (
    <nav className="navbar">
      <div className="nav-brand">
        <h2>🌞 Solar Dewatering System</h2>
      </div>
      <div className="nav-links">
        {navItems.map(item => (
          <Link
            key={item.name}
            to={item.path}
            className={`nav-link ${location.pathname === item.path ? 'active' : ''}`}
          >
            {item.label}
          </Link>
        ))}
      </div>
    </nav>
  );
};

export default Navbar;