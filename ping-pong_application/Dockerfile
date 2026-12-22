FROM node:alpine

WORKDIR /myapp

COPY package.json ./

RUN npm install

COPY . .

USER node

ENTRYPOINT [ "npm" , "run" , "start" ]