# Add a building to the Tel Aviv Architectural Atlas: the full prompt

**How to use it.** Start a **new session** in `~/Claude/architectural-atlas` (fresh sessions cost far less than long
ones — one building per session). Then either type `/add-building <address or name>` (this file is loaded for you), or
paste everything below the line and fill in the **Building** block. Attach photos if you have them.

---

## Building
- **Address / name:** {{ADDRESS}}
- **Photos / intake:** {{attached photos, a `docs/INTAKE-QUEUE.md` row + its JSON record, or "none"}}
- **What I already know or suspect:** {{a name, a date, a story, "none"}}
- **Ship when done:** yes (gate, commit, push and send it to the app over the air)

## Your job
Research this building completely, write it in the Atlas voice, model it in 3D where drawings allow, add it to the app,
and **ship it over the air to the phone**. Work every stage below in order, without stopping to ask anything you can
settle yourself. Then report what was found, what is still open, and what you shipped.

### Standing rules (these win)
1. **Read first:** the memory `handover_architectural_atlas`, `CLAUDE.md`, `docs/NEW-BUILDING-PLAYBOOK.md` (the full
   §1–12 checklist — this prompt is the staged runbook; the playbook is the exhaustive list), and `README`/app notes.
   Then load the skills **building-historian** (Tel Aviv / Handasa adapter), **source-research**, **atlas-publisher**,
   **tel-aviv-language**, **architectural-knowledge**, and (when drawings allow) **3d-arch-model**, **facade-elevation**,
   **photo-model**.
2. **Check it isn't already in the Atlas.** Run `npm run q -- building <name>` / `npm run q -- grep <street>` for the name, the address, and every street on a
   corner file (and the Gush/Helka). If it exists, enrich it; never duplicate.
3. **Never fabricate — and never represent an uninspected source as reviewed.** Every fact carries a source and an
   evidence label (VERIFIED · STRONGLY SUPPORTED · REPORTED · INFERRED · UNKNOWN · CONFLICTING). Materials, structure,
   date and architect are never inferred from style or era. "Unknown" is a status, not an answer: say what was searched
   and which archive item would close it.
4. **The architect and the exact year come first**, every pass — the hunt never closes (Part M ladder, graded A–E).
5. **Check every picture shows this building** (door number, plot position, neighbours). A photo of the house next door
   is worse than no photo.
6. **Images:** Oren holds the rights for personal use — use every picture found, with credit. Google Street View /
   Earth / Bing may be captured and used, with credit; never as evidence of original state.
7. **Pre-approved by this prompt:** downloading research material and pictures for THIS building, committing, pushing,
   and shipping the OTA update. **Ask only for:** paid credits (Google Flow, paid archives), sending messages to people
   or archives, a native `eas build` (not OTA), and anything outside `~/Claude/architectural-atlas`, the skills library,
   and the vault.
8. **Mirror every `data/*.ts` change to the Obsidian vault** at "/Users/orenkarev/Desktop/Obsidian /Architectural Atlas/"
   in the same pass.

### Stage 0 — intake
- Dedupe (rule 2). Resolve the **Gush/Helka** and the **Handasa file/folder id** (and every address a corner file lists).
- Geocode the front door to 5 decimals (`resolved` for the app).
- If there are photos, read the front with **architectural-knowledge**: storeys, bays, materials *as seen*, every
  feature in correct `tel-aviv-language` terms, alterations. Look with Google Street View (several positions and dates)
  and Google Earth 3D (front, back, roof) — notes only.

### Stage 1 — the plot through time
- Municipal GIS (year-built, parcel), historic aerials (1918/1930s/1945 Survey of Palestine, Library of Congress air
  views), and the Geddes/Kauffmann context. Record what stood before.

### Stage 2 — who & when (the hunt)
- Work the **Part M ladder M1→M7** and log every rung incl. negatives in the vault `Research/Architect Hunt — Part M
  log and archive requests`: M1 the drawing (title block, every signature — owner בעל הבית vs plan-author מחבר התכניות,
  builder, engineer); M2 municipal & press notices; M3 the professional press; M4 the architecture archives (write
  requests); M5 conservation files + the municipal typical-details catalogues (the **Eclectic 1920–1930** PDF names the
  architect or "לא ידוע"; search its text, read the hit on the page); M6 people & offices; M7 close the loop.
- NLI press search by URL; verify every OCR hit on the page image (Hebrew OCR confuses ט/פ, ד/ר, ה/ח, ו/ז).
- Cross-link every name (their other works, sister buildings). Test famous-name claims three ways or reject in writing.
- Grade A–E; date by stage (permit → built → completed), never a drawing's own date assumed as the build year.

### Stage 3 — the life of the building
- Owners/clients/occupants, original and later uses, alterations/additions, conservation status (plan 2650ב, rooftop
  additions, TAMA 38), any redevelopment and whether the original fabric survives. A dated `timeline[]`.

### Stage 4 — plans, elevations, period imagery and the façade
- **Drawings.** Pull **ALL** Handasa sheets for the file, including undated 1/1/1900. **Verify what is drawn** — a
  "plan" may be sections or an elevation. Collect every floor plan, elevation, section, site/roof plan, detail. Date
  non-original sheets; where the original wasn't digitised show the oldest and say so. Record provenance + rights
  (vault `Plans/`). These go in `data/plans.ts` (`plansFor[id]`).
- **Pictures — give the page depth (London-Atlas standard).** Gather *period and archival imagery* beyond the plans
  and add it to `data/pictures.ts` (`picturesFor[id]`, rendered as the building's gallery — see the #4 infra session
  if the file/component does not yet exist). For THIS building hunt, with sources + dates + rights + a `checked` note
  that it is this building:
  - **Historic photographs** — municipal/press/archive photos of the building when built or in earlier decades
    (NLI, municipal conservation file, Zoltan Kluger / national photo collections, newspaper photos, family/owner
    photos). These are the strongest depth.
  - **Etchings, engravings, drawings** — period illustrations, postcards, watercolours or engravings of the building
    or its immediate street where they exist (rare for 1920s–30s TLV, but check early plots, landmarks and the
    pre-1909 village fabric; Neve Tzedek / Kerem / Jaffa-edge buildings are likelier to have them).
  - **Historic maps & aerials** — Survey of Palestine sheets, the 1918/1930s/1945 air views, municipal GIS and the
    Geddes plan crop around the plot.
  - **Modern reference** — Google Street View (several positions + capture dates) and Google 3D front/rear/roof,
    credited and never used as evidence of the original state; Google Earth is look-only.
  - Each picture: `{ src, kind: 'photo'|'etching'|'engraving'|'drawing'|'map'|'aerial'|'postcard'|'streetview'|'model3d',
    caption, date, source, rights, checked }`. Assets under `assets/images/pictures/`. **Mirror to the vault**
    (`App/Photo Credits` + the building note). A picture of the house next door is worse than no picture (rule 5).
- Run **facade-elevation**: straighten the best frontal photo at true scale from the plan width; keep the original.

### Stage 5 — the façade (NO 3D model for TLV yet)
- **façade-elevation is mandatory — never skip it** (standing rule, Oren 2027-01-01). Every new building ships with a
  straightened façade at true scale and the original kept beside it. If no drawing gives scale, run it on the best
  frontal Street View / photo. This is required even though TLV does not author 3D models yet.
- The Atlas does **not** build authored 3D models for Tel Aviv buildings yet — **skip `3d-arch-model`.** Collect the
  drawings (Stage 4) so a model can be built later; do not author `model.json` for a TLV building.
- Run **facade-elevation** on the best frontal photo: straighten it at true scale from the plan width into
  `intake/<date>-<slug>-facade/` (keep `photo-original.jpg`). Read the front element by element with
  **architectural-knowledge** and record the building's **"Reading the front"** annotations in `data/fieldGuides.ts`
  (numbered pins on the photo/elevation, each a named feature in `tel-aviv-language` terms). Compare the straightened
  façade with the photo and fix what doesn't match. Google Flow AI restoration only with Oren's go-ahead (paid), kept
  as a labelled illustration beside the original.

### Stage 6 — the writing (atlas-publisher + tel-aviv-language)
- One voice; hedge every fact to its label; `whyItMatters` ≠ Story; Innovations = true firsts only. A researched bio for
  every architect named (fields with no source = "Not yet documented"). The Story in the fixed narrative order.

### Stage 7 — the app data (+ vault mirror, same pass)
- `data/buildings/<id>.ts` (next free id; then `npm run data-index`): name, architect (+status), year (+status), style, address, `resolved` geo,
  `whyItMatters`, `materials`, `timeline[]`, thread, image. `data/plans.ts` (every sheet, dated, captioned, provenance;
  assets under `assets/images/plans/`). `data/pictures.ts` (`picturesFor[id]` — every period photo, etching, engraving,
  map, aerial, Street View / 3D reference, each captioned, dated, sourced, rights-marked; assets under
  `assets/images/pictures/`). `data/architects/<name-slug>.ts` (bio + portrait if confirmed). `data/stories/<id>.ts`,
  `data/terms.ts` (seenAt only buildings we hold), `data/journeys.ts` (if a new architect).
- **Mirror all of it to the vault**: `Buildings/<id> …`, `Architects/…`, `Plans — Index`, the Part M log, `App/Photo
  Credits`.

### Stage 8 — dictionary & full-intake parity
- Every façade term exists in `data/terms.ts` / the architectural-knowledge glossary (add missing ones, sourced).
- Compare this building's fields with earlier Atlas buildings and fill each (materials, timeline, story, plans,
  architect bio, conservation, related buildings). A field searched with no result is recorded "searched, none found",
  never dropped.

### Stage 9 — ship it to the app
The Atlas also **auto-ships** to the `preview` OTA channel ~5×/day on any data change (`scripts/auto-update.sh`,
launchd `com.architecturalatlas.autoupdate`) — so a **committed** new building reaches that build on its own. To ship
immediately:
```bash
bash scripts/publish_building.sh --check                           # tsc + shakedown. Fix anything it reports.
bash scripts/publish_building.sh --ship "Add <name> (<address>)"   # tsc + shakedown + commit + eas update (OTA)
```
All new-building data is JS/assets → **OTA-safe**. **Channel note:** `publish_building.sh` and the auto-updater both
ship to `preview`; the newest TestFlight build (13, gifted chat) is on `v2`. Ship to whichever channel the phone's
installed build listens to (override with `ATLAS_CHANNEL=…`), and flag to Oren if `preview` and `v2` need reconciling.
A native `eas build` is only for native changes — never run one without asking.

### Stage 10 — report & grow the method
- Report: what was found; the architect and year, each with status/grade; the gaps, each with the archive item that
  would close it; the archive request list; negative results; what shipped.
- Fold new sources, search wording and traps into the skills; update the vault and memory.
