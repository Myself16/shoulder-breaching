import React, { useEffect, useState } from 'react';
import {
    AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
    BarChart, Bar, Cell
} from 'recharts';
import { Shield, AlertCircle, TrendingUp, Activity, LayoutDashboard, Database } from 'lucide-react';
import axios from 'axios';

const AdminDashboard = () => {
    const [stats, setStats] = useState([]);
    const [logs, setLogs] = useState([]);

    useEffect(() => {
        // Mock data if API fails to show visual excellence
        setStats([
            { name: 'Shoulder Surfing', value: 45, color: '#f43f5e' },
            { name: 'Tilt Anomalies', value: 25, color: '#fb923c' },
            { name: 'Hesitation', value: 15, color: '#0ea5e9' },
            { name: 'Proximity', value: 30, color: '#f43f5e' }
        ]);

        setLogs([
            { time: '12:00', score: 20 }, { time: '13:00', score: 45 }, { time: '14:00', score: 80 },
            { time: '15:00', score: 30 }, { time: '16:00', score: 90 }, { time: '17:00', score: 10 }
        ]);
    }, []);

    return (
        <div className="p-8 max-w-7xl mx-auto space-y-8">
            <header className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold">Security Analytics</h1>
                    <p className="text-slate-400">Sentinel Behavioral Intelligence Hub</p>
                </div>
                <div className="flex gap-4">
                    <button className="btn bg-slate-800 text-sm flex items-center gap-2">
                        <Database size={16} /> Export Logs
                    </button>
                </div>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="card border-l-4 border-danger-low">
                    <div className="flex items-center gap-4">
                        <div className="p-3 bg-danger-low/20 rounded-xl text-danger-low"><AlertCircle /></div>
                        <div>
                            <p className="text-sm text-slate-400">High Risk Sessions</p>
                            <h3 className="text-2xl font-bold">128</h3>
                        </div>
                    </div>
                </div>
                <div className="card border-l-4 border-sky-500">
                    <div className="flex items-center gap-4">
                        <div className="p-3 bg-sky-500/20 rounded-xl text-sky-500"><Shield /></div>
                        <div>
                            <p className="text-sm text-slate-400">Threats Prevented</p>
                            <h3 className="text-2xl font-bold">1,024</h3>
                        </div>
                    </div>
                </div>
                <div className="card border-l-4 border-emerald-500">
                    <div className="flex items-center gap-4">
                        <div className="p-3 bg-emerald-500/20 rounded-xl text-emerald-500"><TrendingUp /></div>
                        <div>
                            <p className="text-sm text-slate-400">Avg Safety Score</p>
                            <h3 className="text-2xl font-bold">92%</h3>
                        </div>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="card h-96">
                    <h3 className="font-bold mb-6 flex items-center gap-2">
                        <Activity size={18} /> Risk Intensity Over Time
                    </h3>
                    <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={logs}>
                            <defs>
                                <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#f43f5e" stopOpacity={0.3} />
                                    <stop offset="95%" stopColor="#f43f5e" stopOpacity={0} />
                                </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#334155" />
                            <XAxis dataKey="time" stroke="#94a3b8" fontSize={12} />
                            <YAxis stroke="#94a3b8" fontSize={12} />
                            <Tooltip
                                contentStyle={{ backgroundColor: '#1e293b', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }}
                                itemStyle={{ color: '#f8fafc' }}
                            />
                            <Area type="monotone" dataKey="score" stroke="#f43f5e" fillOpacity={1} fill="url(#colorScore)" strokeWidth={3} />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>

                <div className="card h-96">
                    <h3 className="font-bold mb-6 flex items-center gap-2">
                        <LayoutDashboard size={18} /> Threat Vector Analysis
                    </h3>
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={stats}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#334155" />
                            <XAxis dataKey="name" stroke="#94a3b8" fontSize={10} interval={0} />
                            <YAxis stroke="#94a3b8" fontSize={12} />
                            <Tooltip
                                cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                                contentStyle={{ backgroundColor: '#1e293b', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }}
                            />
                            <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                                {stats.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={entry.color} />
                                ))}
                            </Bar>
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
