#!/bin/bash
set -e
cd /home/z/my-project

# Start server
pkill -9 -f "next" 2>/dev/null || true
sleep 2
rm -f dev.log
npx next dev -p 3000 > dev.log 2>&1 &
DEV_PID=$!

# Wait for ready
echo "Waiting for server..."
for i in $(seq 1 40); do
  if curl -sf --max-time 2 http://127.0.0.1:3000/ > /dev/null 2>&1; then
    echo "Ready after ${i}s"
    break
  fi
  sleep 1
done

# Fetch HTML
echo ""
echo "=== HOMEPAGE HTML (first 4000 chars) ==="
curl -s http://127.0.0.1:3000/ > /tmp/page.html
wc -c /tmp/page.html
echo ""
head -c 4000 /tmp/page.html

echo ""
echo ""
echo "=== _next assets referenced in HTML ==="
grep -oE '/_next/[^"]+' /tmp/page.html | sort -u | head -20

echo ""
echo "=== Server log tail ==="
tail -20 dev.log

# Cleanup
kill -9 $DEV_PID 2>/dev/null || true
pkill -9 -f "next" 2>/dev/null || true
