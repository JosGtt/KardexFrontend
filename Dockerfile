## Build stage
FROM node:14 AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build -- --prod

## Runtime stage
FROM nginx:alpine
RUN apk add --no-cache gettext

# Copiar artefacto de build
COPY --from=build /app/dist/sistemaKardex /usr/share/nginx/html

# Plantilla de config con puerto dinámico y fallback SPA
COPY docker/nginx.conf.template /etc/nginx/conf.d/default.conf.template
COPY docker/entrypoint.sh /entrypoint.sh
RUN chmod +x /entrypoint.sh

ENV PORT=8080
CMD ["/entrypoint.sh"]
