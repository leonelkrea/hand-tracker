/**
 * Constantes para MediaPipe Hand Tracking
 * Indices de landmarks y configuraciones fijas
 */

// Índices de landmarks de MediaPipe Hands (21 puntos por mano)
export const LANDMARK_INDICES = {
    WRIST: 0,

    // Pulgar (Thumb)
    THUMB_CMC: 1,
    THUMB_MCP: 2,
    THUMB_IP: 3,
    THUMB_TIP: 4,

    // Índice (Index)
    INDEX_MCP: 5,
    INDEX_PIP: 6,
    INDEX_DIP: 7,
    INDEX_TIP: 8,

    // Medio (Middle)
    MIDDLE_MCP: 9,
    MIDDLE_PIP: 10,
    MIDDLE_DIP: 11,
    MIDDLE_TIP: 12,

    // Anular (Ring)
    RING_MCP: 13,
    RING_PIP: 14,
    RING_DIP: 15,
    RING_TIP: 16,

    // Meñique (Pinky)
    PINKY_MCP: 17,
    PINKY_PIP: 18,
    PINKY_DIP: 19,
    PINKY_TIP: 20,
};

// Mapeo de dedos a sus índices de tip y PIP
export const FINGER_TIPS = [4, 8, 12, 16, 20];
export const FINGER_PIPS = [3, 6, 10, 14, 18];

// Nombres de dedos para debugging y UI
export const FINGER_NAMES = {
    0: 'Pulgar',
    1: 'Índice',
    2: 'Medio',
    3: 'Anular',
    4: 'Meñique',
};

// Mapeo de índice de dedo a índice de landmark tip
export const FINGER_TO_TIP_INDEX = {
    0: LANDMARK_INDICES.THUMB_TIP,
    1: LANDMARK_INDICES.INDEX_TIP,
    2: LANDMARK_INDICES.MIDDLE_TIP,
    3: LANDMARK_INDICES.RING_TIP,
    4: LANDMARK_INDICES.PINKY_TIP,
};

// Estilos de drawing para MediaPipe
export const DRAWING_STYLES = {
    SKELETON: {
        color: '#00f2ff',
        lineWidth: 2,
    },
    LANDMARKS: {
        color: '#bd00ff',
        lineWidth: 1,
        radius: 3,
    },
};

export default {
    LANDMARK_INDICES,
    FINGER_TIPS,
    FINGER_PIPS,
    FINGER_NAMES,
    FINGER_TO_TIP_INDEX,
    DRAWING_STYLES,
};
