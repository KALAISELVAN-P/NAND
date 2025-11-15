import React, { useState } from 'react';

const Alerts = () => {
  const [alertSettings, setAlertSettings] = useState({
    lowSolar: true,
    powerSwitch: true,
    pumpFailure: true,
    batteryLow: true
  });

  const alertHistory = [
    { id: 1, type: 'warning', message: 'Low solar voltage detected', time: '2024-01-15 14:30', status: 'resolved' },
    { id: 2, type: 'info', message: 'Switched to backup power', time: '2024-01-15 14:25', status: 'active' },
    { id: 3, type: 'success', message: 'System back to solar power', time: '2024-01-15 15:45', status: 'resolved' },
    { id: 4, type: 'error', message: 'Pump overload detected', time: '2024-01-14 09:15', status: 'resolved' }
  ];

  const handleSettingChange = (setting) => {
    setAlertSettings(prev => ({
      ...prev,
      [setting]: !prev[setting]
    }));
  };

  const getAlertIcon = (type) => {
    switch(type) {
      case 'error': return '🚨';
      case 'warning': return '⚠️';
      case 'info': return 'ℹ️';
      case 'success': return '✅';
      default: return '📢';
    }
  };

  return (
    <div className="page">
      <h1>🔔 Alerts & Notifications</h1>
      
      <div className="grid">
        <div className="status-card">
          <h3>Alert Configuration</h3>
          {Object.entries(alertSettings).map(([key, value]) => (
            <div key={key} style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', margin: '10px 0'}}>
              <span>{key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}</span>
              <label style={{display: 'flex', alignItems: 'center'}}>
                <input 
                  type="checkbox" 
                  checked={value}
                  onChange={() => handleSettingChange(key)}
                  style={{marginRight: '5px'}}
                />
                {value ? 'Enabled' : 'Disabled'}
              </label>
            </div>
          ))}
          <button className="btn btn-primary">💾 Save Alert Settings</button>
        </div>

        <div className="status-card">
          <h3>Current Status</h3>
          <p>🟢 All systems operational</p>
          <p>📱 SMS alerts: Enabled</p>
          <p>📧 Email alerts: Enabled</p>
          <p>🔔 Push notifications: Enabled</p>
        </div>
      </div>

      <div className="status-card">
        <h3>Alert History</h3>
        {alertHistory.map(alert => (
          <div key={alert.id} style={{
            padding: '15px',
            margin: '10px 0',
            borderRadius: '8px',
            backgroundColor: '#f8f9fa',
            border: `1px solid ${alert.type === 'error' ? '#dc3545' : alert.type === 'warning' ? '#ffc107' : alert.type === 'info' ? '#17a2b8' : '#28a745'}`,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}>
            <div>
              <span style={{fontSize: '1.2em', marginRight: '10px'}}>{getAlertIcon(alert.type)}</span>
              <strong>{alert.message}</strong>
              <br />
              <small style={{color: '#666'}}>{alert.time}</small>
            </div>
            <span style={{
              padding: '4px 8px',
              borderRadius: '4px',
              fontSize: '0.8em',
              backgroundColor: alert.status === 'resolved' ? '#d4edda' : '#fff3cd',
              color: alert.status === 'resolved' ? '#155724' : '#856404'
            }}>
              {alert.status.toUpperCase()}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Alerts;