import React, { createContext, useContext, useState, useEffect } from 'react';
import WebSocketService from '../services/WebSocketService';

const SystemContext = createContext();

export const useSystem = () => {
  const context = useContext(SystemContext);
  if (!context) {
    throw new Error('useSystem must be used within SystemProvider');
  }
  return context;
};

export const SystemProvider = ({ children }) => {
  const [isConnected, setIsConnected] = useState(false);
  const [systemData, setSystemData] = useState({
    solarVoltage: 0,
    batteryVoltage: 0,
    pumpStatus: 'OFF',
    powerSource: 'Solar',
    mode: 'Auto',
    lastUpdated: 'Never'
  });

  const [voltageHistory, setVoltageHistory] = useState({
    labels: [],
    datasets: [{
      label: 'Solar Voltage (V)',
      data: [],
      borderColor: '#f39c12',
      backgroundColor: 'rgba(243, 156, 18, 0.1)',
      tension: 0.4
    }]
  });

  useEffect(() => {
    const handleConnection = (data) => {
      setIsConnected(data.status === 'connected');
    };

    const handleData = (data) => {
      console.log('Received ESP8266 data:', data);
      setSystemData({
        solarVoltage: data.solarVoltage || 0,
        batteryVoltage: data.batteryVoltage || 0,
        pumpStatus: data.pumpStatus || 'OFF',
        powerSource: data.powerSource || 'Solar',
        mode: data.mode || 'Auto',
        lastUpdated: new Date().toLocaleString()
      });

      setVoltageHistory(prev => {
        const newLabels = [...prev.labels, new Date().toLocaleTimeString().slice(0, 5)];
        const newData = [...prev.datasets[0].data, data.solarVoltage || 0];
        
        if (newLabels.length > 20) {
          newLabels.shift();
          newData.shift();
        }

        return {
          labels: newLabels,
          datasets: [{
            ...prev.datasets[0],
            data: newData
          }]
        };
      });
    };

    WebSocketService.subscribe('connection', handleConnection);
    WebSocketService.subscribe('data', handleData);

    return () => {
      WebSocketService.unsubscribe('connection', handleConnection);
      WebSocketService.unsubscribe('data', handleData);
    };
  }, []);

  const sendCommand = (command) => {
    console.log('SystemContext sending command:', command);
    console.log('Connection status:', isConnected);
    WebSocketService.sendCommand(command);
  };

  const connectToESP = (ip, port) => {
    WebSocketService.connect(ip, port);
  };

  const disconnect = () => {
    WebSocketService.disconnect();
    setIsConnected(false);
  };

  return (
    <SystemContext.Provider value={{
      isConnected,
      systemData,
      voltageHistory,
      sendCommand,
      connectToESP,
      disconnect
    }}>
      {children}
    </SystemContext.Provider>
  );
};