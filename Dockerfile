FROM node:alpine

WORKDIR /app

COPY server.ts .
COPY package.json .

RUN npm install pnpm -g

RUN pnpm install

EXPOSE 3000

CMD [ "pnpm", "start" ]