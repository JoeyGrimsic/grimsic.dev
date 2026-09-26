#!/usr/bin/env sh
# Music Trainer - run this to start the site (opens your browser).
cd "$(dirname "$0")" || exit 1
if command -v node >/dev/null 2>&1; then
  exec node scripts/serve.js "$@"
elif command -v python3 >/dev/null 2>&1; then
  echo "Node.js not found, using Python instead. Open http://localhost:8123/ if the browser does not appear."
  (sleep 1; (xdg-open http://localhost:8123/ || open http://localhost:8123/) >/dev/null 2>&1) &
  exec python3 -m http.server 8123 --bind 127.0.0.1
else
  echo "Neither Node.js nor Python 3 was found. Install Node.js from https://nodejs.org and run this script again,"
  echo "or serve this folder with any static web server and open index.html."
  exit 1
fi
