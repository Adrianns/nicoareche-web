#!/bin/sh
set -eu
image="nico-regions:$$"
secret=$(printf '%064d' 1)
docker build -q -t "$image" .
container=$(docker run -d --network none -e GEO_ENABLED=true -e GEO_ORIGIN_SECRET="$secret" "$image")
trap 'docker rm -f "$container" >/dev/null; docker image rm "$image" >/dev/null' EXIT
docker exec -i "$container" sh -se -- "$secret" <<'CHECK'
key=$1
fetch() {
    wget -SO /tmp/body --header "CF-IPCountry: $1" --header "X-Origin-Verify: $key" \
        "http://127.0.0.1/$2" 2>/tmp/status
}
for n in 1 2 3 4 5; do fetch AR '' && break; sleep 1; done
for page in '' pages/contacto.html pages/sobre-mi pages/descargas pages/domestica \
    pages/retencion-infantil pages/emergencias pages/tienda legal/privacidad; do
    fetch AR "$page"
    grep -q 'Cache-Control: private, no-store' /tmp/status
    if grep -E '(industria|bomberos|dea)\.html|value="(industria|bomberos|dea|capacitacion)"' /tmp/body; then exit 1; fi
done
fetch AR assets/favicon.svg
fetch UY ''
grep -q 'pages/dea.html' /tmp/body
for service in industria bomberos dea; do
    for suffix in '' .html; do
        path="pages/$service$suffix"
        fetch UY "$path"
        if fetch XX "$path"; then exit 1; fi
        grep -q '404' /tmp/status
    done
done
echo 'Regional content OK'
CHECK
