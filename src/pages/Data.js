import React from 'react';
import { Line } from 'react-chartjs-2';
import { useSystem } from '../context/SystemContext';

const Data = () => {
  const { systemData, voltageHistory } = useSystem();

  const batteryData = {
    labels: voltageHistory.labels,
    datasets: [{
      label: 'Battery Voltage (V)',
      data: voltageHistory.datasets[0].data.map(v => v - 0.5),
      borderColor: '#27ae60',
      backgroundColor: 'rgba(39, 174, 96, 0.1)'
    }]
  };

  const exportData = () => {
    const csvData = [
      ['Time', 'Solar Voltage (V)', 'Battery Voltage (V)', 'Pump Status', 'Power Source', 'Mode'],
      ...voltageHistory.labels.map((time, index) => [
        time,
        voltageHistory.datasets[0].data[index] || 0,
        (voltageHistory.datasets[0].data[index] || 0) - 0.5,
        systemData.pumpStatus,
        systemData.powerSource,
        systemData.mode
      ])
    ];
    
    const csvContent = csvData.map(row => row.join(',')).join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `solar_data_${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
    window.URL.revokeObjectURL(url);
  };

  return (
    <div className="page">
      <h1>📊 Data Analytics</h1>
      
      <div className="status-card">
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
          <h3>Performance History</h3>
          <button className="btn btn-primary" onClick={exportData}>📥 Export CSV</button>
        </div>
      </div>

      <div className="grid">
        <div className="status-card">
          <h3>Solar Voltage (Real-time)</h3>
          <Line 
            key={`solar-${systemData.lastUpdated}`}
            data={voltageHistory} 
            options={{
              responsive: true,
              animation: { duration: 0 },
              scales: { y: { beginAtZero: false, min: 0, max: 6 } }
            }} 
          />
        </div>

        <div className="status-card">
          <h3>Battery Voltage (Real-time)</h3>
          <Line 
            key={`battery-${systemData.lastUpdated}`}
            data={batteryData} 
            options={{
              responsive: true,
              animation: { duration: 0 },
              scales: { y: { beginAtZero: false, min: 0, max: 6 } }
            }} 
          />
        </div>
      </div>

      <div className="status-card">
        <h3>System Statistics</h3>
        <div className="grid">
          <div>
            <p><strong>Current Pump Status:</strong> {systemData.pumpStatus}</p>
            <p><strong>Current Power Source:</strong> {systemData.powerSource}</p>
            <p><strong>Operation Mode:</strong> {systemData.mode}</p>
          </div>
          <div>
            <p><strong>Current Solar:</strong> {systemData.solarVoltage.toFixed(2)}V</p>
            <p><strong>Current Battery:</strong> {systemData.batteryVoltage.toFixed(2)}V</p>
            <p><strong>Last Updated:</strong> {systemData.lastUpdated}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Data;