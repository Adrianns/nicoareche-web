#!/bin/sh
set -eu
image="nico-lang:$$"
secret=$(printf '%064d' 1)
# Keep the framework independently testable before the production catalogs land.
context=$(mktemp -d)
trap 'rm -rf "$context"' EXIT
cp -R Dockerfile nginx.conf entrypoint.sh *.html assets css js scripts pages legal i18n "$context/"
if [ ! -f "$context/i18n/en.json" ]; then
    echo '{"Servicios":"Services"}' > "$context/i18n/en.json"
    echo '{}' > "$context/i18n/emergency.en.json"
fi
docker build -q -t "$image" "$context"
container=$(docker run -d --network none -e GEO_ENABLED=true -e GEO_ORIGIN_SECRET="$secret" "$image")
trap 'docker rm -f "$container" >/dev/null; docker image rm "$image" >/dev/null; rm -rf "$context"' EXIT
docker exec -i "$container" sh -se -- "$secret" <<'CHECK'
key=$1
fetch() {
    wget -SO /tmp/body --header "CF-IPCountry: $1" --header "X-Origin-Verify: $key" \
        --header "Cookie: nico_lang=$2" "http://127.0.0.1/$3" 2>/tmp/status
}
for n in 1 2 3 4 5; do fetch AR '' '' && break; sleep 1; done
# A pre-light-default stylesheet can remain in the browser cache for a year.
css_version=$(sha256sum /static/css/main.css | cut -c1-16)
js_version=$(sha256sum /static/js/main.js | cut -c1-16)
check_theme_assets() {
    grep -Fq "css/main.css?v=$css_version" /tmp/body
    grep -Fq "js/main.js?v=$js_version" /tmp/body
}
check() {
    fetch "$1" "$2" ''
    check_theme_assets
    grep -q "Content-Language: $3" /tmp/status
    grep -q "<html lang=\"$3\"" /tmp/body
    grep -q 'id="languageSwitch"' /tmp/body
}
for cc in UY ES AR BR MX; do check "$cc" '' es; done
for cc in US FR XX; do check "$cc" '' en; done
check US invalid en
check UY en en
grep -q 'Services' /tmp/body
fetch UY en pages/industria
check_theme_assets
grep -q '<html lang="en"' /tmp/body
check US es es
for lang in es en; do
    if fetch US "$lang" pages/industria; then exit 1; fi
    grep -q '404' /tmp/status
done
echo 'Language checks passed'
CHECK
