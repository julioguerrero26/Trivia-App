# Trivia App — Backend

Backend para la **Plataforma Web Educativa Cultural con Ludificación**, desarrollado con NestJS + TypeScript + PostgreSQL + Prisma ORM.

## Stack Tecnológico

| Capa | Tecnología |
|------|-----------|
| Framework | NestJS 10 |
| Lenguaje | TypeScript |
| Base de datos | PostgreSQL 16 |
| ORM | Prisma 5 |
| Autenticación | JWT + Passport |
| Control de acceso | RBAC (3 roles) |
| Documentación | Swagger / OpenAPI |
| Contenedores | Docker + Docker Compose |

## Estructura del Proyecto

```
backend/
├── prisma/
│   ├── schema.prisma          # Modelos de base de datos
│   └── seed.ts                # Datos iniciales
├── src/
│   ├── main.ts                # Punto de entrada
│   ├── app.module.ts          # Módulo raíz
│   ├── prisma/                # Servicio de Prisma (global)
│   ├── common/
│   │   ├── decorators/        # @Public, @CurrentUser, @Roles
│   │   ├── guards/            # JwtAuthGuard, RolesGuard
│   │   └── filters/           # AllExceptionsFilter
│   ├── auth/                  # Registro, login, JWT, estrategias
│   ├── users/                 # Gestión de usuarios (CRUD)
│   ├── categories/            # Categorías culturales
│   ├── lessons/               # Lecciones/contenido cultural
│   ├── activities/            # Actividades educativas
│   ├── quizzes/               # Cuestionarios + evaluación
│   ├── questions/             # Preguntas y opciones de respuesta
│   ├── results/               # Resultados e historial
│   ├── progress/              # Progreso, puntos, niveles, racha
│   └── badges/                # Insignias y recompensas
├── .env.example               # Variables de entorno requeridas
├── Dockerfile
└── package.json
```

## Roles de Usuario

| Rol | Permisos |
|-----|---------|
| `alumno` | Consultar contenido, realizar actividades, responder quizzes, ver sus resultados y progreso |
| `maestro` | Todo lo anterior + crear/gestionar sus propios cuestionarios, ver resultados de alumnos |
| `administrador` | Acceso total: gestionar usuarios, categorías, lecciones, actividades, quizzes, insignias |

## Instalación y Configuración

### 1. Prerrequisitos

- Node.js 20+
- PostgreSQL 16+ (o Docker)
- npm 10+

### 2. Instalar dependencias

```bash
cd backend
npm install
```

### 3. Configurar variables de entorno

```bash
cp .env.example .env
# Edita .env con tus credenciales reales
```

### 4. Iniciar base de datos con Docker (recomendado)

```bash
# Desde la raíz del proyecto
docker compose up postgres -d
```

### 5. Ejecutar migraciones y seed

```bash
cd backend
npx prisma migrate dev --name init
npm run prisma:seed
```

### 6. Iniciar el servidor en desarrollo

```bash
npm run start:dev
```

El servidor estará en: `http://localhost:3000`

Documentación Swagger: `http://localhost:3000/api/docs`

## Endpoints Principales

### Autenticación
| Método | Ruta | Descripción | Acceso |
|--------|------|-------------|--------|
| POST | `/api/v1/auth/register` | Registrar nuevo alumno | Público |
| POST | `/api/v1/auth/login` | Iniciar sesión (devuelve JWT) | Público |
| GET | `/api/v1/auth/profile` | Ver perfil propio | 🔒 Autenticado |

### Categorías Culturales
| Método | Ruta | Descripción | Acceso |
|--------|------|-------------|--------|
| GET | `/api/v1/categories` | Listar todas las categorías | Público |
| GET | `/api/v1/categories/:id` | Ver categoría con lecciones y quizzes | Público |
| POST | `/api/v1/categories` | Crear categoría | 🔒 Admin |
| PATCH | `/api/v1/categories/:id` | Actualizar | 🔒 Admin |
| DELETE | `/api/v1/categories/:id` | Eliminar | 🔒 Admin |

### Lecciones
| Método | Ruta | Descripción | Acceso |
|--------|------|-------------|--------|
| GET | `/api/v1/lessons` | Listar lecciones (filtros: área, dificultad) | Público |
| GET | `/api/v1/lessons/:id` | Ver lección completa | Público |
| POST | `/api/v1/lessons/:id/read` | Marcar como leída (+5 pts) | 🔒 Alumno |
| POST | `/api/v1/lessons` | Crear lección | 🔒 Admin |

### Cuestionarios (Quizzes)
| Método | Ruta | Descripción | Acceso |
|--------|------|-------------|--------|
| GET | `/api/v1/quizzes` | Listar quizzes publicados | Público |
| GET | `/api/v1/quizzes/:id` | Ver quiz con preguntas (sin respuestas) | Público |
| POST | `/api/v1/quizzes/:id/submit` | Enviar respuestas y obtener resultado | 🔒 Alumno |
| POST | `/api/v1/quizzes` | Crear quiz | 🔒 Admin/Maestro |
| GET | `/api/v1/quizzes/:id/admin` | Ver quiz con respuestas correctas | 🔒 Admin/Maestro |

### Resultados
| Método | Ruta | Descripción | Acceso |
|--------|------|-------------|--------|
| GET | `/api/v1/results/my` | Mi historial de resultados | 🔒 Autenticado |
| GET | `/api/v1/results/:id` | Ver resultado detallado | 🔒 Propietario o Admin |
| GET | `/api/v1/results` | Todos los resultados | 🔒 Admin/Maestro |
| GET | `/api/v1/results/quiz/:id/stats` | Estadísticas de un quiz | 🔒 Admin/Maestro |

### Progreso y Gamificación
| Método | Ruta | Descripción | Acceso |
|--------|------|-------------|--------|
| GET | `/api/v1/progress/my` | Mi progreso, nivel, puntos e insignias | 🔒 Autenticado |
| GET | `/api/v1/progress/leaderboard` | Ranking de usuarios | 🔒 Autenticado |
| GET | `/api/v1/badges` | Listar todas las insignias | Público |
| GET | `/api/v1/badges/my/badges` | Mis insignias ganadas | 🔒 Autenticado |

## Credenciales del Seed

Después de ejecutar `npm run prisma:seed`:

| Rol | Email | Contraseña |
|-----|-------|-----------|
| Administrador | admin@triviaapp.com | Admin1234! |
| Maestro | maestro@triviaapp.com | Admin1234! |
| Alumno | alumno@triviaapp.com | Admin1234! |

## Scripts Disponibles

```bash
npm run start:dev      # Desarrollo con hot-reload
npm run build          # Compilar para producción
npm run start:prod     # Iniciar versión compilada
npm run prisma:migrate # Ejecutar migraciones
npm run prisma:seed    # Cargar datos iniciales
npm run prisma:studio  # Abrir Prisma Studio (GUI de BD)
npm run test           # Ejecutar tests
```

## Despliegue con Docker

```bash
# Desde la raíz del proyecto
docker compose up --build
```

## Seguridad

- **JWT**: Tokens firmados con secreto configurable, expiración de 7 días
- **RBAC**: Guards en cada endpoint según rol requerido
- **Contraseñas**: Hash con bcrypt (salt rounds: 10)
- **Validación**: Pipes globales con class-validator + class-transformer
- **Errores**: Filtro global que no expone información técnica sensible
- **CORS**: Configurado para aceptar solo el dominio del frontend

