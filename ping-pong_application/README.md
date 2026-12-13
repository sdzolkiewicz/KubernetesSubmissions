# Ping-pong app

## Description

- App created with use of ExpressJS and TypeScript.
- There is an endpoint `GET /pingpong`, that returns status.

## Endpoints

- `GET /pingpong` - returns `pong ${requestCount}` e.g. `pong 0`

## Project structure

```
ping-pong_application/
├── src/
│   ├── config/
│   ├── routes/
│   ├── services/
│   ├── server.ts
│   └── app.ts
├── manifests/
│   ├── deployment.yaml
│   └── service.yaml
│   └── ingress.yaml        shared ingress for ping-pong_app and log_output
├── Dockerfile
└── package.json
```

## Configuration

Environment variables can be set in `.env` files.

| Variable    | Default               | Description                                  |
| ----------- | --------------------- | -------------------------------------------- |
| `PORT`      | `3000`                | Port of the server.                          |
| `PINGS_DIR` | `/usr/src/app/pings/` | directory where `pings` file will be created |

## Project setup

```bash
$ npm install
```

## Run the project locally

```bash
# development
$ npm run start

# watch mode
$ npm run start:dev
```

## Docker

```bash
docker build -t sdzol/log-output-app:1.7 .
docker push sdzol/log-output-app:1.7
```

## Kubernetes (k3d)

Create cluster and open ports

```bash
k3d cluster create --port 8082:30080@agent:0 -p 8081:80@loadbalancer --agents 2
```

Apply all manifests for both apps, by running this command from `ping-pong_application/` and `log_output/` folders. File `ingress.yaml` contains declaration of shared ingress for both apps.

```bash
kubectl apply -f manifests
```

Now `GET http://localhost:8081/pingpong` should return `pong 0`.
