import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { ShieldAlert, Clock, MapPin, AlertOctagon, CheckCircle } from 'lucide-react';

const Dashboard = () => {
    const [logs, setLogs] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchLogs();
        const interval = setInterval(fetchLogs, 5000); // Live update
        return () => clearInterval(interval);
    }, []);

    const fetchLogs = async () => {
        try {
            const res = await axios.get('http://localhost:5000/api/logs');
            setLogs(res.data);
            setLoading(false);
        } catch (err) {
            console.error(err);
            setLoading(false);
        }
    };

    const highRiskEvents = logs.filter(l => l.riskScore >= 50).length;
    const panicEvents = logs.filter(l => l.isPanic).length;

    return (
        <div className="p-6 max-w-6xl mx-auto" style={{ maxWidth: '1150px', margin: '0 auto', padding: '1.5rem' }}>
            <header className="mb-8 border-b border-slate-700 pb-4">
                <h1 className="text-3xl font-bold mb-2" style={{ fontSize: '1.875rem', fontWeight: 'bold' }}>Security Command Center</h1>
                <p className="text-slate-400" style={{ color: 'var(--text-secondary)' }}>Real-time threat monitoring and incident response</p>
            </header>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
                <div className="card">
                    <h3 className="text-slate-400 text-sm font-medium" style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>Total Incidents</h3>
                    <p className="text-3xl font-bold mt-2" style={{ fontSize: '1.875rem' }}>{logs.length}</p>
                </div>

                <div className="card border-l-4 border-red-500" style={{ borderLeft: '4px solid var(--danger)' }}>
                    <h3 className="text-slate-400 text-sm font-medium" style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>Panic Alerts</h3>
                    <p className="text-3xl font-bold mt-2 text-rose-500" style={{ fontSize: '1.875rem', color: 'var(--danger)' }}>
                        {panicEvents}
                    </p>
                </div>

                <div className="card">
                    <h3 className="text-slate-400 text-sm font-medium" style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>High Risk Events</h3>
                    <p className="text-3xl font-bold mt-2 text-orange-400" style={{ fontSize: '1.875rem', color: '#fb923c' }}>
                        {highRiskEvents}
                    </p>
                </div>

                <div className="card">
                    <h3 className="text-slate-400 text-sm font-medium" style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>System Status</h3>
                    <div className="flex items-center gap-2 mt-2" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '0.5rem' }}>
                        <span className="w-3 h-3 rounded-full bg-emerald-400 animate-pulse" style={{ width: '0.75rem', height: '0.75rem', borderRadius: '50%', background: 'rgb(52, 211, 153)' }}></span>
                        <span className="font-bold">Active Monitoring</span>
                    </div>
                </div>
            </div>

            <div className="card overflow-hidden">
                <h3 className="text-lg font-bold mb-4" style={{ fontSize: '1.125rem', marginBottom: '1rem' }}>Live Incident Log</h3>

                {loading ? (
                    <p className="p-4 text-slate-500">Connecting to secure feed...</p>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse" style={{ width: '100%', borderCollapse: 'collapse' }}>
                            <thead>
                                <tr className="border-b border-slate-700 font-semibold text-slate-300" style={{ borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
                                    <th className="p-4">Time</th>
                                    <th className="p-4">Event Type</th>
                                    <th className="p-4">Location</th>
                                    <th className="p-4">Details</th>
                                    <th className="p-4">Risk Level</th>
                                </tr>
                            </thead>
                            <tbody>
                                {logs.map((log) => (
                                    <tr key={log._id} className="border-b border-slate-700/50 hover:bg-slate-800/50 transition group" style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                                        <td className="p-4 whitespace-nowrap text-sm text-slate-400">
                                            <div className="flex items-center gap-2">
                                                <Clock size={14} />
                                                {new Date(log.timestamp).toLocaleTimeString()}
                                            </div>
                                        </td>
                                        <td className="p-4">
                                            {log.isPanic ? (
                                                <span className="flex items-center gap-2 text-red-500 font-bold bg-red-900/20 px-3 py-1 rounded-full uppercase text-xs w-fit">
                                                    <AlertOctagon size={16} />
                                                    DURESS / PANIC
                                                </span>
                                            ) : log.eventType === 'transaction_success' ? (
                                                <span className="flex items-center gap-2 text-emerald-400 text-sm">
                                                    <CheckCircle size={16} />
                                                    Transaction Success
                                                </span>
                                            ) : (
                                                <span className="flex items-center gap-2 text-slate-300 text-sm">
                                                    <ShieldAlert size={16} className={log.riskScore > 10 ? "text-orange-400" : "text-slate-500"} />
                                                    {log.eventType.replace(/_/g, ' ')}
                                                </span>
                                            )}
                                        </td>
                                        <td className="p-4 text-sm font-mono text-slate-400">
                                            {log.location?.lat ? (
                                                <a
                                                    href={`https://www.google.com/maps?q=${log.location.lat},${log.location.lng}`}
                                                    target="_blank"
                                                    rel="noreferrer"
                                                    className="flex items-center gap-1 hover:text-sky-400 underline decoration-sky-400/30"
                                                >
                                                    <MapPin size={14} />
                                                    {log.location.lat.toFixed(4)}, {log.location.lng.toFixed(4)}
                                                </a>
                                            ) : (
                                                <span className="opacity-50">N/A</span>
                                            )}
                                        </td>
                                        <td className="p-4 text-sm text-slate-300">{log.details}</td>
                                        <td className="p-4">
                                            <div className="w-full bg-slate-700 rounded-full h-2 w-24 overflow-hidden">
                                                <div
                                                    className={`h-full ${log.isPanic ? 'bg-red-500' : log.riskScore > 50 ? 'bg-orange-500' : 'bg-emerald-500'}`}
                                                    style={{ width: `${Math.min(log.riskScore || 10, 100)}%` }}
                                                ></div>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                        {logs.length === 0 && (
                            <p className="text-center p-12 text-slate-500">No security events recorded yet.</p>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Dashboard;
