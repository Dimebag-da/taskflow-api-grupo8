# TaskFlow API - Grupo 8

**API REST completa de Gestión de Tareas** desplegada en **Koyeb**.

## Tecnologías
- Node.js + Express
- Prisma ORM
- PostgreSQL
- JWT Authentication
- Zod (validaciones)

## Funcionalidades
- Registro y Login de usuarios
- CRUD completo de tareas
- Autenticación con JWT
- Filtrado por estado

## Despliegue
**URL en producción**: `https://taskflow-api-grupo8.koyeb.app` (cámbialo con tu URL)

## Instalación Local
```bash
git clone <tu-repo>
cd taskflow-api
npm install
cp .env.example .env
npx prisma generate
npm run dev