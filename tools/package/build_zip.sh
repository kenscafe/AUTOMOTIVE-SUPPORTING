#!/bin/sh
# Build download/ai-copilot-demo.zip from the repo root files. Run from the repo root.
set -e
ROOT=$(pwd); TMP=$(mktemp -d); D="$TMP/ai-copilot-demo"; mkdir -p "$D"
cp index.html index.en.html demo.html demo.en.html multiview.html multiview.en.html \
   guide.mp4 guide.en.mp4 poster.jpg poster.en.jpg "$D/"
cp -r narr "$D/"
cp tools/package/README.txt tools/package/start-windows.bat tools/package/start-mac.command tools/package/start-linux.sh "$D/"
sed -i 's/$/\r/' "$D/start-windows.bat" "$D/README.txt"
chmod +x "$D/start-mac.command" "$D/start-linux.sh"
mkdir -p "$ROOT/download"; rm -f "$ROOT/download/ai-copilot-demo.zip"
(cd "$TMP" && zip -qrX "$ROOT/download/ai-copilot-demo.zip" ai-copilot-demo)
rm -rf "$TMP"; ls -l "$ROOT/download/ai-copilot-demo.zip"
