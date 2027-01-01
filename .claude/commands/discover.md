---
description: Pick the next candidate from the discovery queue, research it completely, add it to the Atlas and ship it over the air (one building per session)
argument-hint: (none — picks the top queued candidate) [optional neighbourhood to prefer]
---
Discovery run. $ARGUMENTS

No address is given — you choose the next building yourself. Follow `templates/DISCOVERY-PROMPT.md` in full: take the
top `queued` candidate from `docs/DISCOVERY-QUEUE.md` (preferring the neighbourhood in $ARGUMENTS if one is named),
mark it `claimed`, verify it's real and not already in the Atlas, then run `templates/ADD-BUILDING-PROMPT.md` end to
end for it — including Stage 4 period pictures — and ship it with `bash scripts/publish_building.sh --ship "Add <name>
(<address>)"`. Close the queue row `done <id>`, top the neighbourhood back up to 3+ candidates if needed, then report
and stop.
