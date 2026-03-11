FROM node:20-alpine AS builder
WORKDIR /app
COPY package.json yarn.lock ./
COPY packages/demo-app/package.json ./packages/demo-app/
RUN yarn install --frozen-lockfile
COPY packages/demo-app ./packages/demo-app
WORKDIR /app/packages/demo-app
RUN ./node_modules/.bin/vite build

FROM nginx:alpine
COPY --from=builder /app/packages/demo-app/dist /usr/share/nginx/html
COPY packages/demo-app/nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
