---
description: Research a Tel Aviv building completely and add it to the Architectural Atlas app, then ship it over the air (one building per session)
argument-hint: <address or name> [notes]
---
Building to add: $ARGUMENTS

Use any photos attached to this message, or a matching field capture / intake record (e.g. a row in `docs/INTAKE-QUEUE.md`,
or `~/Downloads/…` intake zip) if one matches this address.

Follow `templates/ADD-BUILDING-PROMPT.md` in full, stage 0 to stage 10, with that building as the address. Finish with
`bash scripts/publish_building.sh --ship "Add <name> (<address>)"` so it appears in the app over the air, then report.
