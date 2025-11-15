import React from 'react';
import { useSystem } from '../context/SystemContext';

const Power = () => {
  const { systemData } = useSystem();
  
  const batteryPercentage = Math.min(100, Math.max(0, ((systemData.batteryVoltage - 10.5) / (12.6 - 10.5)) * 100));
  const solarGeneration = (systemData.solarVoltage * 2).toFixed(1);
  const efficiency = systemData.powerSource === 'Solar' ? 92 : 78;

  const alerts = [
    { type: 'info', message: 'Solar charging active', time: '10:30 AM' },
    { type: 'warning', message: 'Battery at 85%', time: '09:15 AM' },
    { type: 'success', message: 'System switched to solar', time: '08:45 AM' }
  ];

  return (
    <div className="page">
      <h1>🔋 Power Management</h1>
      
      <div className="grid">
        <div className="status-card">
          <h3>Energy Overview</h3>
          <p><strong>Solar Generation:</strong> {solarGeneration} Wh</p>
          <p><strong>Battery Capacity:</strong> {batteryPercentage.toFixed(1)}%</p>
          <p><strong>Current Source:</strong> {systemData.powerSource}</p>
          <p><strong>System Efficiency:</strong> {efficiency}%</p>
        </div>

        <div className="status-card">
          <h3>Battery Status</h3>
          <div style={{
            width: '100%',
            height: '20px',
            backgroundColor: '#ddd',
            borderRadius: '10px',
            overflow: 'hidden',
            marginBottom: '10px'
          }}>
            <div style={{
              width: `${batteryPercentage}%`,
              height: '100%',
              backgroundColor: batteryPercentage > 50 ? '#28a745' : batteryPercentage > 20 ? '#ffc107' : '#dc3545',
              transition: 'width 0.3s ease'
            }}></div>
          </div>
          <p>Battery Level: {batteryPercentage.toFixed(1)}%</p>
          <p>Voltage: {systemData.batteryVoltage.toFixed(2)}V</p>
        </div>
      </div>

      <div className="status-card">
        <h3>Power Alerts</h3>
        {alerts.map((alert, index) => (
          <div key={index} style={{
            padding: '10px',
            margin: '5px 0',
            borderRadius: '5px',
            backgroundColor: alert.type === 'warning' ? '#fff3cd' : alert.type === 'success' ? '#d4edda' : '#d1ecf1',
            borderLeft: `4px solid ${alert.type === 'warning' ? '#ffc107' : alert.type === 'success' ? '#28a745' : '#17a2b8'}`
          }}>
            <strong>{alert.time}:</strong> {alert.message}
          </div>
        ))}
      </div>

      <div className="status-card">
        <h3>Estimated Performance</h3>
        <div className="grid">
          <div>
            <p><strong>Daily Solar Potential:</strong> 65 Wh</p>
            <p><strong>Current Weather:</strong> Sunny ☀️</p>
          </div>
          <div>
            <p><strong>Backup Duration:</strong> 4-6 hours</p>
            <p><strong>Next Maintenance:</strong> 15 days</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Power;