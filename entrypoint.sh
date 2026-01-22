#!/bin/sh

# Use PORT from environment or default to 80
PORT=${PORT:-80}

# Replace placeholder with actual port
sed -i "s/PORT_PLACEHOLDER/$PORT/g" /etc/nginx/nginx.conf

echo "Starting nginx on port $PORT"

# Start nginx
exec nginx -g 'daemon off;'
