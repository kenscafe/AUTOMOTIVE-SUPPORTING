#!/bin/sh
cd "$(dirname "$0")"
echo "AI-Copilot demo: http://localhost:8765/  (Ctrl+C to stop)"
(sleep 1; xdg-open "http://localhost:8765/index.html" >/dev/null 2>&1) &
exec python3 -m http.server 8765 --bind 127.0.0.1
