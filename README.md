# Posts

Aplicación para listar, crear, filtrar y eliminar posts.

| Carpeta | Qué contiene |
|---|---|
| `server/` | API REST: Node, Express 5, Prisma 7 y PostgreSQL |
| `challenge-client/` | Web: React 19, Redux Toolkit, Vite 8 y Tailwind 4 |
| `compose.yaml` | Base de datos PostgreSQL para desarrollo |

## Requisitos

- Node.js 22.12 o superior (o 24).
- Docker, abierto y en ejecución.
- Puertos libres: `5173` (web), `3100` (API) y `5433` (base de datos).

## Ejecutar Challenge

Todos los comandos se ejecutan desde la raíz del proyecto.

### 1. Crear los archivos de entorno

Este paso va **antes** de instalar: sin `server/.env`, la instalación del servidor falla.

```bash
cp server/.env.example server/.env
cp challenge-client/.env.example challenge-client/.env
```

Funciona en PowerShell y en bash. Las plantillas ya traen los valores para desarrollo local.

### 2. Instalar las dependencias

```bash
npm run install:all
```

### 3. Cargar datos de ejemplo

```bash
npm run seed
```

### 4. Levantar el proyecto

```bash
npm run dev
```

| Servicio | Dirección |
|---|---|
| Web | http://localhost:5173 |
| API | http://localhost:3100/api/posts |

## Variables de entorno

| Archivo | Variable | Para qué sirve |
|---|---|---|
| `server/.env` | `PORT` | Puerto de la API |
| `server/.env` | `DATABASE_URL` | Conexión a PostgreSQL |
| `server/.env` | `CORS_ORIGINS` | Direcciones desde las que se acepta la web, separadas por comas |
| `challenge-client/.env` | `VITE_API_URL` | Dirección de la API |

El puerto de `VITE_API_URL` tiene que ser el mismo que `PORT`.

## Comandos

| Comando | Qué hace |
|---|---|
| `npm run dev` | Base de datos, migraciones, API y web. La API no se recarga al editar su código: hay que volver a lanzar el comando |
| `npm run db:up` | Levanta solo la base de datos |
| `npm run db:down` | Detiene la base de datos y conserva los datos |
| `npm run db:reset` | Elimina la base de datos **con todos sus datos** |
| `npm run seed` | Reemplaza los posts por los de ejemplo |
| `npm --prefix server run dev` | Solo la API, con recarga al editar (la base tiene que estar levantada y migrada) |
