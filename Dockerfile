FROM node:24-alpine AS builder

WORKDIR /app

COPY . ./

RUN npm ci

EXPOSE 3001

CMD ["node", "src/server.ts"]