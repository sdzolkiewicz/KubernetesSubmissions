# Log output app

## Description

- App that consists of services:
  - generator:
    - generates random string at the start.
    - saves to file this random string every 5 seconds in form: `2026-12-08T17:26:25.284Z: f77a213d-73e0-44c2-b57d-e3969a195874`
    - app created with use of NodeJs and TypeScript.
  - reader:
    - reads the logs from file and serves them with endpoint `GET /status`,
    - app created with use of ExpressJS and TypeScript.
- services share volume

## Endpoints

- `GET /status` - returns status e.g.:

```
2020-03-30T12:15:17.705Z: 8523ecb1-c716-4cb6-a044-b9e83bb98e43
Ping / pongs 0
```

## Project structure

```
├── README.md
├── apps
│   ├── generator               generator service
│   │   ├── Dockerfile
│   │   ├── package.json
│   │   ├── package-lock.json
│   │   ├── server.ts
│   │   └── tsconfig.json
│   └── reader                  reader service
│       ├── Dockerfile
│       ├── src
│       │   ├── app.ts
│       │   ├── config
│       │   ├── routes
│       │   ├── services
│       │   └── server.ts
│       ├── package.json
│       ├── package-lock.json
│       └── tsconfig.json
├── docker-compose.yaml
├── manifests
│   ├── deployment.yaml
│   └── service.yaml
├── package-lock.json
└── package.json
```

## Configuration

Environment variables can be set in `.env` files. Each app reads the files from its own folder. Example env files are provided in apps folders.

| Variable    | Folder                                  | Default               | Description                                  |
| ----------- | --------------------------------------- | --------------------- | -------------------------------------------- |
| `PORT`      | `apps/reader`                           | `3000`                | Port to access the app                       |
| `LOG_DIR`   | both `apps/generator` and `apps/reader` | `/usr/src/app/logs/`  | directory where `logs` file will be created  |
| `PINGS_DIR` | `apps/reader`                           | `/usr/src/app/pings/` | directory where `pings` file will be created |

## Project setup

```bash
npm install
```

## Run the project locally

```bash
# development
npm run start

# watch mode
npm run start:dev
```

## Docker

```bash
docker compose build
docker compose up
docker compose push
```

## Kubernetes (k3d)

Create cluster and open ports

```bash
k3d cluster create --port 8082:30080@agent:0 -p 8081:80@loadbalancer --agents 2
```

_**Important**_ This app shares ingress with ping-pong_application! Run this command in both places - in ping-pong_application and in log_output root folders.

```bash
kubectl apply -f manifests
```

Now `GET http://localhost:8081/status` should return status.

```bash
2026-12-08T17:26:25.284Z: f77a213d-73e0-44c2-b57d-e3969a195874
```
