import React, { useState } from 'react';

const Settings = () => {
  const [settings, setSettings] = useState({
    wifiSSID: 'SolarSystem_WiFi',
    deviceName: 'Solar Dewatering Unit 01',
    location: 'Field Station A',
    timezone: 'UTC+05:30',
    firmwareVersion: 'v2.1.3'
  });

  const handleInputChange = (field, value) => {
    setSettings(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const saveSettings = () => {
    alert('Settings saved successfully!');
  };

  const updateFirmware = () => {
    alert('Firmware update initiated. Please wait...');
  };

  return (
    <div className="page">
      <h1>⚙️ System Settings</h1>
      
      <div className="grid">
        <div className="status-card">
          <h3>Device Configuration</h3>
          <div className="form-group">
            <label>Device Name:</label>
            <input 
              type="text" 
              value={settings.deviceName}
              onChange={(e) => handleInputChange('deviceName', e.target.value)}
            />
          </div>
          <div className="form-group">
            <label>Location:</label>
            <input 
              type="text" 
              value={settings.location}
              onChange={(e) => handleInputChange('location', e.target.value)}
            />
          </div>
          <div className="form-group">
            <label>Timezone:</label>
            <select 
              value={settings.timezone}
              onChange={(e) => handleInputChange('timezone', e.target.value)}
            >
              <option value="UTC+05:30">UTC+05:30 (IST)</option>
              <option value="UTC+00:00">UTC+00:00 (GMT)</option>
              <option value="UTC-05:00">UTC-05:00 (EST)</option>
            </select>
          </div>
        </div>

        <div className="status-card">
          <h3>Connectivity</h3>
          <div className="form-group">
            <label>WiFi SSID:</label>
            <input 
              type="text" 
              value={settings.wifiSSID}
              onChange={(e) => handleInputChange('wifiSSID', e.target.value)}
            />
          </div>
          <div className="form-group">
            <label>WiFi Password:</label>
            <input type="password" placeholder="Enter new password" />
          </div>
          <p>📶 Connection Status: <span style={{color: 'green'}}>Connected</span></p>
          <p>📡 Signal Strength: -45 dBm (Excellent)</p>
        </div>
      </div>

      <div className="status-card">
        <h3>System Information</h3>
        <div className="grid">
          <div>
            <p><strong>Firmware Version:</strong> {settings.firmwareVersion}</p>
            <p><strong>Hardware Version:</strong> v1.2</p>
            <p><strong>Uptime:</strong> 15 days, 4 hours</p>
          </div>
          <div>
            <p><strong>Memory Usage:</strong> 65%</p>
            <p><strong>Storage Used:</strong> 2.1 MB / 4 MB</p>
            <p><strong>Last Backup:</strong> 2024-01-14</p>
          </div>
        </div>
        <button className="btn btn-warning" onClick={updateFirmware}>🔄 Update Firmware</button>
      </div>

      <div className="status-card">
        <h3>Cloud Integration</h3>
        <div className="form-group">
          <label>Firebase Project ID:</label>
          <input type="text" placeholder="your-project-id" />
        </div>
        <div className="form-group">
          <label>MQTT Broker:</label>
          <input type="text" placeholder="mqtt.broker.com" />
        </div>
        <p>☁️ Cloud Status: <span style={{color: 'orange'}}>Disconnected</span></p>
      </div>

      <div style={{textAlign: 'center', marginTop: '20px'}}>
        <button className="btn btn-primary" onClick={saveSettings}>💾 Save All Settings</button>
        <button className="btn btn-danger" style={{marginLeft: '10px'}}>🔄 Reset to Defaults</button>
      </div>
    </div>
  );
};

export default Settings;