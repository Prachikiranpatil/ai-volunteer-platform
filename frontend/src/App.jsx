import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './pages/Dashboard';
import DataEntry from './pages/DataEntry';
import Volunteers from './pages/Volunteers';
import Simulation from './pages/Simulation';
import Reports from './pages/Reports';

function App() {
  const [isSidebarOpen, setSidebarOpen] = useState(true);

  return (
    <Router>
      <div className="flex h-screen bg-[#0A0A0A] text-white overflow-hidden selection:bg-indigo-500/30">
        <Sidebar isOpen={isSidebarOpen} setIsOpen={setSidebarOpen} />
        <div className="flex-1 flex flex-col h-screen overflow-hidden relative">
          
          {/* Subtle background glow effects */}
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-indigo-600/10 rounded-full blur-[120px] pointer-events-none"></div>
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-[120px] pointer-events-none"></div>

          <Header toggleSidebar={() => setSidebarOpen(!isSidebarOpen)} />
          
          <main className="flex-1 overflow-x-hidden overflow-y-auto bg-transparent p-6 relative z-10 transition-all duration-300">
            <Routes>
              <Route path="/" element={<Navigate to="/dashboard" replace />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/data-entry" element={<DataEntry />} />
              <Route path="/volunteers" element={<Volunteers />} />
              <Route path="/simulation" element={<Simulation />} />
              <Route path="/reports" element={<Reports />} />
            </Routes>
          </main>
        </div>
      </div>
    </Router>
  );
}

export default App;
