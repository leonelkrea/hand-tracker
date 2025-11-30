import React from 'react';
import CONFIG from '../config';

/**
 * Componente de Tutorial inicial
 * Muestra instrucciones de uso al usuario
 */
const Tutorial = ({ onClose }) => {
    const handleDontShowAgain = () => {
        localStorage.setItem('hand-tracker-tutorial-seen', 'true');
        onClose();
    };

    return (
        <div className="tutorial-overlay">
            <div className="tutorial-content">
                <h2>✋ Bienvenido a Hand Tracker</h2>

                <div className="tutorial-section">
                    <h3>🎯 ¿Cómo funciona?</h3>
                    <p>Usa tus manos para "raspar" el overlay negro y revelar el video de fondo.</p>
                </div>

                <div className="tutorial-section">
                    <h3>🖐️ Gestos</h3>
                    <ul>
                        <li><strong>Levanta cualquier dedo</strong> para dibujar</li>
                        <li><strong>Múltiples dedos</strong> = múltiples trazos simultáneos</li>
                        <li><strong>Acércate a la cámara</strong> (profundidad &lt; 70) para activar el dibujo</li>
                    </ul>
                </div>

                <div className="tutorial-section">
                    <h3>🎮 Controles</h3>
                    <ul>
                        <li><strong>Botón Limpiar</strong>: Resetea el canvas</li>
                        <li><strong>Tamaño de pincel</strong>: Ajusta el grosor del trazo</li>
                        <li><strong>Pantalla completa</strong>: Modo inmersivo</li>
                    </ul>
                </div>

                <div className="tutorial-privacy">
                    {CONFIG.MESSAGES.PRIVACY_NOTICE}
                </div>

                <div className="tutorial-actions">
                    <button className="btn-primary" onClick={onClose}>
                        ¡Empezar!
                    </button>
                    <button className="btn-secondary" onClick={handleDontShowAgain}>
                        No mostrar de nuevo
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Tutorial;
