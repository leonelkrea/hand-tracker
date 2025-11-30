# 🖐️ Hand Tracker Scratch-Off

Una aplicación interactiva de realidad aumentada que permite "raspar" una superficie digital utilizando gestos de manos detectados por cámara web. Construido con **React**, **Vite** y **MediaPipe Hands**.

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react)
![Vite](https://img.shields.io/badge/Vite-6.0-646CFF?logo=vite)

## ✨ Características

- **Rastreo de manos en tiempo real**: Detección precisa de múltiples manos y dedos.
- **Efecto Scratch-Off**: Usa tus dedos como pinceles para borrar una capa negra y revelar el video.
- **Detección de profundidad**: El dibujo solo se activa cuando te acercas a la cámara (simulando tocar una superficie).
- **Multi-táctil**: Soporte para dibujar con múltiples dedos simultáneamente.
- **Interfaz inmersiva**: Diseño moderno con efectos glassmorphism y animaciones.
- **Privacidad primero**: Todo el procesamiento se realiza localmente en tu navegador.

## 🚀 Comenzando

### Requisitos previos

- Node.js (v16 o superior)
- Navegador web moderno con soporte para WebGL y acceso a cámara
- Cámara web funcional

### Instalación

1. Clona el repositorio:
   ```bash
   git clone <url-del-repo>
   cd hand-tracker
   ```

2. Instala las dependencias:
   ```bash
   npm install
   ```

3. Inicia el servidor de desarrollo:
   ```bash
   npm run dev
   ```

4. Abre tu navegador en `http://localhost:5173`

## 🎮 Guía de Uso

1. **Permite el acceso a la cámara** cuando el navegador lo solicite.
2. **Posiciónate**: Aléjate un poco de la cámara para que detecte tus manos.
3. **Activar dibujo**:
   - Acércate a la cámara hasta que el indicador diga **"DIBUJANDO"** (Profundidad < 70).
   - Levanta cualquier dedo para empezar a "raspar".
4. **Controles**:
   - 🗑️ **Limpiar**: Restaura la capa negra completa.
   - ✏️ **Pincel**: Ajusta el grosor del trazo con el deslizador.
   - 🦴 **Esqueleto**: Muestra/oculta las líneas de detección de manos.
   - ⛶ **Pantalla completa**: Para una experiencia más inmersiva.

## 🛠️ Configuración

Puedes ajustar los parámetros de la aplicación en `src/config.js`:

```javascript
export const CONFIG = {
  DEPTH: {
    THRESHOLD: 70, // Sensibilidad de profundidad
  },
  BRUSH: {
    DEFAULT_SIZE: 25, // Tamaño inicial del pincel
  },
  // ... más configuraciones
};
```

## 🏗️ Tecnologías

- **[React](https://react.dev/)**: Biblioteca de UI.
- **[MediaPipe Hands](https://developers.google.com/mediapipe/solutions/vision/hand_landmarker)**: Machine Learning para detección de manos.
- **[Vite](https://vitejs.dev/)**: Build tool y servidor de desarrollo.

## 🔒 Privacidad

Esta aplicación procesa el feed de video **exclusivamente en tu dispositivo**. Ninguna imagen o video es enviado a servidores externos.

## 📄 Licencia

Este proyecto está bajo la Licencia MIT.
