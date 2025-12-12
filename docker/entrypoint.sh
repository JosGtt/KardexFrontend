#!/bin/sh
set -e

# Sustituir el puerto en el template
envsubst '$PORT' < /etc/nginx/conf.d/default.conf.template > /etc/nginx/conf.d/default.conf

echo "Nginx escuchando en puerto ${PORT}"
exec nginx -g 'daemon off;'
