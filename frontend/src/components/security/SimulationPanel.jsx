import React from 'react';
import { useSecurity } from '../../context/SecurityContext';
import { Zap, Users, Shield, Smartphone } from 'lucide-react';

const SimulationPanel = () => {
    const { signals, updateSignals } = useSecurity();

    const toggleSim = () => updateSignals({ isSimulated: !signals.isSimulated });

    return (
        <div className="fixed bottom-32 right-4 w-64 card p-4 z-[101]">
            <div className="flex items-center justify-between mb-4">
                <h3 className="font-bold flex items-center gap-2">
                    <Zap size={16} className="text-yellow-400" />
                    Threat Simulator
                </h3>
                <button
                    onClick={toggleSim}
                    className={`text-[10px] px-2 py-1 rounded border ${signals.isSimulated ? 'bg-yellow-400/20 border-yellow-400 text-yellow-400' : 'border-slate-600 border-dashed'}`}
                >
                    {signals.isSimulated ? 'SIM ON' : 'SIM OFF'}
                </button>
            </div>

            <div className={`space-y-4 ${!signals.isSimulated ? 'opacity-30 pointer-events-none' : ''}`}>
                <div>
                    <label className="text-[10px] flex items-center gap-2 mb-1">
                        <Users size={12} /> Faces Detected
                    </label>
                    <input
                        type="range" min="0" max="4" step="1"
                        value={signals.faces}
                        onChange={(e) => updateSignals({ faces: parseInt(e.target.value) })}
                        className="w-full h-1 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-sky-400"
                    />
                </div>

                <div>
                    <label className="text-[10px] flex items-center gap-2 mb-1">
                        <Shield size={12} /> Proximity Level
                    </label>
                    <input
                        type="range" min="0" max="2" step="1"
                        value={signals.proximity}
                        onChange={(e) => updateSignals({ proximity: parseInt(e.target.value) })}
                        className="w-full h-1 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-sky-400"
                    />
                </div>

                <div>
                    <label className="text-[10px] flex items-center gap-2 mb-1">
                        <Smartphone size={12} /> Tilt Angle
                    </label>
                    <input
                        type="range" min="0" max="90" step="1"
                        value={signals.tilt}
                        onChange={(e) => updateSignals({ tilt: parseInt(e.target.value) })}
                        className="w-full h-1 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-sky-400"
                    />
                </div>
            </div>
            {!signals.isSimulated && (
                <p className="text-[10px] mt-2 text-slate-500 italic">Toggle ON to inject manual risk signals for demo purposes.</p>
            )}
        </div>
    );
};

export default SimulationPanel;
