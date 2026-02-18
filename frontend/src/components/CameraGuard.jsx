import React, { useEffect, useRef, useState } from 'react';
import * as faceapi from 'face-api.js';
import axios from 'axios';

const CameraGuard = ({ onRiskChange }) => {
    const videoRef = useRef(null);
    const [modelsLoaded, setModelsLoaded] = useState(false);
    const [debugMsg, setDebugMsg] = useState('Initializing...');
    const [streamActive, setStreamActive] = useState(false);
    const lastLogRef = useRef(0);

    useEffect(() => {
        const loadModels = async () => {
            try {
                setDebugMsg('Loading models...');
                // Using a public CDN for models to avoid local handling issues in this environment
                const MODEL_URL = 'https://justadudewhohacks.github.io/face-api.js/models';

                await Promise.all([
                    faceapi.nets.tinyFaceDetector.loadFromUri(MODEL_URL),
                    // faceapi.nets.faceLandmark68Net.loadFromUri(MODEL_URL), // Optional, expensive
                    // faceapi.nets.faceRecognitionNet.loadFromUri(MODEL_URL) // Optional
                ]);

                setModelsLoaded(true);
                setDebugMsg('Models loaded. Starting camera...');
                startVideo();
            } catch (err) {
                console.error("Model Load Error", err);
                setDebugMsg('Error loading models. ' + err.message);
            }
        };

        loadModels();
    }, []);

    const startVideo = () => {
        navigator.mediaDevices.getUserMedia({ video: {} })
            .then((stream) => {
                if (videoRef.current) {
                    videoRef.current.srcObject = stream;
                }
                setStreamActive(true);
            })
            .catch((err) => {
                console.error("Camera Error", err);
                setDebugMsg('Camera permission denied or error.');
            });
    };

    useEffect(() => {
        if (!modelsLoaded || !streamActive) return;

        const interval = setInterval(async () => {
            if (videoRef.current) {
                try {
                    const detections = await faceapi.detectAllFaces(
                        videoRef.current,
                        new faceapi.TinyFaceDetectorOptions()
                    );

                    // Logic: If more than 1 face, or if user is "too close" (face width very large), trigger risk.
                    // For this prototype, we focus on Shoulder Surfing -> More than 1 face visible.
                    const riskDetected = detections.length > 1;

                    onRiskChange(riskDetected, detections.length);

                    if (riskDetected) {
                        // Log to backend only once every 5 seconds to avoid spam
                        const now = Date.now();
                        if (now - lastLogRef.current > 5000) {
                            lastLogRef.current = now;
                            axios.post('http://localhost:5000/api/logs', {
                                eventType: 'shoulder_surfing_detected',
                                riskScore: detections.length * 10,
                                details: `${detections.length} faces detected`
                            }).catch(e => console.error("Log error", e));
                        }
                    }

                    setDebugMsg(`Faces: ${detections.length} | Status: ${riskDetected ? 'RISK' : 'Safe'}`);

                } catch (e) {
                    // detection error
                }
            }
        }, 500); // Check every 500ms

        return () => clearInterval(interval);
    }, [modelsLoaded, streamActive, onRiskChange]);

    return (
        <div style={{ position: 'fixed', bottom: 10, right: 10, width: 120, height: 90, zIndex: 100, borderRadius: 8, overflow: 'hidden', border: '1px solid rgba(255,255,255,0.2)' }}>
            <video
                ref={videoRef}
                autoPlay
                muted
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
            <div style={{
                position: 'absolute',
                bottom: 0,
                left: 0,
                right: 0,
                fontSize: '8px',
                background: 'rgba(0,0,0,0.5)',
                color: '#fff',
                padding: '2px',
                textAlign: 'center'
            }}>
                {debugMsg}
            </div>
        </div>
    );
};

export default CameraGuard;
