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
│   ├── deployment.yaml
│   └── service.yaml
├── Dockerfile
└── package.json
```

## Configuration

Environment variables can be set in `.env` files. Each app reads the files from its own folder. Example env files are provided in apps folders.

| Variable           | Folder         | Default                        | Description                                                                                 |
| ------------------ | -------------- | ------------------------------ | ------------------------------------------------------------------------------------------- |
| `NODE_ENV`         | `apps/server`  | -                              | When set to `production`, the backend serves the SPA.                                       |
| `PORT`             | `apps/server`  | `3000`                         | Port of the Nest server.                                                                    |
| `CORS_ORIGIN`      | `apps/backend` | `http://localhost:5173`        | Comma-separated list of origins allowed to call the todo backend.                           |
| `API_PROXY_URL`    | `apps/client`  | `http://localhost:3000`        | Development only. Vite proxies `/api` requests - It should point to the Nest backend.       |
| `VITE_BACKEND_URL` | `apps/client`  | `http://localhost:3001`        | URL of the todo backend, as seen by the browser. Set at build time (Docker build argument). |
| `VITE_PORT`        | `apps/client`  | `5173`                         | Development only. Port of the React Development server.                                     |
| `IMAGE_DIR`        | `apps/server`  | `join(process.cwd(), 'files')` | Directory where image will be saved.                                                        |
| `CACHE_TTL`        | `apps/server`  | `60000`                        | Cached image TTL                                                                            |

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
docker build -t sdzol/todo-app:1.12 .
docker run -p 3000:3000 sdzol/todo-app:1.12
docker push sdzol/todo-app:1.12
```

## K3d setup/deploy

To set up the app for this exercise, use the scripts that are located in the root directory of this repository.
[Read more about the scripts here.](/infrastructure/README.md)

```bash
./deploy.sh
./setup.sh
```

Now visit http://localhost:8081 and the todo frontend should be visible
