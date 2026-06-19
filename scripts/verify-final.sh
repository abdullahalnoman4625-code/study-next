#!/bin/bash
# Comprehensive verification with hard reload + cache clear
set -e
cd /home/z/my-project

pkill -9 -f "next" 2>/dev/null || true
sleep 2

# Clean Next.js cache to force recompile with fixes
rm -rf .next/cache 2>/dev/null || true

rm -f dev.log
npx next dev -p 3000 > dev.log 2>&1 &
DEV_PID=$!

echo "Waiting for server..."
for i in $(seq 1 40); do
  if curl -sf --max-time 2 http://127.0.0.1:3000/ > /dev/null 2>&1; then
    echo "Ready after ${i}s"
    break
  fi
  sleep 1
done

# Close any existing browser session first to clear console history
agent-browser close 2>&1 | tail -1 || true
sleep 1

# Open homepage fresh
agent-browser open "http://127.0.0.1:3000/" 2>&1 | tail -2
sleep 4

# Wait for page to settle
sleep 2

# Capture console BEFORE any interaction
echo "=== CONSOLE OUTPUT (homepage, no interaction) ==="
agent-browser console 2>&1 | tail -30

# Take a fresh screenshot
agent-browser screenshot /home/z/my-project/download/verify-homepage-final.png 2>&1 | tail -2

# Check for the specific warning we're trying to fix
echo ""
echo "=== Search for the DialogContent warning ==="
agent-browser console 2>&1 | grep -c "DialogContent" || echo "0 (no DialogContent warnings)"
agent-browser console 2>&1 | grep -c "non-boolean" || echo "0 (no non-boolean errors)"

echo ""
echo "=== DEV LOG ERRORS ==="
grep -iE "error|warn" dev.log | grep -v "prisma:query" | grep -v "Cross origin" | head -10 || echo "(no server-side errors/warnings)"

kill -9 $DEV_PID 2>/dev/null || true
pkill -9 -f "next" 2>/dev/null || true
echo ""
echo "=== DONE ==="
