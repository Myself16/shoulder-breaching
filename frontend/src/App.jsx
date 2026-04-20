import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { SecurityProvider } from './context/SecurityContext';
import AdaptivePINPad from './components/security/AdaptivePINPad';
import AdminDashboard from './components/dashboard/AdminDashboard';
import CameraGuard from './components/security/CameraGuard';
import SimulationPanel from './components/security/SimulationPanel';
import { Shield, LayoutDashboard, Lock } from 'lucide-react';

const App = () => {
  return (
    <SecurityProvider>
      <Router>
        <div className="min-h-screen">
          <nav className="fixed bottom-6 left-6 right-6 h-16 bg-slate-900/80 backdrop-blur-xl border border-white/10 rounded-2xl flex items-center justify-around px-8 z-[100] shadow-2xl">
            <Link to="/" className="flex flex-col items-center gap-1 group text-slate-400 hover:text-sky-400">
              <Lock size={20} className="group-hover:scale-110 transition" />
              <span className="text-[10px] font-bold uppercase tracking-tight">Security Entry</span>
            </Link>
            <Link to="/admin" className="flex flex-col items-center gap-1 group text-slate-400 hover:text-sky-400">
              <LayoutDashboard size={20} className="group-hover:scale-110 transition" />
              <span className="text-[10px] font-bold uppercase tracking-tight">Admin Portal</span>
            </Link>
            <div className="flex flex-col items-center gap-1 text-sky-400">
              <Shield size={24} className="animate-pulse-slow" />
              <span className="text-[10px] font-black uppercase tracking-widest text-white">SENTINEL ACTIVE</span>
            </div>
          </nav>

          <Routes>
            <Route path="/" element={<AdaptivePINPad />} />
            <Route path="/admin" element={<AdminDashboard />} />
          </Routes>

          <CameraGuard />
          <SimulationPanel />
        </div>
      </Router>
    </SecurityProvider>
  );
};

export default App;
