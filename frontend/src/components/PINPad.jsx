import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertTriangle, Lock, CheckCircle, AlertOctagon } from 'lucide-react';
import axios from 'axios';
import CameraGuard from './CameraGuard';

const PINPad = () => {
    const [pin, setPin] = useState('');
    const [isRisk, setIsRisk] = useState(false);
    const [faceCount, setFaceCount] = useState(0);
    const [status, setStatus] = useState('idle'); // idle, processing, success, panic
    const [location, setLocation] = useState(null);

    useEffect(() => {
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    setLocation({
                        lat: position.coords.latitude,
                        lng: position.coords.longitude
                    });
                },
                (err) => console.log("Location access denied")
            );
        }
    }, []);

    const handleRiskChange = (riskStatus, count) => {
        setIsRisk(riskStatus);
        setFaceCount(count);
    };

    const verifyPin = async (enteredPin) => {
        setStatus('processing');

        // Simulate API delay
        await new Promise(r => setTimeout(r, 800));

        const payload = {
            eventType: 'transaction_attempt',
            details: 'User entered PIN',
            riskScore: isRisk ? 100 : 0,
            location: location || {},
            isPanic: false
        };

        if (enteredPin === '888888') {
            // PANIC MODE
            payload.eventType = 'duress_alert';
            payload.details = 'PANIC PIN ENTERED!';
            payload.riskScore = 100;
            payload.isPanic = true;
            setStatus('panic'); // In real app, still show 'success' to fool attacker
        } else {
            // Normal Success
            payload.eventType = 'transaction_success';
            setStatus('success');
        }

        try {
            await axios.post('http://localhost:5000/api/logs', payload);
        } catch (e) {
            console.error(e);
        }
    };

    const handlePress = (num) => {
        if (status !== 'idle') return;

        const newPin = pin + num;
        if (newPin.length <= 6) {
            setPin(newPin);
            if (newPin.length === 6) {
                verifyPin(newPin);
            }
        }
    };

    const handleBackspace = () => {
        if (status !== 'idle') return;
        setPin(prev => prev.slice(0, -1));
    };

    const resetPad = () => {
        setPin('');
        setStatus('idle');
    };

    return (
        <div className="flex flex-col items-center justify-center min-h-screen relative p-4"
            style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100vh', position: 'relative', width: '100vw', overflow: 'hidden' }}>

            <CameraGuard onRiskChange={handleRiskChange} />

            {/* Success/Panic Screen Overlay */}
            <AnimatePresence>
                {(status === 'success' || status === 'panic') && (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-slate-900"
                        style={{ position: 'absolute', inset: 0, zIndex: 50, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: 'var(--bg-primary)' }}
                    >
                        <motion.div
                            initial={{ scale: 0.5, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            className="bg-emerald-500/20 p-8 rounded-full mb-6"
                            style={{ background: 'rgba(16, 185, 129, 0.2)', borderRadius: '50%', padding: '2rem', marginBottom: '1.5rem' }}
                        >
                            <CheckCircle size={64} className="text-emerald-400" color="var(--success)" />
                        </motion.div>
                        <h2 className="text-2xl font-bold text-white mb-2" style={{ color: 'white', fontSize: '1.5rem' }}>Payment Successful</h2>
                        <p className="text-slate-400 mb-8" style={{ color: 'var(--text-secondary)' }}>Transaction ID: #TRX-{Math.floor(Math.random() * 100000)}</p>
                        <button onClick={resetPad} className="btn btn-primary" style={{ padding: '0.75rem 1.5rem', borderRadius: '0.5rem', background: 'var(--accent)', color: 'var(--bg-primary)', border: 'none', cursor: 'pointer', fontWeight: 'bold' }}>
                            Make Another Payment
                        </button>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Main PIN Pad Container */}
            <div className={`card w-full max-sm relative overflow-hidden transition-all duration-300 ${isRisk ? 'border-red-500 shadow-red-900/50' : ''}`}
                style={{ width: '100%', maxWidth: '360px', position: 'relative', overflow: 'hidden', border: isRisk ? '2px solid var(--danger)' : '1px solid rgba(255,255,255,0.1)', zIndex: 10 }}>

                {/* Header */}
                <div className="text-center mb-8 mt-4">
                    <div className="mx-auto bg-slate-700/50 w-16 h-16 rounded-full flex items-center justify-center mb-4">
                        {status === 'processing' ? (
                            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-white"></div>
                        ) : (
                            <Lock size={32} className="text-sky-400" color="var(--accent)" />
                        )}
                    </div>
                    <h2 className="text-xl font-bold text-slate-100" style={{ fontSize: '1.25rem', fontWeight: 'bold' }}>Enter UPI PIN</h2>
                    <p className="text-slate-400 text-sm" style={{ color: 'var(--text-secondary)' }}>paying to Merchant</p>
                </div>

                {/* PIN Dots */}
                <div className="flex justify-center gap-4 mb-8" style={{ display: 'flex', justifyContent: 'center', gap: '1rem', marginBottom: '2rem' }}>
                    {[...Array(6)].map((_, i) => (
                        <div
                            key={i}
                            style={{
                                width: '12px',
                                height: '12px',
                                borderRadius: '50%',
                                backgroundColor: i < pin.length ? 'var(--accent)' : 'var(--bg-secondary)',
                                border: '1px solid var(--text-secondary)',
                                transition: 'all 0.2s'
                            }}
                        />
                    ))}
                </div>

                {/* Number Pad */}
                <div className="grid grid-cols-3 gap-4 px-4 pb-4" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem', padding: '1rem' }}>
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
                        <button
                            key={num}
                            onClick={() => handlePress(num)}
                            className="text-2xl font-semibold py-4 rounded-lg hover:bg-slate-700/50 active:bg-slate-700 transition"
                            style={{ fontSize: '1.5rem', padding: '1rem', background: 'transparent', color: 'var(--text-primary)', border: 'none', cursor: 'pointer' }}
                        >
                            {num}
                        </button>
                    ))}
                    <div />
                    <button
                        onClick={() => handlePress(0)}
                        className="text-2xl font-semibold py-4 rounded-lg hover:bg-slate-700/50 active:bg-slate-700 transition"
                        style={{ fontSize: '1.5rem', padding: '1rem', background: 'transparent', color: 'var(--text-primary)', border: 'none', cursor: 'pointer' }}
                    >
                        0
                    </button>
                    <button
                        onClick={handleBackspace}
                        className="flex items-center justify-center py-4 rounded-lg hover:bg-slate-700/50 active:bg-slate-700 transition"
                        style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem', background: 'transparent', color: 'var(--text-primary)', border: 'none', cursor: 'pointer' }}
                    >
                        ⌫
                    </button>
                </div>
            </div>

            {/* Global Blur Overlay & Alert - Highest Z-Index */}
            <AnimatePresence>
                {isRisk && (
                    <motion.div
                        initial={{ opacity: 0, backdropFilter: "blur(0px)" }}
                        animate={{ opacity: 1, backdropFilter: "blur(20px)" }}
                        exit={{ opacity: 0, backdropFilter: "blur(0px)" }}
                        className="blur-overlay"
                        style={{ zIndex: 100 }}
                    >
                        <motion.div
                            initial={{ scale: 0.8 }}
                            animate={{ scale: 1 }}
                            className="bg-red-500/10 p-6 rounded-2xl border border-red-500/50 flex flex-col items-center text-center m-4"
                            style={{ background: 'rgba(244, 63, 94, 0.1)', border: '1px solid rgba(244, 63, 94, 0.5)', padding: '1.5rem', borderRadius: '1rem', display: 'flex', flexDirection: 'column', alignItems: 'center' }}
                        >
                            <div className="bg-red-500/20 p-3 rounded-full mb-3" style={{ background: 'rgba(244, 63, 94, 0.2)', padding: '0.75rem', borderRadius: '50%', marginBottom: '0.75rem' }}>
                                <AlertTriangle size={32} color="var(--danger)" />
                            </div>
                            <h3 className="text-xl font-bold text-red-100" style={{ color: '#fecdd3', fontSize: '1.25rem', fontWeight: 'bold' }}>Privacy Alert!</h3>
                            <p className="text-red-200 mt-2 text-sm" style={{ color: '#fda4af', marginTop: '0.5rem' }}>
                                {faceCount > 1 ? `${faceCount} faces detected!` : 'Shoulder surfing detected!'}
                            </p>
                            <p className="text-xs text-red-300/70 mt-4" style={{ color: 'rgba(254, 205, 211, 0.7)', marginTop: '1rem' }}>
                                Please mask your screen or move to a private area.
                            </p>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            <div className="mt-8 text-center opacity-50 text-xs">
                <p>BlurPay Secure Environment</p>
            </div>
        </div>
    );
};

export default PINPad;
