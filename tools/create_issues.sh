#!/usr/bin/env bash
# Crea en GitHub los issues descritos en docs/issues/*.md (requiere gh autenticado).
# Uso, desde la raiz del repo ya subido:  ./tools/create_issues.sh
set -euo pipefail
cd "$(dirname "$0")/.."
for f in docs/issues/*.md; do
  title=$(head -n1 "$f" | sed 's/^# *//')
  body=$(mktemp); tail -n +3 "$f" > "$body"
  gh issue create --title "$title" --body-file "$body"
  rm -f "$body"
done
