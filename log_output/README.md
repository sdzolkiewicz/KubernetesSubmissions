# Log output app

## Description

- App created with use of ExpressJS and TypeScript.
- Generates random string at the start.
- Prints this random string every 5 seconds in form:
- Example output: `2020-03-30T12:15:17.705Z: 8523ecb1-c716-4cb6-a044-b9e83bb98e43`
- There is an endpoint `GET /status`, that returns status.

## Endpoints

- `GET /` - returns string "hello world"
- `GET /status` - returns status e.g. `2020-03-30T12:15:17.705Z: 8523ecb1-c716-4cb6-a044-b9e83bb98e43`

## Project structure

```
log_output/
├── src/
│   ├── config/
│   ├── routes/
│   ├── services/
│   ├── server.ts
│   └── app.ts
├── manifests/
│   ├── deployment.yaml
│   └── service.yaml
│   └── ingress.yaml
├── Dockerfile
└── package.json
```

## Configuration

Environment variables can be set in `.env` files.

| Variable | Default | Description         |
| -------- | ------- | ------------------- |
| `PORT`   | `3000`  | Port of the server. |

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

```bash
kubectl apply -f manifests
```

Now `GET http://localhost:8081/status` should return status.

```bash
2026-12-08T17:26:25.284Z: f77a213d-73e0-44c2-b57d-e3969a195874
```
