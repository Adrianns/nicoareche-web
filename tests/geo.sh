#!/bin/sh
# Run from repo root. A test-only location exposes the Nginx variable.
set -eu
image="nico-geo-test:$$"
secret=$(printf '%064d' 1)
container=
cleanup() {
    if [ -n "$container" ]; then docker rm -f "$container" >/dev/null; fi
    docker image rm "$image" >/dev/null
}
docker build -q -t "$image" .
trap cleanup EXIT
start() {
    if [ -n "$container" ]; then docker rm -f "$container" >/dev/null; fi
    container=$(docker run -d --network none "$@" --entrypoint sh "$image" -c '
        sed -i "/listen PORT_PLACEHOLDER;/a\        location = /_test { return 200 \$geo_region; }" /etc/nginx/nginx.conf
        exec /entrypoint.sh
    ')
    for attempt in 1 2 3 4 5; do
        if docker exec "$container" wget -qO /dev/null http://127.0.0.1/_test; then return; fi
        sleep 1
    done
    docker logs "$container"
    exit 1
}
expect() {
    expected=$1
    shift
    actual=$(docker exec "$container" wget -qO- "$@" http://127.0.0.1/_test)
    [ "$actual" = "$expected" ] || { echo "Expected $expected, got $actual"; exit 1; }
}
start
expect uy
start -e GEO_ENABLED=true
expect international --header "CF-IPCountry: UY"
start -e GEO_ENABLED=true -e "GEO_ORIGIN_SECRET=$secret"
expect international --header "CF-IPCountry: UY"
expect international --header "CF-IPCountry: UY" --header 'X-Origin-Verify: invalid'
expect international --header "X-Origin-Verify: $secret"
for country in AR ES US XX T1; do
    expect international --header "CF-IPCountry: $country" --header "X-Origin-Verify: $secret"
done
expect uy --header 'CF-IPCountry: UY' --header "X-Origin-Verify: $secret"
echo "Geo checks passed"
