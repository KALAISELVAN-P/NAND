import React from 'react';
import { Line } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend } from 'chart.js';
import { useSystem } from '../context/SystemContext';
import ConnectionPanel from '../components/ConnectionPanel';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

const Dashboard = () => {
  const { systemData, voltageHistory, sendCommand } = useSystem();

  const togglePump = () => {
    console.log('Button clicked! Current pump status:', systemData.pumpStatus);
    
    // Switch to Manual mode first, then control pump
    sendCommand({ action: 'setMode', value: 'Manual' });
    
    setTimeout(() => {
      const command = {
        action: 'togglePump',
        value: systemData.pumpStatus === 'ON' ? 'OFF' : 'ON'
      };
      console.log('Sending command:', command);
      sendCommand(command);
    }, 100);
  };

  return (
    <div className="page">
      <h1>🏠 System Dashboard</h1>
      
      <ConnectionPanel />
      
      <div className="grid">
        <div className="status-card">
          <h3>Current Status</h3>
          <p><strong>Power Source:</strong> {systemData.powerSource} {systemData.powerSource === 'Solar' ? '🌞' : '🔋'}</p>
          <p><strong>Solar Voltage:</strong> {systemData.solarVoltage}V</p>
          <p><strong>Battery Voltage:</strong> {systemData.batteryVoltage}V</p>
          <p><strong>Pump Status:</strong> <span style={{color: systemData.pumpStatus === 'ON' ? 'green' : 'red'}}>{systemData.pumpStatus}</span></p>
          <p><strong>Mode:</strong> {systemData.mode}</p>
          <p><strong>Last Updated:</strong> {systemData.lastUpdated}</p>
        </div>

        <div className="status-card">
          <h3>Quick Controls</h3>
          <button 
            className={`btn ${systemData.pumpStatus === 'ON' ? 'btn-danger' : 'btn-success'}`}
            onClick={togglePump}
          >
            {systemData.pumpStatus === 'ON' ? '❌ Turn OFF Pump' : '✅ Turn ON Pump'}
          </button>
        </div>
      </div>

      <div className="status-card">
        <h3>Solar Voltage Trend</h3>
        <Line 
          key={systemData.lastUpdated}
          data={voltageHistory}
          options={{
            responsive: true,
            animation: { duration: 0 },
            plugins: {
              legend: { position: 'top' },
              title: { display: true, text: 'Real-time Solar Voltage' }
            },
            scales: {
              y: { beginAtZero: false, min: 0, max: 6 }
            }
          }}
        />
      </div>
    </div>
  );
};

export default Dashboard;