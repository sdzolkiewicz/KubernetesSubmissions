FROM node:26-alpine AS build

WORKDIR /app

COPY package*.json ./

COPY apps/server/package.json apps/server/

COPY apps/client/package.json apps/client/

RUN npm ci 

COPY . .

ARG VITE_BACKEND_URL

RUN npm run build

FROM node:26-alpine AS prod

WORKDIR /app

COPY package*.json ./

COPY apps/server/package.json apps/server/

COPY apps/client/package.json apps/client/

RUN npm ci 

COPY --from=build /app/apps/server/dist apps/server/dist

COPY --from=build /app/apps/client/dist apps/client/dist

ENV NODE_ENV=production

USER node

ENTRYPOINT [ "node", "apps/server/dist/main" ]