# Frontend Kardex - Docker

Multi-stage Dockerfile que compila con Node 14 y sirve con Nginx.

## Build local

```bash
# Desde FrontendKardex/
docker build -t kardex-frontend .
# Servir en el puerto 8080
docker run --rm -e PORT=8080 -p 8080:8080 kardex-frontend
```

## Railway
- Project Settings → Builder: Dockerfile (auto-detecta)
- No se requieren variables
- El contenedor Nginx escucha en `$PORT` automáticamente

## Notas
- Angular 10 se compila con Node 14
- Nginx incluye fallback SPA: `try_files ... /index.html`
