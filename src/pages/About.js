import React from 'react';

const About = () => {
  const components = [
    'ESP8266 WiFi Module',
    'Solar Panel (20W)',
    '12V Lead Acid Battery',
    'Water Pump (12V DC)',
    'Voltage Sensors',
    'Relay Module',
    'LCD Display'
  ];

  return (
    <div className="page">
      <h1>ℹ️ About Solar Dewatering System</h1>
      
      <div className="status-card">
        <h3>🎯 Project Overview</h3>
        <p>
          The Solar Power Hybrid Dewatering System is an intelligent water management solution 
          that automatically switches between solar and backup power sources to ensure continuous 
          operation. The system monitors solar conditions and battery levels to optimize energy 
          usage and maintain reliable water pumping operations.
        </p>
      </div>

      <div className="grid">
        <div className="status-card">
          <h3>🔧 Key Features</h3>
          <ul>
            <li>Automatic solar/backup power switching</li>
            <li>Real-time voltage monitoring</li>
            <li>Remote control via web interface</li>
            <li>Data logging and analytics</li>
            <li>SMS/Email alert system</li>
            <li>Energy-efficient operation</li>
            <li>Weather-resistant design</li>
          </ul>
        </div>

        <div className="status-card">
          <h3>⚡ Working Principle</h3>
          <ol>
            <li>Solar panel charges battery during daylight</li>
            <li>System monitors solar voltage continuously</li>
            <li>Pump operates on solar power when available</li>
            <li>Automatic switch to backup when solar is insufficient</li>
            <li>Battery protection prevents over-discharge</li>
            <li>Web interface provides remote monitoring</li>
          </ol>
        </div>
      </div>

      <div className="status-card">
        <h3>🛠️ Component List</h3>
        <div className="grid">
          <div>
            <h4>Hardware Components:</h4>
            <ul>
              {components.map((component, index) => (
                <li key={index}>{component}</li>
              ))}
            </ul>
          </div>
          <div>
            <h4>Software Stack:</h4>
            <ul>
              <li>Arduino IDE (ESP8266)</li>
              <li>React.js (Web Interface)</li>
              <li>Chart.js (Data Visualization)</li>
              <li>Firebase (Cloud Storage)</li>
              <li>MQTT Protocol</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="status-card">
        <h3>📊 System Specifications</h3>
        <div className="grid">
          <div>
            <p><strong>Solar Panel:</strong> 20W, 12V</p>
            <p><strong>Battery:</strong> 12V, 7Ah Lead Acid</p>
            <p><strong>Pump:</strong> 12V DC, 2A max</p>
            <p><strong>Operating Voltage:</strong> 10.5V - 14.5V</p>
          </div>
          <div>
            <p><strong>WiFi Range:</strong> Up to 100m</p>
            <p><strong>Operating Temp:</strong> -10°C to 60°C</p>
            <p><strong>IP Rating:</strong> IP65 (Weatherproof)</p>
            <p><strong>Backup Runtime:</strong> 4-6 hours</p>
          </div>
        </div>
      </div>

      <div className="status-card">
        <h3>👥 Development Team</h3>
        <p>Developed for sustainable water management solutions</p>
        <p><strong>Version:</strong> 2.1.3</p>
        <p><strong>Last Updated:</strong> January 2024</p>
        <p><strong>License:</strong> Open Source (MIT)</p>
      </div>
    </div>
  );
};

export default About;