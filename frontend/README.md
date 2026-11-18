# Trivia App — Frontend (PWA)

Interfaz web progresiva (PWA) para la **Plataforma Educativa Cultural con Ludificación**, desarrollada con **React + Vite + TypeScript + Tailwind CSS + vite-plugin-pwa**.

## Características Implementadas

- **Autenticación completa**: Modal con inicio de sesión, registro de alumnos y accesos rápidos de prueba (Demo Seed: Admin, Maestro, Alumno).
- **Explorador por Áreas Culturales**: Navegación por las 4 áreas del documento (Historia, Tradiciones, Gastronomía y Arte).
- **Lector de Lecciones**: Consulta de contenido educativo con opción de *"Marcar como leída (+5 puntos)"* para sumar a la gamificación.
- **Reproductor de Trivias / Cuestionarios**:
  - Preguntas con selección de opciones.
  - Temporizador y progreso visual.
  - Envío automático al backend con cálculo inmediato de puntaje, aciertos, errores, porcentaje de aprobación y bonificación de puntos.
- **Panel de Progreso y Ludificación**:
  - Nivel actual y puntos acumulados.
  - Racha de días consecutivos de estudio.
  - Galería de insignias desbloqueadas.
  - Tabla de clasificación (Leaderboard).
- **PWA (Progressive Web App)**: Service Worker configurado con `vite-plugin-pwa` para funcionamiento e instalación en dispositivos móviles y de escritorio.

## Ejecución en Desarrollo

```bash
cd frontend
npm run dev
```

La aplicación estará disponible en: `http://localhost:5173`
Las peticiones a `/api` se redirigen automáticamente mediante proxy al backend en `http://localhost:3000`.

