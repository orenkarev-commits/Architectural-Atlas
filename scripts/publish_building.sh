#!/usr/bin/env bash
# publish_building.sh — gate a new/edited Tel Aviv Atlas building and ship it over the air.
#
#   bash scripts/publish_building.sh --check                      # gates only (tsc + shakedown)
#   bash scripts/publish_building.sh --ship "Add <name> (<addr>)" # tsc + shakedown + commit + eas update (OTA)
#
# New-building changes are data/*.ts + assets → OTA-safe. A native `eas build` is only for native changes.
# Channel: $ATLAS_CHANNEL (default "preview" — matches scripts/auto-update.sh, the established OTA channel).
#   NOTE: the newest TestFlight build (13, gifted chat) is on channel "v2"; set ATLAS_CHANNEL=v2 to reach it.
# The Obsidian vault lives outside the repo; mirror it in the session, not here.
set -euo pipefail
cd "$(dirname "$0")/.."
MODE="${1:---check}"
MSG="${2:-Atlas: add/update building (OTA)}"
CHANNEL="${ATLAS_CHANNEL:-preview}"

echo "== 1/ typecheck =="
node_modules/.bin/tsc --noEmit -p .

echo "== 2/ shakedown (no HIGH may ship) =="
if [ -f .claude/skills/shakedown/scripts/qa.sh ]; then
  bash .claude/skills/shakedown/scripts/qa.sh .
elif [ -f .claude/skills/app-qa/scripts/qa.sh ]; then
  bash .claude/skills/app-qa/scripts/qa.sh .
else
  echo "   (no shakedown/app-qa script found — run the shakedown skill manually before shipping)"
fi

if [ "$MODE" != "--ship" ]; then
  echo "== check only. Re-run with:  --ship \"Add <name> (<address>)\"  to commit + OTA. =="
  exit 0
fi

echo "== 3/ commit =="
git add data assets docs templates .claude 2>/dev/null || true
if git diff --cached --quiet; then
  echo "   nothing staged to commit"
else
  git commit -F - <<EOF
$MSG

Co-Authored-By: Claude Opus 4.8 <noreply@anthropic.com>
EOF
fi

echo "== 4/ ship OTA → channel $CHANNEL =="
eas update --branch "$CHANNEL" --message "$MSG"
echo "== shipped. Reaches the phone on next launch. =="
