#!/bin/sh
# Run from the source root into a clean build directory.
set -eu
out=${1:?output directory required}
mkdir -p "$out/uy" "$out/international/pages"
cp *.html "$out/uy/"
cp -R pages legal "$out/uy/"

# New service pages stay UY-only until explicitly reviewed.
for file in index.html 404.html legal/*.html pages/domestica.html \
    pages/retencion-infantil.html pages/emergencias.html pages/descargas.html \
    pages/tienda.html pages/contacto.html pages/sobre-mi.html; do
    dest="$out/international/$file"
    mkdir -p "$(dirname "$dest")"
    awk '
        /<!-- uy-only -->/ { if (hidden) exit 1; hidden=1; next }
        /<!-- \/uy-only -->/ { if (!hidden) exit 1; hidden=0; next }
        !hidden { print }
        END { if (hidden) exit 1 }
    ' "$file" > "$dest"
done
