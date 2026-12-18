# Intake queue — buildings waiting to be added

Run **each one as its own `/add-building` session** (cold, cheap) following `docs/NEW-BUILDING-PLAYBOOK.md`,
then reintroduce (merge) the result into the Atlas. Verify every intake — never represent an uninspected
source as reviewed. All 8 confirmed **new** (not already in `data/buildings.ts`) on 2026-12-11.

Source zip extracted at: `…/scratchpad/intake-zip/Architecture_Atlas_Selected_Records/`
(`json/`, `source_notes/`, `user_images/`). Re-extract from `~/Downloads/Tel_Aviv_Atlas_Requested_JSON_Records_and_Images.zip` if gone.

| # | Building | Address | Intake record (json/) | Photos / notes |
|---|---|---|---|---|
| 1 | Vogel House | Rothschild 12 | `Vogel_House_Rothschild_12.json` | panels; notes `Vogel_and_Schlossberg_Intake.md` |
| 2 | Hashmonaim 72 | HaHashmonaim 72 | `Hashmonaim_72.json` | `user_images/Hashmonaim_72/` (3). FIELD-ONLY — hunt architect/year, invent nothing. NOT the existing #85. |
| 3 | Beit Yosef Eliyahu Shlush (+ Café Carlton history) | Rothschild 9 / Herzl 5 | `Rothschild_9_Herzl_5_Beit_Yosef_Eliyahu_Shlush.json` (+ `Cafe_Carlton_Rothschild_9_Cafe_Atlas.json`) | Café = Story of this building, not a separate entry |
| 4 | Idelzak / Schlossberg House | Allenby 54 | `Idelzak_Schlossberg_House_Allenby_54.json` | panels; notes `Vogel_and_Schlossberg_Intake.md` |
| 5 | Rubinsky House | Sheinkin 65 | `Rubinsky_House_Sheinkin_65.json` | notes `Aginsky_and_Rubinsky_Intake.md`. Family-name coincidence with Brown–Rabinsky's developer Yosef Rubinsky — check if related. |
| 6 | Beit Aharon Shlush (compound) | 32 Shlush St | `32_Shlush_Street_Beit_Aharon_Shlush.json` | `user_images/Shlush_32/`. Residence/synagogue/factory; keep 1883 vs c.1891–92 correction. Shlush-family relative of #3. |
| 7 | Beit Shershevsky | Rothschild 92 | `Rothschild_92_Beit_Shershevsky.json` | — |
| 8 | Lifeguard Station | Geula 3 | `Geula_3_Tel_Aviv_Lifeguard_Station.json` | `user_images/Geula_3/`; notes `Geula_3_…Dossier.md`. Permit address mismatch + unverified as-built link stay explicit. |

Historic exhibition panels (shared, verify what each shows): `user_images/Historic_Exhibition_Panels/` (5).

**Status 2026-12-11:** queued; a batch spawned from the long app/dev session hit the out-of-credits / 5-hour
limit at step 1 (resets 05:40 Asia/Jerusalem). Run as individual `/add-building` sessions after reset.
