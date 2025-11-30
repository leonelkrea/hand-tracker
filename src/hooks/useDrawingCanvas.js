import { useEffect, useRef, useCallback } from 'react';
import CONFIG from '../config';

/**
 * Custom hook para manejar la lógica del canvas de dibujo (scratch-off)
 * @param {React.RefObject} canvasRef - Referencia al canvas de dibujo
 * @param {number} brushSize - Tamaño del pincel (opcional)
 * @returns {Object} Funciones para controlar el canvas
 */
export const useDrawingCanvas = (canvasRef, brushSize = CONFIG.BRUSH.DEFAULT_SIZE) => {
    const contextRef = useRef(null);
    const isInitializedRef = useRef(false);

    const brushSizeRef = useRef(brushSize);

    useEffect(() => {
        brushSizeRef.current = brushSize;
    }, [brushSize]);

    // Inicializar el canvas con máscara negra
    const initializeCanvas = useCallback((width, height) => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        canvas.width = width;
        canvas.height = height;

        // Llenar con negro (la máscara)
        ctx.globalCompositeOperation = 'source-over';
        ctx.fillStyle = 'black';
        ctx.fillRect(0, 0, width, height);

        // Configurar modo de borrado
        ctx.globalCompositeOperation = 'destination-out';
        ctx.strokeStyle = 'rgba(0,0,0,1)';
        ctx.lineWidth = brushSizeRef.current; // Usar ref para evitar dependencia
        ctx.lineCap = 'round';
        ctx.shadowBlur = CONFIG.BRUSH.BLUR_AMOUNT;
        ctx.shadowColor = CONFIG.BRUSH.SHADOW_COLOR;

        contextRef.current = ctx;
        isInitializedRef.current = true;
    }, [canvasRef]);

    // Actualizar el tamaño del pincel
    const updateBrushSize = useCallback((newSize) => {
        const ctx = contextRef.current;
        if (!ctx) return;

        ctx.lineWidth = newSize;
    }, []);

    // Dibujar una línea en el canvas
    const drawLine = useCallback((fromX, fromY, toX, toY) => {
        const ctx = contextRef.current;
        if (!ctx) return;

        ctx.beginPath();
        ctx.moveTo(fromX, fromY);
        ctx.lineTo(toX, toY);
        ctx.stroke();
    }, []);

    // Limpiar el canvas (resetear a máscara negra)
    const clearCanvas = useCallback(() => {
        const canvas = canvasRef.current;
        const ctx = contextRef.current;
        if (!canvas || !ctx) return;

        // Temporalmente cambiar a modo normal para rellenar
        ctx.globalCompositeOperation = 'source-over';
        ctx.fillStyle = 'black';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // Volver a modo de borrado
        ctx.globalCompositeOperation = 'destination-out';
    }, [canvasRef]);

    // Asegurar que el canvas esté inicializado cuando cambia el tamaño
    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        // Observer para detectar cambios de tamaño
        const resizeObserver = new ResizeObserver(() => {
            if (!isInitializedRef.current && canvas.width > 0) {
                initializeCanvas(canvas.width, canvas.height);
            }
        });

        resizeObserver.observe(canvas);

        return () => {
            resizeObserver.disconnect();
        };
    }, [canvasRef, initializeCanvas]);

    return {
        initializeCanvas,
        updateBrushSize,
        drawLine,
        clearCanvas,
    };
};

export default useDrawingCanvas;
