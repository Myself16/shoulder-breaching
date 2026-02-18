import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { ShieldCheck, LayoutDashboard } from 'lucide-react';
import PINPad from './components/PINPad';
import Dashboard from './components/Dashboard';

function App() {
  return (
    <Router>
      <div className="app-container">
        <nav className="glass sticky top-0 z-40 w-full p-4 flex justify-between items-center" style={{ display: 'flex', justifyContent: 'space-between', padding: '1rem', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
          <div className="logo flex items-center gap-2" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '1.25rem', fontWeight: 'bold', color: 'var(--accent)' }}>
            <ShieldCheck size={28} />
            <span>BlurPay</span>
          </div>
          <div className="links" style={{ display: 'flex', gap: '1rem' }}>
            <Link to="/" style={{ color: 'var(--text-primary)', textDecoration: 'none' }}>Demo</Link>
            <Link to="/dashboard" style={{ color: 'var(--text-primary)', textDecoration: 'none' }}>Dashboard</Link>
          </div>
        </nav>

        <main style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
          <Routes>
            <Route path="/" element={<PINPad />} />
            <Route path="/dashboard" element={<Dashboard />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
