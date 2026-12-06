# The Project

## Description

- The backend is a web server, built with [Nest](https://github.com/nestjs/nest) framework and TypeScript.
- The frontend is a SPA written in React.

### Production

- In production frontend is served by a backend server at `GET /`.
- Both are accessible with the same URL.
- Backend is accessed by `/api`.

### Development

- To get best of using VITE in dev mode, both apps are run as separate apps.
- The idea is:
  - Open the app at the frontend URL.
  - Backend is not serving SPA.
  - Backend is accessed by `/api` from both URLs - VITE proxies `/api` to the backend.

## Project structure

```
the_project/
├── apps/
│   ├── server/         NestJS backend
│   └── client/         React SPA (Vite)
├── manifests/          Kubernetes manifests
├── Dockerfile
└── package.json
```

## Configuration

Environment variables can be set in `.env` files. Each app reads the files from its own folder. Example env files are provided in apps folders.

| Variable        | Folder        | Default                 | Description                                                                           |
| --------------- | ------------- | ----------------------- | ------------------------------------------------------------------------------------- |
| `NODE_ENV`      | `apps/server` | -                       | When set to `production`, the backend serves the SPA.                                 |
| `PORT`          | `apps/server` | `3000`                  | Port of the Nest server.                                                              |
| `API_PROXY_URL` | `apps/client` | `http://localhost:3000` | Development only. Vite proxies `/api` requests - It should point to the Nest backend. |
| `VITE_PORT`     | `apps/client` | `5173`                  | Development only. Port of the React Development server.                               |

## Project setup

```bash
npm install
```

## Compile and run the project

```bash
# development
npm run dev

# development backend
npm run dev:server

# development frontend
npm run dev:client

# build both
npm run build
```

## Docker

Dockerfile in the_project root folder builds both apps and sets `NODE_ENV=production`. Apps should be kept in the same position relative to each other, so NestJS can find and serve the SPA.

```bash
docker build -t sdzol/todo-app:1.5.1 .
docker run -p 3000:3000 sdzol/todo-app:1.5.1
docker push sdzol/todo-app:1.5.1
```

## Kubernetes (k3d)

`manifests/deployment.yaml` sets `PORT=8080`.

```bash
kubectl create deployment todo-dep --image=sdzol/todo-app:1.5.1
kubectl apply -f manifests/deployment.yaml
kubectl logs deployment/todo-dep
# [Nest] 46306  - 12/04/2026, 4:18:43 PM     LOG [Bootstrap] Server started in port 8080
kubectl port-forward deployments/todo-dep 8080:8080
```
