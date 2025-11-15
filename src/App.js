import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { SystemProvider } from './context/SystemContext';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import Control from './pages/Control';
import Data from './pages/Data';
import Power from './pages/Power';
import Alerts from './pages/Alerts';
import Settings from './pages/Settings';
import About from './pages/About';
import './App.css';

function App() {
  return (
    <SystemProvider>
      <Router>
        <div className="App">
          <Navbar />
          <main className="main-content">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/control" element={<Control />} />
              <Route path="/data" element={<Data />} />
              <Route path="/power" element={<Power />} />
              <Route path="/alerts" element={<Alerts />} />
              <Route path="/settings" element={<Settings />} />
              <Route path="/about" element={<About />} />
            </Routes>
          </main>
        </div>
      </Router>
    </SystemProvider>
  );
}

export default App;
