#!/bin/bash
set -e
cd /home/z/my-project

pkill -9 -f "next" 2>/dev/null || true
sleep 2

rm -f dev.log
npx next dev -H 0.0.0.0 -p 3000 > dev.log 2>&1 &
DEV_PID=$!

echo "Waiting for server..."
for i in $(seq 1 40); do
  if curl -sf --max-time 2 http://127.0.0.1:3000/ > /dev/null 2>&1; then
    echo "Ready after ${i}s"
    break
  fi
  sleep 1
done

# 1) Verify HTML still loads
echo ""
echo "=== HOMEPAGE STATUS (no Origin header) ==="
curl -s -o /tmp/page.html -w "HTTP %{http_code} | size=%{size_download}\n" http://127.0.0.1:3000/

# 2) Test what happens when a cross-origin request hits the _next assets (simulating preview iframe)
echo ""
echo "=== CORS preflight for /_next chunk (with Origin: https://preview-xyz.space-z.ai) ==="
CHUNK=$(grep -oE '/_next/static/chunks/[a-z0-9_-]+[._][a-z0-9_-]+\.js' /tmp/page.html | head -1)
echo "Testing chunk: $CHUNK"
curl -s -o /dev/null -w "HTTP %{http_code} | Access-Control-Allow-Origin: %header{access-control-allow-origin}\n" \
  -H "Origin: https://preview-xyz.space-z.ai" \
  "http://127.0.0.1:3000${CHUNK}"

# 3) Test OPTIONS preflight
echo ""
echo "=== OPTIONS preflight (CORS) ==="
curl -s -o /dev/null -w "HTTP %{http_code} | ACAO: %header{access-control-allow-origin} | ACAM: %header{access-control-allow-methods}\n" \
  -X OPTIONS \
  -H "Origin: https://preview-xyz.space-z.ai" \
  -H "Access-Control-Request-Method: GET" \
  "http://127.0.0.1:3000${CHUNK}"

# 4) Test the HTML itself with cross-origin
echo ""
echo "=== HTML load with cross-origin (simulating preview iframe) ==="
curl -s -o /dev/null -w "HTTP %{http_code} | ACAO: %header{access-control-allow-origin}\n" \
  -H "Origin: https://preview-xyz.space-z.ai" \
  "http://127.0.0.1:3000/"

# 5) Cross-origin warning should be GONE
echo ""
echo "=== Check dev log for cross-origin warning ==="
grep -c "Cross origin" dev.log || echo "0 (no cross-origin warnings — FIXED)"

# 6) Use agent-browser to load the page like a real browser would
echo ""
echo "=== BROWSER RENDER CHECK ==="
agent-browser close 2>&1 | tail -1 || true
sleep 1
agent-browser open "http://127.0.0.1:3000/" 2>&1 | tail -2
sleep 5
agent-browser screenshot /home/z/my-project/download/preview-fixed.png 2>&1 | tail -2

# Check console for any errors
echo ""
echo "=== Browser console (should have NO errors) ==="
agent-browser console 2>&1 | grep -iE "error|fail|blocked|CORS" | head -10 || echo "(no errors in console)"

echo ""
echo "=== Final dev log tail ==="
tail -15 dev.log

kill -9 $DEV_PID 2>/dev/null || true
pkill -9 -f "next" 2>/dev/null || true
echo ""
echo "=== DONE ==="
ls -la /home/z/my-project/download/preview-fixed.png 2>&1
