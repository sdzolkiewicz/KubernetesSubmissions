FROM node:26-alpine AS build

WORKDIR /app

COPY package*.json ./

RUN npm ci 

COPY . .

RUN npm run build

FROM node:26-alpine AS prod

WORKDIR /app

COPY package*.json ./

RUN npm ci 

COPY --from=build /app/dist ./dist

ENV PORT=8080

USER node

ENTRYPOINT [ "node", "dist/main" ]