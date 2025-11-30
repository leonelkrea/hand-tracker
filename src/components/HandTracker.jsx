import React, { useEffect, useRef, useState, useCallback } from 'react';
import { drawConnectors, drawLandmarks } from '@mediapipe/drawing_utils';
import { HAND_CONNECTIONS } from '@mediapipe/hands';
import { calculateDepth, getRaisedFingers } from '../utils/handLogic';
import { FINGER_TO_TIP_INDEX, DRAWING_STYLES } from '../utils/constants';
import { useHandTracking } from '../hooks/useHandTracking';
import { useDrawingCanvas } from '../hooks/useDrawingCanvas';
import Tutorial from './Tutorial';
import Controls from './Controls';
import CONFIG from '../config';

const HandTracker = () => {
    const videoRef = useRef(null);
    const canvasRef = useRef(null);
    const drawingCanvasRef = useRef(null);

    const [depth, setDepth] = useState(0);
    const [isDrawing, setIsDrawing] = useState(false);
    const [isFullscreen, setIsFullscreen] = useState(false);
    const [showTutorial, setShowTutorial] = useState(false);
    const [brushSize, setBrushSize] = useState(CONFIG.BRUSH.DEFAULT_SIZE);
    const [showSkeleton, setShowSkeleton] = useState(true);

    // Store previous tip positions for each finger to allow multi-touch drawing
    // Structure: { [handIndex]: { [fingerIndex]: {x, y} } }
    const prevTipsRef = useRef({});

    // Custom hook for drawing canvas
    const { initializeCanvas, drawLine, clearCanvas, updateBrushSize } =
        useDrawingCanvas(drawingCanvasRef, brushSize);

    // Callback para procesar resultados de MediaPipe
    const onResults = useCallback((results) => {
        const videoElement = videoRef.current;
        const canvasElement = canvasRef.current;
        const drawingCanvasElement = drawingCanvasRef.current;

        if (!videoElement || !canvasElement || !drawingCanvasElement) return;

        const canvasCtx = canvasElement.getContext('2d');

        // Set canvas sizes
        canvasElement.width = videoElement.videoWidth;
        canvasElement.height = videoElement.videoHeight;

        // Initialize drawing canvas if size changed
        if (drawingCanvasElement.width !== videoElement.videoWidth) {
            initializeCanvas(videoElement.videoWidth, videoElement.videoHeight);
        }

        canvasCtx.save();
        canvasCtx.clearRect(0, 0, canvasElement.width, canvasElement.height);

        let activeHandFound = false;
        let currentDepth = 0;

        // Reset prevTips if no hands found to break lines
        if (!results.multiHandLandmarks || results.multiHandLandmarks.length === 0) {
            prevTipsRef.current = {};
        }

        if (results.multiHandLandmarks) {
            const currentFrameTips = {}; // Store tips found in this frame

            for (let handIndex = 0; handIndex < results.multiHandLandmarks.length; handIndex++) {
                const landmarks = results.multiHandLandmarks[handIndex];
                const handedness = results.multiHandedness[handIndex].label;

                // Draw skeleton (if enabled)
                if (showSkeleton) {
                    drawConnectors(canvasCtx, landmarks, HAND_CONNECTIONS, DRAWING_STYLES.SKELETON);
                    drawLandmarks(canvasCtx, landmarks, DRAWING_STYLES.LANDMARKS);
                }

                // Calculate depth
                const handDepth = calculateDepth(landmarks);

                // Check depth threshold (simplified: < threshold)
                const canDraw = handDepth < CONFIG.DEPTH.THRESHOLD;

                if (canDraw) {
                    // Get raised fingers
                    const raisedIndices = getRaisedFingers(landmarks, handedness);

                    // Solo activar dibujo si hay dedos levantados
                    if (raisedIndices.length > 0) {
                        activeHandFound = true;
                        currentDepth = handDepth;

                        if (!currentFrameTips[handIndex]) {
                            currentFrameTips[handIndex] = {};
                        }

                        raisedIndices.forEach(fingerIdx => {
                            // Map finger index to landmark index
                            const tipLandmarkIdx = FINGER_TO_TIP_INDEX[fingerIdx];
                            const tip = landmarks[tipLandmarkIdx];

                            const x = tip.x * drawingCanvasElement.width;
                            const y = tip.y * drawingCanvasElement.height;

                            // Check if we had a previous point for this specific finger on this hand
                            const previousTip = prevTipsRef.current[handIndex]?.[fingerIdx];

                            if (previousTip) {
                                drawLine(previousTip.x, previousTip.y, x, y);
                            }

                            // Store for next frame
                            currentFrameTips[handIndex][fingerIdx] = { x, y };
                        });
                    }
                }

                // Update UI with the depth of the first hand found or the drawing hand
                if (handIndex === 0 || activeHandFound) {
                    if (!activeHandFound) {
                        currentDepth = handDepth;
                    }
                    if (canDraw) {
                        currentDepth = handDepth;
                    }
                }
            }
            // Update refs with current frame's tips
            prevTipsRef.current = currentFrameTips;
        }

        setIsDrawing(activeHandFound);
        setDepth(currentDepth);
        canvasCtx.restore();
    }, [initializeCanvas, drawLine, showSkeleton]);

    // Custom hook for hand tracking
    const { isLoading, error } = useHandTracking(videoRef, onResults);

    // Update brush size in drawing canvas
    useEffect(() => {
        updateBrushSize(brushSize);
    }, [brushSize, updateBrushSize]);

    // Tutorial logic
    useEffect(() => {
        if (CONFIG.UI.SHOW_TUTORIAL_ON_START) {
            const tutorialSeen = localStorage.getItem('hand-tracker-tutorial-seen');
            if (!tutorialSeen && !isLoading && !error) {
                const timer = setTimeout(() => {
                    setShowTutorial(true);
                }, CONFIG.UI.TUTORIAL_DELAY_MS);
                return () => clearTimeout(timer);
            }
        }
    }, [isLoading, error]);

    // Fullscreen listener
    useEffect(() => {
        const handleFullscreenChange = () => {
            setIsFullscreen(!!document.fullscreenElement);
        };
        document.addEventListener('fullscreenchange', handleFullscreenChange);

        return () => {
            document.removeEventListener('fullscreenchange', handleFullscreenChange);
        };
    }, []);

    const toggleFullscreen = () => {
        if (!document.fullscreenElement) {
            document.documentElement.requestFullscreen();
        } else {
            if (document.exitFullscreen) {
                document.exitFullscreen();
            }
        }
    };

    const handleClearCanvas = () => {
        clearCanvas();
    };

    const handleCloseTutorial = () => {
        setShowTutorial(false);
    };

    const handleToggleSkeleton = () => {
        setShowSkeleton(prev => !prev);
    };

    return (
        <div className="canvas-container">
            {/* Loading screen */}
            {isLoading && (
                <div className="loading-screen">
                    <div className="loader"></div>
                    <p className="loading-text">{CONFIG.MESSAGES.LOADING}</p>
                </div>
            )}

            {/* Error screen */}
            {error && (
                <div className="error-screen">
                    <div className="error-content">
                        <h2>⚠️ Error</h2>
                        <p>{error}</p>
                        <button
                            className="btn-primary"
                            onClick={() => window.location.reload()}
                        >
                            🔄 Reintentar
                        </button>
                    </div>
                </div>
            )}

            {/* Video feed */}
            <video
                ref={videoRef}
                className="video-feed"
                playsInline
                muted
                aria-label="Video de cámara web"
            />

            {/* Persistent Drawing Layer */}
            <canvas
                ref={drawingCanvasRef}
                className="drawing-canvas"
                aria-label="Canvas de dibujo"
            />

            {/* Skeleton Overlay */}
            <canvas
                ref={canvasRef}
                className="output-canvas"
                aria-label="Overlay de esqueleto de manos"
            />

            {/* Tutorial */}
            {showTutorial && <Tutorial onClose={handleCloseTutorial} />}

            {/* UI Controls - Only show when not loading and no error */}
            {!isLoading && !error && !isFullscreen && (
                <>
                    <button
                        className="fullscreen-btn"
                        onClick={toggleFullscreen}
                        aria-label="Activar pantalla completa"
                        title="Pantalla completa"
                    >
                        ⛶
                    </button>

                    <div className="ui-overlay">
                        <div className="depth-meter">
                            <span className="label">Profundidad</span>
                            <div className="bar-container">
                                <div
                                    className="bar-fill"
                                    style={{ width: `${Math.min(100, Math.max(0, depth))}%` }}
                                    role="progressbar"
                                    aria-valuenow={depth}
                                    aria-valuemin="0"
                                    aria-valuemax="100"
                                ></div>
                            </div>
                            <span className="value">{depth}</span>
                        </div>

                        <div
                            className={`status-indicator ${isDrawing ? 'active' : ''}`}
                            role="status"
                            aria-live="polite"
                        >
                            {isDrawing ? CONFIG.MESSAGES.DRAWING_ACTIVE : CONFIG.MESSAGES.MOVE_CLOSER}
                        </div>
                    </div>

                    <Controls
                        onClear={handleClearCanvas}
                        brushSize={brushSize}
                        onBrushSizeChange={setBrushSize}
                        showSkeleton={showSkeleton}
                        onToggleSkeleton={handleToggleSkeleton}
                    />
                </>
            )}

            {/* Privacy notice */}
            {!isLoading && !error && !isFullscreen && (
                <div className="privacy-notice">
                    {CONFIG.MESSAGES.PRIVACY_NOTICE}
                </div>
            )}
        </div>
    );
};

export default HandTracker;
