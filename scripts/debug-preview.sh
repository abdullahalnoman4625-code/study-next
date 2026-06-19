#!/bin/bash
# Start dev server with detailed request logging to see what origin the preview gateway uses
set -e
cd /home/z/my-project

pkill -9 -f "next" 2>/dev/null || true
sleep 2

# Clear logs
rm -f dev.log access.log

# Start dev server with detailed logging
npx next dev -H 0.0.0.0 -p 3000 > dev.log 2>&1 &
DEV_PID=$!

echo "Started dev server PID: $DEV_PID"
echo "Waiting for server..."
for i in $(seq 1 40); do
  if curl -sf --max-time 2 http://127.0.0.1:3000/ > /dev/null 2>&1; then
    echo "Ready after ${i}s"
    break
  fi
  sleep 1
done

# Show what hostname/IPs the server is listening on
echo ""
echo "=== LISTENING PORTS ==="
ss -tlnp 2>&1 | grep ":3000" | head -5

# Test 1: Direct request (should work)
echo ""
echo "=== TEST 1: Direct request (no Origin header) ==="
curl -s -o /dev/null -w "HTTP %{http_code} | size=%{size_download}\n" http://127.0.0.1:3000/

# Test 2: Request with various Origin headers that might be the preview gateway
echo ""
echo "=== TEST 2: Try various Origin headers to find what preview uses ==="

for origin in \
  "https://preview-bot.space-z.ai" \
  "https://space-z.ai" \
  "https://www.space-z.ai" \
  "https://app.space-z.ai" \
  "http://preview-bot.space-z.ai" \
  "https://z.ai" \
  "https://chat.z.ai" \
  "https://web.z.ai" \
  "https://studio.z.ai" \
  "https://preview.z.ai" \
  "null"; do
  CODE=$(curl -s -o /dev/null -w "%{http_code}" -H "Origin: $origin" http://127.0.0.1:3000/)
  echo "  Origin: $origin -> HTTP $CODE"
done

# Test 3: Check what origin pattern Next.js accepts by reading source again
echo ""
echo "=== TEST 3: Check current allowedDevOrigins config ==="
grep -A 10 "allowedDevOrigins" /home/z/my-project/next.config.ts

# Test 4: Take a browser screenshot
echo ""
echo "=== TEST 4: Browser render check ==="
agent-browser close 2>&1 | tail -1 || true
sleep 1
agent-browser open "http://127.0.0.1:3000/" 2>&1 | tail -2
sleep 6
agent-browser screenshot /home/z/my-project/download/debug-preview.png 2>&1 | tail -2

# Test 5: Browser console
echo ""
echo "=== TEST 5: Browser console ==="
agent-browser console 2>&1 | tail -30

# Test 6: Show all requests received by the server
echo ""
echo "=== TEST 6: Last 40 lines of dev log ==="
tail -40 dev.log

# Cleanup
kill -9 $DEV_PID 2>/dev/null || true
pkill -9 -f "next" 2>/dev/null || true
echo ""
echo "=== DONE ==="
