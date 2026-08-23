#!/usr/bin/env bash
# Start a local static server for City Defender 3D and open it in the browser.
set -euo pipefail

cd "$(dirname "$0")"

PORT="${1:-8080}"
URL="http://localhost:${PORT}/index.html"

echo "Serving $(pwd) on ${URL}"
echo "Press Ctrl+C to stop."

# open the page once the server is up
( sleep 1; if command -v xdg-open >/dev/null 2>&1; then
    xdg-open "$URL"
  elif command -v open >/dev/null 2>&1; then
    open "$URL"
  else
    echo "Could not auto-open a browser. Visit: ${URL}"
  fi ) &

python3 -m http.server "$PORT"
