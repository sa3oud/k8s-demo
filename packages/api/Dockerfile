FROM node:20-alpine
WORKDIR /app
COPY packages/api/package.json ./
RUN npm install --omit=dev
COPY packages/api/src ./src
EXPOSE 3001
CMD ["node", "src/index.js"]
