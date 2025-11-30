/**
 * Configuración centralizada para Hand Tracker
 * Todos los valores ajustables en un solo lugar para fácil personalización
 */

export const CONFIG = {
  // Detección de profundidad
  DEPTH: {
    THRESHOLD: 70,           // Valor por debajo del cual se activa el dibujo (0-100)
    MAX_DISTANCE: 0.4,       // Distancia máxima de la mano (normalizada)
    MIN_DISTANCE: 0.02,      // Distancia mínima de la mano (normalizada)
  },

  // Configuración del pincel
  BRUSH: {
    DEFAULT_SIZE: 25,        // Tamaño por defecto del pincel
    MIN_SIZE: 10,            // Tamaño mínimo del pincel
    MAX_SIZE: 50,            // Tamaño máximo del pincel
    BLUR_AMOUNT: 10,         // Cantidad de blur en los bordes
    SHADOW_COLOR: 'black',   // Color de la sombra
  },

  // Configuración de la cámara
  CAMERA: {
    WIDTH: 1280,             // Ancho de resolución
    HEIGHT: 720,             // Alto de resolución
  },

  // Configuración de MediaPipe Hands
  MEDIAPIPE: {
    MAX_HANDS: 4,            // Número máximo de manos a detectar
    MODEL_COMPLEXITY: 1,     // Complejidad del modelo (0 = ligero, 1 = completo)
    MIN_DETECTION_CONFIDENCE: 0.5,
    MIN_TRACKING_CONFIDENCE: 0.5,
    CDN_URL: 'https://cdn.jsdelivr.net/npm/@mediapipe/hands/',
  },

  // Configuración de UI
  UI: {
    SHOW_TUTORIAL_ON_START: true,  // Mostrar tutorial al inicio
    TUTORIAL_DELAY_MS: 500,        // Delay antes de mostrar tutorial
    DEPTH_METER_OPACITY: 0.5,      // Opacidad del medidor de profundidad
    CONTROLS_OPACITY: 0.9,         // Opacidad de los controles
  },

  // Mensajes de la aplicación
  MESSAGES: {
    LOADING: 'Cargando cámara...',
    CAMERA_ERROR: 'No se pudo acceder a la cámara. Verifica los permisos.',
    BROWSER_NOT_SUPPORTED: 'Tu navegador no soporta acceso a cámara.',
    MEDIAPIPE_ERROR: 'Error al cargar MediaPipe. Verifica tu conexión.',
    DRAWING_ACTIVE: 'DIBUJANDO',
    MOVE_CLOSER: 'Acércate (<70) para dibujar',
    PRIVACY_NOTICE: '🔒 Tu video se procesa localmente y no se envía a ningún servidor',
  },
};

export default CONFIG;
