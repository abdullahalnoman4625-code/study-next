#!/bin/bash
# Start dev server, test it, take screenshot — all in one session
set -e
cd /home/z/my-project

# Kill any stale processes
pkill -9 -f "next" 2>/dev/null || true
sleep 2

# Start dev server in background
rm -f dev.log
npx next dev -p 3000 > dev.log 2>&1 &
DEV_PID=$!

# Wait for server to be ready (max 30s)
echo "Waiting for server to be ready..."
for i in $(seq 1 30); do
  if curl -sf --max-time 2 http://127.0.0.1:3000/ > /dev/null 2>&1; then
    echo "Server is ready after ${i}s"
    break
  fi
  sleep 1
done

# Test 1: Homepage HTML
echo "=== TEST 1: Fetch homepage HTML ==="
HTTP_CODE=$(curl -s -o /tmp/home.html -w "%{http_code}" http://127.0.0.1:3000/)
SIZE=$(wc -c < /tmp/home.html)
echo "HTTP $HTTP_CODE | size=$SIZE bytes"
echo ""
echo "Error markers in HTML (should be 0):"
grep -cE "non-boolean|received .* for a non-boolean|runtime error" /tmp/home.html || echo "0"
echo ""

# Test 2: Screenshot homepage using agent-browser
echo "=== TEST 2: Screenshot homepage ==="
agent-browser open "http://127.0.0.1:3000/" 2>&1 | tail -3
sleep 3
agent-browser screenshot /home/z/my-project/download/verify-homepage.png 2>&1 | tail -3
echo ""

# Test 3: Click "Login" button to trigger the auth modal (where error was reported)
echo "=== TEST 3: Open auth modal (where error originated) ==="
# Find login button - it should be in the navbar
agent-browser click "text=Login" 2>&1 | tail -3 || echo "(login button click attempt)"
sleep 2
agent-browser screenshot /home/z/my-project/download/verify-auth-modal.png 2>&1 | tail -3
echo ""

# Test 4: Switch to register mode to trigger error prop usage
echo "=== TEST 4: Switch to register mode (uses error={...} prop) ==="
agent-browser click "text=Get Started" 2>&1 | tail -3 || true
sleep 2
# Now try clicking inside register form to trigger validation
agent-browser click "button[type=submit]" 2>&1 | tail -3 || true
sleep 2
agent-browser screenshot /home/z/my-project/download/verify-register-validation.png 2>&1 | tail -3
echo ""

# Check console errors
echo "=== TEST 5: Check browser console ==="
agent-browser console 2>&1 | tail -20 || true

# Final server log check
echo ""
echo "=== DEV LOG TAIL ==="
tail -30 dev.log

# Cleanup
kill -9 $DEV_PID 2>/dev/null || true
pkill -9 -f "next" 2>/dev/null || true

echo ""
echo "=== DONE ==="
ls -la /home/z/my-project/download/verify-*.png 2>&1
