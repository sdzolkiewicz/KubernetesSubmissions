# The Project

## Result

- Web server created with use of [Nest](https://github.com/nestjs/nest) framework TypeScript starter repository.
- Port is set with use of `PORT` env variable. To read the env variable `ConfigModule.forRoot()` was imported in `app.module.ts`.
- It uses logger to log output "Server started in port NNNN".

## Exercise steps

- Initialized NestJS project.
- Added the `PORT` env and imported `ConfigModule`.
- Created dockerfile, and .dockerignore.
- Built the image and pushed it to the Docker Hub.
- Deployed to k3d cluster.

## Configuration

Port can be set with `PORT` env variable. Default is 8080.

## Project setup

```bash
$ npm install
```

## Compile and run the project

```bash
# development
$ npm run start

# watch mode
$ npm run start:dev

# production mode
$ npm run start:prod
```

## Docker

```bash
docker build -t sdzol/todo-app .
docker run -p 8080:8080 sdzol/todo-app
docker push sdzol/todo-app
```

## Kubernetes (k3d)

```bash
kubectl create deployment todo-app-dep --image=sdzol/todo-app
kubectl apply -f manifests/deployment.yaml
kubectl logs deployment/todo-app-dep
# [Nest] 46306  - 12/04/2026, 4:18:43 PM     LOG [Bootstrap] Server started in port 8080
```
