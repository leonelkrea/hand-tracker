import { useEffect, useCallback, useState } from 'react';
import { Hands } from '@mediapipe/hands';
import { Camera } from '@mediapipe/camera_utils';
import CONFIG from '../config';

/**
 * Custom hook para manejar la lógica de MediaPipe Hand Tracking
 * @param {React.RefObject} videoRef - Referencia al elemento video
 * @param {Function} onResults - Callback cuando se detectan resultados
 * @returns {Object} Estado de loading, error y funciones de control
 */
export const useHandTracking = (videoRef, onResults) => {
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);
    const [camera, setCamera] = useState(null);
    const [hands, setHands] = useState(null);

    // Wrapper del callback con manejo de errores y loading
    const handleResults = useCallback((results) => {
        setIsLoading(false);
        try {
            onResults(results);
        } catch (err) {
            console.error('Error procesando resultados:', err);
            setError(CONFIG.MESSAGES.MEDIAPIPE_ERROR);
        }
    }, [onResults]);

    useEffect(() => {
        const videoElement = videoRef.current;
        if (!videoElement) return;

        let handsInstance = null;
        let cameraInstance = null;

        const initializeHandTracking = async () => {
            // Verificar soporte del navegador
            if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
                setError(CONFIG.MESSAGES.BROWSER_NOT_SUPPORTED);
                setIsLoading(false);
                return;
            }

            try {
                // Inicializar MediaPipe Hands
                handsInstance = new Hands({
                    locateFile: (file) => `${CONFIG.MEDIAPIPE.CDN_URL}${file}`
                });

                handsInstance.setOptions({
                    maxNumHands: CONFIG.MEDIAPIPE.MAX_HANDS,
                    modelComplexity: CONFIG.MEDIAPIPE.MODEL_COMPLEXITY,
                    minDetectionConfidence: CONFIG.MEDIAPIPE.MIN_DETECTION_CONFIDENCE,
                    minTrackingConfidence: CONFIG.MEDIAPIPE.MIN_TRACKING_CONFIDENCE,
                });

                handsInstance.onResults(handleResults);

                // Inicializar cámara
                cameraInstance = new Camera(videoElement, {
                    onFrame: async () => {
                        try {
                            await handsInstance.send({ image: videoElement });
                        } catch (err) {
                            console.error('Error enviando frame a MediaPipe:', err);
                        }
                    },
                    width: CONFIG.CAMERA.WIDTH,
                    height: CONFIG.CAMERA.HEIGHT,
                });

                await cameraInstance.start();
                setHands(handsInstance);
                setCamera(cameraInstance);
            } catch (err) {
                console.error('Error inicializando hand tracking:', err);

                // Determinar tipo de error
                if (err.name === 'NotAllowedError' || err.name === 'PermissionDeniedError') {
                    setError(CONFIG.MESSAGES.CAMERA_ERROR);
                } else if (err.name === 'NotFoundError') {
                    setError('No se encontró ninguna cámara conectada.');
                } else {
                    setError(CONFIG.MESSAGES.MEDIAPIPE_ERROR);
                }
                setIsLoading(false);
            }
        };

        initializeHandTracking();

        // Cleanup
        return () => {
            if (cameraInstance) {
                try {
                    cameraInstance.stop();
                } catch (err) {
                    console.error('Error deteniendo la cámara:', err);
                }
            }
            if (handsInstance) {
                try {
                    handsInstance.close();
                } catch (err) {
                    console.error('Error cerrando MediaPipe Hands:', err);
                }
            }
        };
    }, [videoRef, handleResults]);

    return {
        isLoading,
        error,
        camera,
        hands,
    };
};

export default useHandTracking;
