#!/usr/bin/env bash
# Start the Hänsel und Gretel diorama (Vite + Three.js) dev server
# and open it in the browser.
set -euo pipefail

cd "$(dirname "$0")"

PORT="${1:-5173}"
URL="http://localhost:${PORT}/"

# install dependencies on first run (npm install is a no-op if already present)
if [ ! -d node_modules ]; then
  echo "Installing dependencies..."
  npm install
fi

echo "Starting Vite dev server on ${URL}"
echo "Press Ctrl+C to stop."

# open the page once the server is up
( sleep 3; if command -v xdg-open >/dev/null 2>&1; then
    xdg-open "$URL"
  elif command -v open >/dev/null 2>&1; then
    open "$URL"
  else
    echo "Could not auto-open a browser. Visit: ${URL}"
  fi ) &

npx vite --port "$PORT" --host
