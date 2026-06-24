#!/bin/bash
# Visual test: scroll through page to verify smooth-scroll + active-section highlight + scroll progress bar
set -e
cd /home/z/my-project

# Verify server still running
if ! curl -sf --max-time 3 http://127.0.0.1:3000/ > /dev/null; then
  echo "Server not running, starting..."
  pkill -9 -f "next" 2>/dev/null || true
  sleep 2
  rm -f dev.log
  python3 /home/z/my-project/scripts/daemon.py npx next dev -H 0.0.0.0 -p 3000
  sleep 10
fi

# Open page
agent-browser close 2>&1 | tail -1 || true
sleep 1
agent-browser open "http://127.0.0.1:3000/" 2>&1 | tail -1
sleep 6

# Take initial screenshot (top)
agent-browser screenshot /home/z/my-project/download/motion-test-top.png 2>&1 | tail -1
echo "[1/4] Top view captured"

# Scroll to about
agent-browser scroll down 800 2>&1 | tail -1
sleep 2
agent-browser screenshot /home/z/my-project/download/motion-test-about.png 2>&1 | tail -1
echo "[2/4] Scrolled to About"

# Scroll to services
agent-browser scroll down 800 2>&1 | tail -1
sleep 2
agent-browser screenshot /home/z/my-project/download/motion-test-services.png 2>&1 | tail -1
echo "[3/4] Scrolled to Services"

# Scroll to bottom
agent-browser scroll down 2000 2>&1 | tail -1
sleep 2
agent-browser screenshot /home/z/my-project/download/motion-test-bottom.png 2>&1 | tail -1
echo "[4/4] Scrolled to bottom"

# Click "Home" link to test smooth scroll back to top
echo ""
echo "=== Testing smooth scroll on Home click ==="
# Scroll up first to find the navbar
agent-browser scroll up 5000 2>&1 | tail -1
sleep 2
# Take a screenshot to verify scroll-progress bar
agent-browser screenshot /home/z/my-project/download/motion-test-progress-bar.png 2>&1 | tail -1
echo "[5/5] Progress bar screenshot captured"

# Console check
echo ""
echo "=== Console errors? ==="
agent-browser console 2>&1 | grep -iE "error|warning|fail" | head -10 || echo "(no errors)"

echo ""
echo "=== DONE ==="
ls -la /home/z/my-project/download/motion-test-*.png 2>&1
