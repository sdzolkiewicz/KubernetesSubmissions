# Ping-pong app

## Description

- App created with use of ExpressJS and TypeScript.

## Endpoints

- `GET /pingpong` - returns `pong ${requestCount}` e.g. `pong 0`
- `GET /pings` - returns `${requestCount}` e.g. `0`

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

## K3d setup/deploy

To set up the app for this exercise, use the scripts that are located in the root directory of this repository.
[Read more about the scripts here.](/infrastructure/README.md)

```bash
./deploy.sh
./setup.sh
```
