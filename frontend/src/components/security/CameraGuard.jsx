import React, { useEffect, useRef, useState } from 'react';
import * as faceapi from 'face-api.js';
import { useSecurity } from '../../context/SecurityContext';

const CameraGuard = () => {
    const videoRef = useRef(null);
    const { updateSignals, signals } = useSecurity();
    const [modelsLoaded, setModelsLoaded] = useState(false);

    useEffect(() => {
        const loadModels = async () => {
            const MODEL_URL = 'https://justadudewhohacks.github.io/face-api.js/models';
            await Promise.all([
                faceapi.nets.tinyFaceDetector.loadFromUri(MODEL_URL),
            ]);
            setModelsLoaded(true);
            startVideo();
        };
        loadModels();
    }, []);

    const startVideo = () => {
        navigator.mediaDevices.getUserMedia({ video: {} })
            .then((stream) => { if (videoRef.current) videoRef.current.srcObject = stream; })
            .catch((err) => console.error("Camera Error", err));
    };

    useEffect(() => {
        if (!modelsLoaded || signals.isSimulated) return;

        const interval = setInterval(async () => {
            if (videoRef.current) {
                const detections = await faceapi.detectAllFaces(
                    videoRef.current,
                    new faceapi.TinyFaceDetectorOptions()
                );

                // Proximity estimation based on face width relative to video
                let proximityScore = 0;
                if (detections[0]) {
                    const width = detections[0].box.width;
                    if (width > 200) proximityScore = 1; // High proximity
                    if (width > 300) proximityScore = 2; // Critical proximity
                }

                updateSignals({
                    faces: detections.length,
                    proximity: proximityScore
                });
            }
        }, 500);

        return () => clearInterval(interval);
    }, [modelsLoaded, signals.isSimulated]);

    // Device Tilt Detection (Mobile)
    useEffect(() => {
        const handleOrientation = (event) => {
            if (event.beta) {
                updateSignals({ tilt: Math.floor(event.beta) });
            }
        };
        window.addEventListener('deviceorientation', handleOrientation);
        return () => window.removeEventListener('deviceorientation', handleOrientation);
    }, []);

    return (
        <div className="fixed bottom-4 right-4 w-32 h-24 rounded-xl overflow-hidden border-2 border-slate-700 shadow-2xl z-[101]">
            <video ref={videoRef} autoPlay muted className="w-full h-full object-cover" />
            <div className="absolute inset-x-0 bottom-0 bg-black/60 text-[8px] py-1 text-center">
                Guard Active
            </div>
        </div>
    );
};

export default CameraGuard;
