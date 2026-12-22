#!/bin/sh
set -eu

PORT=${PORT:-80}
case "$PORT" in *[!0-9]*) echo "Invalid PORT" >&2; exit 1 ;; esac
sed -i "s/PORT_PLACEHOLDER/$PORT/g" /etc/nginx/nginx.conf

# Generate only at runtime, outside the public root. Nginx master reads
# this file before dropping privileges. Never log the shared secret.
(
    umask 077
    case "${GEO_ENABLED-false}" in
        false)
            echo 'map $host $geo_region { default uy; }'
            ;;
        true)
            secret=${GEO_ORIGIN_SECRET:-}
            case "$secret" in *[!0-9a-f]*) secret='' ;; esac
            if [ "${#secret}" -ne 64 ]; then
                echo 'Invalid GEO_ORIGIN_SECRET; international only' >&2
                echo 'map $host $geo_region { default international; }'
            else
                # Only an exact, authenticated Uruguay request is privileged.
                printf 'map "$http_x_origin_verify:$http_cf_ipcountry" $geo_region {\n'
                printf '    default international;\n    ~^%s:UY$ uy;\n}\n' "$secret"
            fi
            ;;
        *)
            echo 'Invalid GEO_ENABLED; international only' >&2
            echo 'map $host $geo_region { default international; }'
            ;;
    esac
) > /etc/nginx/geo.conf
unset GEO_ORIGIN_SECRET
echo "Starting nginx on port $PORT"
exec nginx -g 'daemon off;'
