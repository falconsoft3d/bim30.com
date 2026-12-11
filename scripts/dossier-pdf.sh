#!/bin/sh
# El dossier en PDF: imprime /dossier y /en/dossier con Chrome sin ventana.
# Antes: npm run build && npx next start -p 4321
set -e
CH="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
BASE="${BASE:-http://localhost:4321}"
PROFILE="$(mktemp -d)"
cd "$(dirname "$0")/.."
mkdir -p public/dossier
for l in es en; do
  u="$BASE/dossier"; [ "$l" = en ] && u="$BASE/en/dossier"
  "$CH" --headless --disable-gpu --user-data-dir="$PROFILE" --no-pdf-header-footer \
    --virtual-time-budget=10000 --print-to-pdf="public/dossier/BIM30-Dossier-$l.pdf" "$u" 2>/dev/null
done
rm -rf "$PROFILE"
ls -la public/dossier
