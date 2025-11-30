import React from 'react';
import CONFIG from '../config';

/**
 * Componente de Controles para el usuario
 * Permite ajustar configuraciones del canvas y la aplicación
 */
const Controls = ({
    onClear,
    brushSize,
    onBrushSizeChange,
    showSkeleton,
    onToggleSkeleton
}) => {
    return (
        <div className="controls-panel">
            <div className="control-group">
                <button
                    className="control-btn clear-btn"
                    onClick={onClear}
                    aria-label="Limpiar canvas"
                    title="Limpiar todo el dibujo"
                >
                    🗑️ Limpiar
                </button>
            </div>

            <div className="control-group">
                <label htmlFor="brush-size" className="control-label">
                    ✏️ Pincel: {brushSize}px
                </label>
                <input
                    id="brush-size"
                    type="range"
                    min={CONFIG.BRUSH.MIN_SIZE}
                    max={CONFIG.BRUSH.MAX_SIZE}
                    value={brushSize}
                    onChange={(e) => onBrushSizeChange(Number(e.target.value))}
                    className="brush-slider"
                    aria-label="Tamaño del pincel"
                />
            </div>

            <div className="control-group">
                <button
                    className={`control-btn toggle-btn ${showSkeleton ? 'active' : ''}`}
                    onClick={onToggleSkeleton}
                    aria-label="Mostrar/ocultar esqueleto de manos"
                    aria-pressed={showSkeleton}
                    title="Toggle esqueleto de manos"
                >
                    🦴 {showSkeleton ? 'Ocultar' : 'Mostrar'} Esqueleto
                </button>
            </div>
        </div>
    );
};

export default Controls;
