import React, { useState } from 'react';
import { useSystem } from '../context/SystemContext';

const ConnectionPanel = () => {
  const [esp32IP, setEsp32IP] = useState('192.168.22.19');
  const [port, setPort] = useState('8080');
  const { isConnected, connectToESP, disconnect } = useSystem();

  const handleConnect = () => {
    connectToESP(esp32IP, parseInt(port));
  };

  const handleDisconnect = () => {
    disconnect();
  };

  return (
    <div className="status-card">
      <h3>ESP32 Connection</h3>
      <div className="form-group">
        <label>ESP32 IP Address:</label>
        <input 
          type="text" 
          value={esp32IP}
          onChange={(e) => setEsp32IP(e.target.value)}
          placeholder="192.168.1.100"
        />
      </div>
      <div className="form-group">
        <label>WebSocket Port:</label>
        <input 
          type="text" 
          value={port}
          onChange={(e) => setPort(e.target.value)}
          placeholder="81"
        />
      </div>
      <div style={{marginBottom: '10px'}}>
        <strong>Status: </strong>
        <span style={{
          color: isConnected ? 'green' : 'red',
          fontWeight: 'bold'
        }}>
          {isConnected ? '🟢 Connected' : '🔴 Disconnected'}
        </span>
      </div>
      <div>
        {isConnected ? (
          <button className="btn btn-danger" onClick={handleDisconnect}>
            Disconnect
          </button>
        ) : (
          <button className="btn btn-success" onClick={handleConnect}>
            Connect to ESP8266
          </button>
        )}
      </div>
    </div>
  );
};

export default ConnectionPanel;