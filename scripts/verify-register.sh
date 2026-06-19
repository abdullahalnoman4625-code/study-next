#!/bin/bash
# Verify register form validation triggers cleanly (no React error)
set -e
cd /home/z/my-project

pkill -9 -f "next" 2>/dev/null || true
sleep 2

rm -f dev.log
npx next dev -p 3000 > dev.log 2>&1 &
DEV_PID=$!

echo "Waiting for server..."
for i in $(seq 1 30); do
  if curl -sf --max-time 2 http://127.0.0.1:3000/ > /dev/null 2>&1; then
    echo "Ready after ${i}s"
    break
  fi
  sleep 1
done

# Open homepage
agent-browser open "http://127.0.0.1:3000/" 2>&1 | tail -2
sleep 3

# Click "Get Started" (register button) - using XPath text search
echo "=== Click 'Get Started' to open register modal ==="
agent-browser click "xpath=//button[normalize-space()='Get Started']" 2>&1 | tail -3 || true
sleep 2
agent-browser screenshot /home/z/my-project/download/verify-register-modal.png 2>&1 | tail -2

# Submit empty form to trigger validation (which sets error={true} on inputs)
echo "=== Submit empty form to trigger validation ==="
agent-browser click "xpath=//button[@type='submit']" 2>&1 | tail -3 || true
sleep 2
agent-browser screenshot /home/z/my-project/download/verify-register-validation-2.png 2>&1 | tail -2

# Check console for the original error
echo "=== Console output ==="
agent-browser console 2>&1 | grep -iE "error|warning|non-boolean|received .* for" | head -20 || echo "(no errors/warnings)"

# Also check dev log for server-side errors
echo "=== Server-side errors in dev.log ==="
grep -iE "error|warning|non-boolean" dev.log | grep -v "prisma:query" | head -10 || echo "(no server-side errors)"

kill -9 $DEV_PID 2>/dev/null || true
pkill -9 -f "next" 2>/dev/null || true
echo "=== DONE ==="
ls -la /home/z/my-project/download/verify-register*.png 2>&1
