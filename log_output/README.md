# Log output app

## Description

- App created with use of NodeJS and TypeScript.
- Generates random string at the start.
- Prints this random string every 5 seconds in form:
- Example output: `2020-03-30T12:15:17.705Z: 8523ecb1-c716-4cb6-a044-b9e83bb98e43`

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
docker build -t sdzol/log-output-app:1.1 .
docker push sdzol/log-output-app:1.1
```

## Kubernetes (k3d)

```bash
kubectl apply -f manifests/deployment.yaml
kubectl logs deployments/logoutput-dep

# 2026-12-04T16:29:11.489Z: c0d99693-e7b2-4304-b270-2a5ec55cb3fb
# 2026-12-04T16:29:16.489Z: c0d99693-e7b2-4304-b270-2a5ec55cb3fb
# 2026-12-04T16:29:21.495Z: c0d99693-e7b2-4304-b270-2a5ec55cb3fb
# 2026-12-04T16:29:26.503Z: c0d99693-e7b2-4304-b270-2a5ec55cb3fb
# 2026-12-04T16:29:31.513Z: c0d99693-e7b2-4304-b270-2a5ec55cb3fb
```
