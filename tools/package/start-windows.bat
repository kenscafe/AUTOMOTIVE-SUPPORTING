@echo off
cd /d "%~dp0"
echo AI-Copilot demo: http://localhost:8765/  (close this window to stop)
start "" powershell -NoProfile -WindowStyle Hidden -Command "Start-Sleep 2; Start-Process 'http://localhost:8765/index.html'"
where py >nul 2>nul && (py -3 -m http.server 8765 --bind 127.0.0.1 & goto :eof)
where python >nul 2>nul && (python -m http.server 8765 --bind 127.0.0.1 & goto :eof)
echo Python 3 was not found. Please open index.html directly, or install Python 3 from https://www.python.org/
pause
