# Micro-Gestor de Recursos

Demo práctica de CI/CD para Arquitectura de Software.

## Objetivo

Construir una API pequeña que gestione:

- Proyectos.
- Colaboradores.
- Asignación de colaboradores a proyectos.
- Regla de negocio: un proyecto no puede tener más de 5 colaboradores.

La idea es que GitHub Actions ejecute pruebas automáticamente cuando se haga `push`.
Si alguien rompe la regla de negocio, el pipeline falla.

## Stack

- Node.js
- Express
- PostgreSQL
- Docker
- Docker Compose
- Jest
- GitHub Actions

## Ejecutar localmente sin Docker

```bash
npm install
cp .env.example .env
npm run dev
```

## Ejecutar con Docker

```bash
docker compose up --build
```

La API queda disponible en:

```bash
http://localhost:3000
```

## Probar health check

```bash
GET http://localhost:3000/health
```

## Endpoints principales

### Crear proyecto

```http
POST /api/projects
Content-Type: application/json

{
  "name": "Sistema de Votación",
  "description": "Proyecto demo para CI/CD"
}
```

### Listar proyectos

```http
GET /api/projects
```

### Eliminar proyecto

```http
DELETE /api/projects/1
```

### Asignar colaborador

```http
POST /api/collaborators
Content-Type: application/json

{
  "projectId": 1,
  "name": "Diego Martínez",
  "email": "diego@mail.com",
  "role": "Backend Developer"
}
```

### Listar colaboradores de un proyecto

```http
GET /api/collaborators/project/1
```

### Eliminar colaborador

```http
DELETE /api/collaborators/1
```

## Ejecutar pruebas

```bash
npm test
```

## Demostración recomendada en clase

1. Mostrar la API corriendo con Docker.
2. Crear un proyecto.
3. Asignar 5 colaboradores.
4. Intentar asignar un sexto colaborador.
5. Mostrar que la API responde con error.
6. Hacer `push` a GitHub.
7. Mostrar que GitHub Actions ejecuta las pruebas y construye la imagen Docker.

## Comando para subir a GitHub

```bash
git init
git add .
git commit -m "Demo inicial Micro-Gestor CI/CD"
git branch -M main
git remote add origin URL_DEL_REPOSITORIO
git push -u origin main
```
