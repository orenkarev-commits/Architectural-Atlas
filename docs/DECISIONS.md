# Tel Aviv Architectural Atlas: decisions

Newest first. What was decided, why, and who decided. These win over any skill.

| Date | Decision | Why |
|---|---|---|
| 2027-01-01 | Type: expo | TestFlight distribution + native; see BRIEF.md |
| 2027-01-01 | Every building page gains image depth (period photos, drawings, etchings) — baked into the add-building runbook + backfilled across existing pages | London Atlas standard; pages should show, not only tell |
| 2027-01-01 | A standing discovery system keeps adding buildings a few times a week from a ranked neighbourhood/street queue, each in its own fresh `/add-building` session | Grow the Atlas without Oren having to name each building; keep per-session token cost low |
| 2027-01-01 | Building pages use one consistent type scale — no mixed font sizes within a page | Readability; flagged by Oren 2027-01-01 |
| 2026-12-18 | Data is one record per file behind a generated index; query with `npm run q` | Token discipline (standing rule 3) |
| (ongoing) | No authored 3D models for TLV yet — collect drawings, do façade-elevation only | Decision recorded in ADD-BUILDING runbook Stage 5 |
