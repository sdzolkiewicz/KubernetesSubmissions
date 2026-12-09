FROM node:alpine

WORKDIR /myapp

COPY . .

RUN npm install

USER node

ENTRYPOINT [ "npm" , "run" , "start" ]