import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Lock, ShieldAlert, AlertTriangle, AlertOctagon, CheckCircle } from 'lucide-react';
import { useSecurity } from '../../context/SecurityContext';
import axios from 'axios';

const AdaptivePINPad = () => {
    const [pin, setPin] = useState('');
    const [status, setStatus] = useState('idle');
    const { riskScore, riskLevel, signals, updateSignals } = useSecurity();

    const handlePress = (num) => {
        if (riskLevel === 3 || status !== 'idle') return;

        // Track hesitation (simplified: check time since last press)
        const newPin = pin + num;
        setPin(newPin);
        if (newPin.length === 6) verifyPin(newPin);
    };

    const verifyPin = async (enteredPin) => {
        setStatus('processing');
        const payload = {
            eventType: enteredPin === '888888' ? 'panic_trigger' : 'auth_success',
            riskScore,
            details: `PIN entry with Level ${riskLevel} privacy active`,
            metadata: { ...signals, isPanic: enteredPin === '888888' }
        };

        try {
            await axios.post('http://localhost:5000/api/logs', payload);
            setTimeout(() => setStatus(enteredPin === '888888' ? 'panic' : 'success'), 1000);
        } catch (e) {
            console.error(e);
            setStatus('success'); // Fallback for demo
        }
    };

    return (
        <div className="relative min-h-screen flex items-center justify-center p-4">
            {/* Risk Indicator */}
            <div className="fixed top-6 left-1/2 -translate-x-1/2 w-full max-w-md px-4 z-40">
                <div className="card py-3 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <ShieldAlert className={riskScore > 50 ? "text-danger-low animate-pulse" : "text-sky-400"} />
                        <span className="font-bold">Risk Score: {riskScore}</span>
                    </div>
                    <div className="flex gap-1">
                        {[1, 2, 3].map(lvl => (
                            <div key={lvl} className={`w-8 h-2 rounded-full ${riskLevel >= lvl ? (riskLevel === 3 ? 'bg-danger-high' : 'bg-orange-400') : 'bg-slate-700'}`} />
                        ))}
                    </div>
                </div>
            </div>

            {/* Privacy Matrix Overlays */}
            <AnimatePresence>
                {riskLevel > 1 && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className={`fixed inset-0 z-50 pointer-events-none transition-all duration-700 risk-level-${riskLevel - 1}`}
                    />
                )}
            </AnimatePresence>

            {/* Level 3 Warning Overlay */}
            <AnimatePresence>
                {riskLevel === 3 && (
                    <motion.div
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        className="fixed inset-0 z-[60] flex items-center justify-center p-6 bg-background-primary/80 backdrop-blur-xl"
                    >
                        <div className="card text-center max-w-xs border-danger-low">
                            <AlertOctagon size={48} className="mx-auto text-danger-low mb-4" />
                            <h2 className="text-xl font-bold mb-2">High-Risk Environment</h2>
                            <p className="text-sm text-slate-400">PIN entry is locked until a secure environment is detected.</p>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Success/Panic Overlay */}
            <AnimatePresence>
                {(status === 'success' || status === 'panic') && (
                    <motion.div className="fixed inset-0 z-[70] bg-background-primary flex flex-col items-center justify-center p-8 text-center">
                        <div className="bg-emerald-500/20 p-8 rounded-full mb-6">
                            <CheckCircle size={64} className="text-emerald-400" />
                        </div>
                        <h2 className="text-3xl font-bold mb-4">Transaction Secure</h2>
                        <p className="text-slate-400 mb-8 max-w-xs">The system has successfully completed and logged the secure session.</p>
                        <button onClick={() => { setPin(''); setStatus('idle'); }} className="btn btn-primary">Reset Interface</button>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* PIN PAD */}
            <div className="card w-full max-w-sm shadow-2xl relative z-20">
                <div className="text-center mb-8">
                    <div className="w-16 h-16 bg-accent-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Lock className="text-accent-primary" />
                    </div>
                    <h1 className="text-2xl font-bold">Secure PIN Entry</h1>
                    <p className="text-slate-400 text-sm">ShoulderSurf Sentinel Protected</p>
                </div>

                <div className="flex justify-center gap-4 mb-10">
                    {[...Array(6)].map((_, i) => (
                        <div key={i} className={`w-4 h-4 rounded-full border-2 transition-all ${i < pin.length ? 'bg-accent-primary border-accent-primary' : 'border-slate-700'}`} />
                    ))}
                </div>

                <div className="grid grid-cols-3 gap-6">
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9, '', 0, 'back'].map((key, i) => (
                        <button
                            key={i}
                            disabled={key === ''}
                            onClick={() => key === 'back' ? setPin(p => p.slice(0, -1)) : handlePress(key)}
                            className={`h-16 rounded-xl text-2xl font-bold transition hover:bg-white/5 active:bg-white/10 ${key === '' ? 'opacity-0' : ''}`}
                        >
                            {key === 'back' ? '⌫' : key}
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default AdaptivePINPad;
