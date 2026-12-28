FROM node:26-alpine AS build

WORKDIR /app

COPY package.json ./

RUN npm i 

COPY . .

RUN npm run build

FROM node:26-alpine AS prod

WORKDIR /app

COPY package.json ./

RUN npm i

COPY --from=build /app/dist ./dist

ENV NODE_ENV=production

USER node

ENTRYPOINT [ "npm", "run", "start:prod" ]