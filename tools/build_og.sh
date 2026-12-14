#!/bin/zsh
# Tạo ảnh chia sẻ 1200x630: zsh tools/build_og.sh
set -e
cd "$(dirname "$0")/.."
CHROME="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
PORT=8767
python3 -m http.server $PORT >/dev/null 2>&1 &
SRV=$!
trap "kill $SRV" EXIT
sleep 1
PROFILE=$(mktemp -d)
"$CHROME" --headless=new --disable-gpu --hide-scrollbars --user-data-dir="$PROFILE" \
  --window-size=1200,630 --virtual-time-budget=5000 --screenshot="/tmp/og-mctohan.png" "http://127.0.0.1:$PORT/tools/og.html" >/dev/null 2>&1
sips -s format jpeg -s formatOptions 84 /tmp/og-mctohan.png --out images/share.jpg >/dev/null
echo images/share.jpg
