# Trivia App

Plataforma web educativa de cultura general con cuestionarios, lecciones y funciones de ludificación. El repositorio contiene una aplicación React (PWA), una API REST NestJS y una base PostgreSQL gestionada con Prisma.

## Contenido

- [Arquitectura](#arquitectura)
- [Requisitos](#requisitos)
- [Configuración local](#configuración-local)
- [Ejecución con Docker](#ejecución-con-docker)
- [Funciones y roles](#funciones-y-roles)
- [API](#api)
- [Modelo de datos](#modelo-de-datos)
- [Estructura del repositorio](#estructura-del-repositorio)
- [Despliegue](#despliegue)
- [Respaldos](#respaldos)

## Arquitectura

```text
Navegador/PWA (React + Vite) ── HTTP /api/v1 ──> NestJS ── Prisma ──> PostgreSQL
```

El frontend utiliza `localStorage` para conservar el token JWT. En desarrollo, Vite envía las peticiones `/api` a `http://localhost:3000`; el backend habilita CORS para el origen indicado en `FRONTEND_URL`. La API tiene prefijo `/api/v1` y Swagger se publica en `/api/docs`.

## Requisitos

- Node.js 20 o posterior y npm.
- PostgreSQL 16 o Docker con Docker Compose.

## Configuración local

### 1. Base de datos

Desde la raíz del repositorio, inicia PostgreSQL:

```bash
docker compose up postgres -d
```

Este servicio crea `trivia_app` con usuario `postgres` y contraseña `password` para desarrollo local. Para otro entorno, configura credenciales propias.

### 2. Backend

```bash
cd backend
npm install
cp .env.example .env
```

Edita `backend/.env` según tu base de datos. Variables usadas:

| Variable | Uso | Valor local de ejemplo |
|---|---|---|
| `DATABASE_URL` | Conexión PostgreSQL de Prisma | `postgresql://postgres:password@localhost:5432/trivia_app?schema=public` |
| `JWT_SECRET` | Firma de tokens | Define una cadena secreta propia |
| `JWT_EXPIRES_IN` | Duración del token | `7d` |
| `PORT` | Puerto HTTP | `3000` |
| `NODE_ENV` | Entorno | `development` |
| `FRONTEND_URL` | Origen permitido por CORS | `http://localhost:5173` |

Aplica el esquema y carga datos iniciales:

```bash
npx prisma migrate dev --name init
npm run prisma:seed
npm run start:dev
```

La API estará en `http://localhost:3000`; Swagger, en `http://localhost:3000/api/docs`.

### 3. Frontend

En otra terminal:

```bash
cd frontend
npm install
npm run dev
```

Abre `http://localhost:5173`. Para apuntar a una API distinta del proxy local, define `VITE_API_URL` como origen base; el cliente agrega `/api/v1`.

## Ejecución con Docker

Desde la raíz:

```bash
docker compose up --build
```

Compose configura PostgreSQL y el backend; el frontend se ejecuta aparte con Vite o se despliega como servicio web. Para detener los contenedores usa `docker compose down`. Los datos de PostgreSQL permanecen en el volumen `postgres_data`; `docker compose down -v` también lo elimina.

## Funciones y roles

- Explorar categorías, lecciones y cuestionarios publicados.
- Completar quizzes con preguntas, opciones, límite de tiempo opcional y puntaje de aprobación.
- Consultar resultados, puntos, nivel, racha, insignias y tabla de clasificación.
- Roles: `alumno` (aprende y consulta su progreso), `maestro` (además administra sus cuestionarios y consulta resultados según permisos) y `administrador` (gestión administrativa).

El backend aplica autenticación JWT y control de acceso por roles. `@Public` marca las rutas públicas; los guards globales comprueban token y permisos para las demás. DTOs y el `ValidationPipe` global validan entradas. Las reglas exactas de acceso se definen en los controladores y guards.

### Cuentas de demostración

El seed define estas cuentas para desarrollo:

| Rol | Email | Contraseña |
|---|---|---|
| Administrador | `admin@triviaapp.com` | `Admin1234!` |
| Maestro | `maestro@triviaapp.com` | `Admin1234!` |
| Alumno | `alumno@triviaapp.com` | `Admin1234!` |

Son credenciales de demostración; no las reutilices en despliegues reales. El frontend también contiene una ruta de acceso de demo cuando el servicio de autenticación no está disponible; esos tokens simulados no equivalen a sesiones válidas del backend.

## API

Todas las rutas de negocio usan el prefijo `/api/v1`. Envía el token como `Authorization: Bearer <token>` en rutas protegidas. La especificación interactiva de endpoints y esquemas está en Swagger.

| Área | Rutas principales |
|---|---|
| Autenticación | `POST /auth/register`, `POST /auth/login`, `GET /auth/profile` |
| Usuarios | `/users` (consulta y administración), `/users/me` |
| Categorías | `GET /categories`, `/categories/:id`; operaciones de gestión en la misma colección |
| Lecciones | `GET /lessons`, `GET /lessons/:id`, `POST /lessons/:id/read` |
| Actividades | `/activities` (consulta y gestión) |
| Cuestionarios | `GET /quizzes`, `GET /quizzes/:id`, `POST /quizzes/:id/submit`; gestión en `/quizzes` |
| Preguntas | `/questions` y rutas asociadas a quiz/opciones |
| Resultados | `GET /results/my`, `GET /results/:id`, estadísticas por quiz |
| Progreso | `GET /progress/my`, `GET /progress/leaderboard`, `GET /progress/user/:userId` |
| Insignias | `GET /badges`, `GET /badges/my/badges`; gestión en `/badges` |

Los métodos, parámetros, cuerpos y requisitos de autorización vigentes están documentados en Swagger y en los controladores bajo `backend/src/`.

## Modelo de datos

Prisma define estos grupos principales en `backend/prisma/schema.prisma`:

- **User** con rol, estado y relaciones a progreso, resultados y quizzes creados.
- **Category**, **Lesson** y **Activity** para organizar material educativo por área y dificultad.
- **Quiz**, **Question** y **Answer** para cuestionarios, preguntas y opciones.
- **Result** y **UserAnswer** para intentos, puntuación y respuestas dadas.
- **Progress**, **Badge** y **UserBadge** para puntos, nivel, rachas e insignias obtenidas.

Las claves y reglas referenciales están declaradas en el esquema. Los cambios de modelo deben acompañarse de una migración Prisma.

## Estructura del repositorio

```text
.
├── backend/
│   ├── prisma/                 # Esquema y seed de base de datos
│   ├── scripts/                # Respaldo y restauración PostgreSQL
│   └── src/                    # Módulos NestJS, API, guards y servicios
├── frontend/
│   └── src/
│       ├── components/         # Navegación y autenticación
│       ├── context/            # Estado de sesión
│       ├── pages/              # Inicio, lecciones, quizzes y progreso
│       ├── services/           # Cliente HTTP y datos alternativos
│       └── types/              # Tipos compartidos del frontend
├── docker-compose.yml
└── vercel.json                 # Enrutamiento de servicios en Vercel
```

Cada paquete tiene su propio `package.json` y lockfile. Consulta [backend/README.md](backend/README.md) y [frontend/README.md](frontend/README.md) para detalles específicos de cada aplicación.

## Comandos útiles

Backend (`cd backend`):

| Comando | Acción |
|---|---|
| `npm run start:dev` | Servidor de desarrollo con recarga |
| `npm run build` | Genera cliente Prisma y compila NestJS |
| `npm run start:prod` | Inicia el backend compilado |
| `npm run prisma:migrate` | Ejecuta migraciones de desarrollo |
| `npm run prisma:seed` | Inserta datos iniciales |
| `npm run prisma:studio` | Abre Prisma Studio |
| `npm test` | Ejecuta pruebas unitarias Jest |

Frontend (`cd frontend`): `npm run dev` inicia Vite, `npm run build` compila TypeScript y genera la PWA, y `npm run preview` sirve la compilación localmente.

## Despliegue

`vercel.json` define dos servicios, `backend` y `frontend`, y redirige `/api/*` al backend y el resto de rutas al frontend. Configura en el entorno de despliegue `DATABASE_URL`, `JWT_SECRET`, `JWT_EXPIRES_IN`, `PORT`, `NODE_ENV` y `FRONTEND_URL`; para el frontend, `VITE_API_URL` si la API no comparte el mismo origen. Ejecuta migraciones de producción con el flujo de despliegue apropiado (`prisma migrate deploy`) antes de atender tráfico. No publiques secretos ni uses las credenciales de demostración en producción.

## Respaldos

`backend/scripts/backup.sh` genera archivos comprimidos PostgreSQL en `backend/backups` (configurable con `BACKUP_DIR`) y limpia respaldos con más de 30 días. Requiere `pg_dump` y conexión válida. Puede programarse semanalmente con cron. Para restaurar un archivo:

```bash
cd backend
./scripts/restore.sh /ruta/al/respaldo.sql.gz
```

La restauración escribe en la base configurada; verifica el destino antes de ejecutarla.
