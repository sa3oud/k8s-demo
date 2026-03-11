FROM node:20-alpine AS builder

WORKDIR /app

COPY package.json yarn.lock ./
COPY packages/design-system/package.json ./packages/design-system/

RUN yarn install --frozen-lockfile

COPY packages/design-system ./packages/design-system

RUN yarn build-storybook

# ─── Serve with nginx ────────────────────────────────────────
FROM nginx:alpine

COPY --from=builder /app/packages/design-system/storybook-static /usr/share/nginx/html

COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
