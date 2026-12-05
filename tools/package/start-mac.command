#!/bin/bash
cd "$(dirname "$0")"
echo "AI-Copilot demo: http://localhost:8765/  (close this window to stop)"
(sleep 1; open "http://localhost:8765/index.html") &
exec python3 -m http.server 8765 --bind 127.0.0.1
