# Discovery: add the next building to the Atlas on your own

**How to use it.** Start a **new session** in `~/Claude/architectural-atlas` (one building per session — cheap). Type
`/discover` (this file is loaded), or paste it. No address is given: you pick the next one from the queue. This is the
standing mechanism that grows the Atlas a few times a week without Oren naming each building.

## Your job
1. **Pick.** Open `docs/DISCOVERY-QUEUE.md`. Take the **top `queued` candidate** (highest neighbourhood, then rank).
   Mark its row `claimed <today>` and commit that one-line change so two sessions never grab the same lead.
2. **Verify it's real and new.** Confirm the building exists at that address; resolve the exact street number.
   Dedupe hard: `npm run q -- grep <street>` and `npm run q -- building <name>` for the name, the address, and every
   street on a corner. If it's already held → mark the row `skipped (already #<id>)`, pick the next one. If the lead
   turns out wrong (demolished with nothing to show, or not a building) → `skipped (<reason>)`, pick the next.
3. **Run the full building pipeline.** Follow `templates/ADD-BUILDING-PROMPT.md` end to end for this building:
   research (architect + exact year, Part M), the plot through time, the life of the building, **plans + period
   pictures** (Stage 4 — photos, etchings, engravings, maps into `data/pictures.ts`), façade-elevation, the writing,
   the app data + **vault mirror**, dictionary parity, and **ship it OTA**. No 3D model for TLV (collect drawings).
4. **Close the row.** Mark `done <id>` in the queue.
5. **Top up.** If the candidate's neighbourhood now has **fewer than 3** `queued` rows, do one neighbourhood sweep
   (see the queue's "How to top up") and add 3–5 fresh candidates with a one-line "why (to verify)". Do **not** assert
   architect or year in the queue.
6. **Stop.** One building per session. Report: which candidate, architect + year with grade, what shipped, what's
   still open, and the queue rows you changed. Then end — a later discovery run takes the next one.

## Standing rules (same as add-building)
- Never fabricate; every fact sourced and graded; architect + exact year hunted, "unknown" is a status not an answer.
- Pre-approved: downloading this building's research/pictures, committing, pushing, the OTA update. **Ask only for:**
  paid credits, messages to people/archives, a native `eas build`, anything outside the repo / skills library / vault.
- Mirror every `data/*.ts` change to the Obsidian vault in the same pass.
- `tsc` + `shakedown` (no HIGH) before shipping.
