FROM node:22-slim
WORKDIR /app
COPY . .
RUN node build.js from-dockerfile
EXPOSE 3000
CMD ["node", "server.js"]
