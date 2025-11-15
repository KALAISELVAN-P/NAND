import React, { useState } from 'react';
import { useSystem } from '../context/SystemContext';

const Control = () => {
  const { systemData, sendCommand } = useSystem();
  const [thresholds, setThresholds] = useState({
    solarHigh: 13.5,
    solarLow: 11.0
  });

  const handleModeSwitch = (newMode) => {
    sendCommand({
      action: 'setMode',
      value: newMode
    });
  };

  const sendPumpCommand = (action) => {
    sendCommand({
      action: 'pumpControl',
      value: action
    });
  };

  const switchPowerSource = (source) => {
    sendCommand({
      action: 'switchPower',
      value: source
    });
  };

  const saveSettings = () => {
    sendCommand({
      action: 'saveThresholds',
      solarHigh: thresholds.solarHigh,
      solarLow: thresholds.solarLow
    });
    alert('Settings sent to ESP8266!');
  };

  return (
    <div className="page">
      <h1>⚙️ System Control</h1>
      
      <div className="grid">
        <div className="status-card">
          <h3>Operation Mode</h3>
          <p>Current Mode: <strong>{systemData.mode}</strong></p>
          <button 
            className={`btn ${systemData.mode === 'Auto' ? 'btn-primary' : 'btn-warning'}`}
            onClick={() => handleModeSwitch(systemData.mode === 'Auto' ? 'Manual' : 'Auto')}
          >
            Switch to {systemData.mode === 'Auto' ? 'Manual' : 'Automatic'} Mode
          </button>
        </div>

        <div className="status-card">
          <h3>Manual Controls</h3>
          <div style={{opacity: systemData.mode === 'Manual' ? 1 : 0.5}}>
            <button className="btn btn-success" disabled={systemData.mode === 'Auto'} onClick={() => sendPumpCommand('ON')}>✅ Turn ON Pump</button>
            <button className="btn btn-danger" disabled={systemData.mode === 'Auto'} onClick={() => sendPumpCommand('OFF')}>❌ Turn OFF Pump</button>
            <button className="btn btn-warning" disabled={systemData.mode === 'Auto'} onClick={() => switchPowerSource('Backup')}>🔄 Switch to Backup</button>
            <button className="btn btn-primary" disabled={systemData.mode === 'Auto'} onClick={() => switchPowerSource('Solar')}>☀️ Switch to Solar</button>
          </div>
        </div>
      </div>

      <div className="status-card">
        <h3>Threshold Configuration</h3>
        <div className="form-group">
          <label>Solar High Threshold (V):</label>
          <input 
            type="number" 
            step="0.1"
            value={thresholds.solarHigh}
            onChange={(e) => setThresholds(prev => ({...prev, solarHigh: parseFloat(e.target.value)}))}
          />
        </div>
        <div className="form-group">
          <label>Solar Low Threshold (V):</label>
          <input 
            type="number" 
            step="0.1"
            value={thresholds.solarLow}
            onChange={(e) => setThresholds(prev => ({...prev, solarLow: parseFloat(e.target.value)}))}
          />
        </div>
        <button className="btn btn-primary" onClick={saveSettings}>💾 Save Settings</button>
      </div>
    </div>
  );
};

export default Control;