#!/bin/bash
# Discovery reminder — fires a few mornings a week (launchd: Tue/Thu/Sat 09:00).
# Oren chose the REMINDER cadence (2027-01-01): this does NOT run a session itself.
# It just nudges — open a fresh session and type /discover. That keeps each run a
# cheap one-building session with normal approvals (no unattended push/OTA).
set -euo pipefail

REPO="/Users/orenkarev/Claude/architectural-atlas"
LOG="/Users/orenkarev/Library/Logs/atlas-discover.log"
cd "$REPO"

ts() { date "+%Y-%m-%d %H:%M:%S"; }

# Best-effort: name the top queued candidate from the queue so the nudge is concrete.
NEXT="$(grep -m1 ' queued ' docs/DISCOVERY-QUEUE.md 2>/dev/null | awk -F'|' '{gsub(/^ +| +$/,"",$3); print $3}')"
[ -z "${NEXT:-}" ] && NEXT="the top queued candidate"

echo "[$(ts)] discovery DUE — open a session in $REPO and type /discover (next: $NEXT)" >>"$LOG"
/usr/bin/osascript -e "display notification \"Next: $NEXT — open a session and type /discover\" with title \"Atlas: discovery due\"" 2>/dev/null || true
