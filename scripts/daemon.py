#!/usr/bin/env python3
"""
Daemon wrapper that fully detaches a child process from the controlling
terminal/session so it survives the parent bash shell exiting.

Usage: python3 daemon.py <command> [args...]
"""
import os
import sys
import subprocess

def daemonize():
    # First fork
    if os.fork() > 0:
        sys.exit(0)

    # Decouple from parent environment
    os.setsid()

    # Second fork
    if os.fork() > 0:
        sys.exit(0)

    # Redirect standard file descriptors
    sys.stdout.flush()
    sys.stderr.flush()
    with open('/dev/null', 'r') as f:
        os.dup2(f.fileno(), 0)
    with open('/home/z/my-project/dev.log', 'a') as f:
        os.dup2(f.fileno(), 1)
        os.dup2(f.fileno(), 2)

def main():
    if len(sys.argv) < 2:
        print("Usage: daemon.py <command> [args...]", file=sys.stderr)
        sys.exit(1)

    cmd = sys.argv[1:]
    daemonize()
    # exec the command (replaces current process)
    os.execvp(cmd[0], cmd)

if __name__ == "__main__":
    main()
