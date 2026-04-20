import React, { createContext, useContext, useState, useEffect } from 'react';

const SecurityContext = createContext();

export const SecurityProvider = ({ children }) => {
    const [riskScore, setRiskScore] = useState(0);
    const [riskLevel, setRiskLevel] = useState(1);
    const [signals, setSignals] = useState({
        faces: 0,
        proximity: 0,
        hesitation: 0,
        tilt: 0,
        isSimulated: false
    });

    useEffect(() => {
        // Calculate weighted Risk Score
        let score = (signals.faces > 1 ? 50 : 0) +
            (signals.faces > 2 ? 30 : 0) +
            (signals.proximity * 20) +
            (signals.hesitation * 15) +
            (Math.abs(signals.tilt) > 30 ? 25 : 0);

        setRiskScore(Math.min(score, 100));

        // Adaptive Privacy Level Mapping
        if (score > 70) setRiskLevel(3);
        else if (score > 30) setRiskLevel(2);
        else setRiskLevel(1);
    }, [signals]);

    const updateSignals = (newSignals) => {
        setSignals(prev => ({ ...prev, ...newSignals }));
    };

    return (
        <SecurityContext.Provider value={{ riskScore, riskLevel, signals, updateSignals }}>
            {children}
        </SecurityContext.Provider>
    );
};

export const useSecurity = () => useContext(SecurityContext);
