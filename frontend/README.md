# Trivia App — Frontend

Aplicación de una sola página para la plataforma educativa. Está construida con React 18, TypeScript y Vite, y usa Tailwind CSS para los estilos. `vite-plugin-pwa` genera el manifiesto y el service worker para instalación como aplicación web progresiva.

La guía de configuración del sistema completo está en el [README de la raíz](../README.md).

## Desarrollo

```bash
npm install
npm run dev
```

Abre `http://localhost:5173`. El proxy de Vite reenvía `/api` a `http://localhost:3000`. La API espera rutas con prefijo `/api/v1`.

Para usar otro origen de API, crea `frontend/.env.local`:

```dotenv
VITE_API_URL=https://api.ejemplo.com
```

El cliente agrega `/api/v1` a este origen. Si no se define, usa el mismo origen y el proxy de desarrollo.

## Compilar y previsualizar

```bash
npm run build
npm run preview
```

La salida de producción queda en `dist/`. `npm run build` ejecuta primero el chequeo/compilación de TypeScript y luego Vite.

## Organización del código

- `src/App.tsx`: composición general y navegación entre vistas.
- `src/pages/`: inicio, lecciones, cuestionarios, reproducción de quiz y progreso.
- `src/components/`: navegación y modal de autenticación.
- `src/context/AuthContext.tsx`: estado de autenticación compartido.
- `src/services/api.ts`: cliente HTTP, token y llamadas a la API.
- `src/services/fallbackData.ts`: contenido local alternativo para algunas vistas cuando la API no responde.
- `src/types/`: tipos usados por las vistas y servicios.
- `vite.config.ts`: servidor local, proxy de API y configuración PWA.

La interfaz ofrece exploración de áreas, lectura de lecciones, envío de cuestionarios y consulta del progreso. El token se guarda en `localStorage` bajo la clave `trivia_token`. El modo de acceso de demostración del cliente no genera credenciales válidas en el backend.

## Scripts

| Comando | Acción |
|---|---|
| `npm run dev` | Servidor Vite de desarrollo |
| `npm run build` | Compilación para producción |
| `npm run preview` | Previsualización local de `dist/` |
