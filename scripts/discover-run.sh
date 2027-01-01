#!/bin/bash
# Discovery runner — fires a fresh /discover session a few mornings a week.
# Scheduled by launchd (com.architecturalatlas.discover). One building per run.
#
# If the `claude` CLI is installed it runs a headless /discover session in the repo
# (which picks the top queued candidate, researches it, adds it and ships it OTA —
# all pre-approved inside templates/DISCOVERY-PROMPT.md). If the CLI is NOT found it
# just logs that a discovery run is due and notifies, so nothing silently fails.
set -euo pipefail

REPO="/Users/orenkarev/Claude/architectural-atlas"
LOG="/Users/orenkarev/Library/Logs/atlas-discover.log"
cd "$REPO"

ts() { date "+%Y-%m-%d %H:%M:%S"; }

if command -v claude >/dev/null 2>&1; then
  echo "[$(ts)] discovery run starting (claude CLI headless /discover)" >>"$LOG"
  # Headless run; --dangerously-skip-permissions is intentionally NOT used —
  # the run is pre-approved for this repo via templates/DISCOVERY-PROMPT.md only.
  claude -p "/discover" >>"$LOG" 2>&1 || echo "[$(ts)] discovery run exited non-zero" >>"$LOG"
  echo "[$(ts)] discovery run finished" >>"$LOG"
else
  echo "[$(ts)] discovery DUE — claude CLI not found on PATH; run /discover in a fresh session in $REPO" >>"$LOG"
  /usr/bin/osascript -e 'display notification "Time for a discovery run — open a session and type /discover" with title "Atlas: new building due"' 2>/dev/null || true
fi
