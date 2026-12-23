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

ENV NODE_ENV=production

USER node

ENTRYPOINT [ "npm", "start:prod" ]