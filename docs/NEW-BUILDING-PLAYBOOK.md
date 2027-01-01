# New Building — Full Research & Production Playbook

*Everything we search for, decide, and produce when a building enters the Architectural Atlas, and every skill and model we use to do it. Tel Aviv is the primary city; the same spine serves London (swap the city adapter and sources).*

---

## 0. Principles (never broken)

- **Never invent a fact.** Materials, structure, date and architect are stated only when a source names them for *this* building — never inferred from era, style or personnel. Unknown is written "Not yet documented".
- **Every fact carries a source and an evidence label:** VERIFIED · STRONGLY SUPPORTED · REPORTED · INFERRED · UNKNOWN · CONFLICTING. REPORTED claims are attributed in the prose.
- **The architect and the exact year come first**, every pass. "Unknown" is never final. Both are shown in the app as headline facts, with their status.
- **Attribution grades A–E:** A = a document names them for this building · B = strong independent evidence · C = sister-building/office inference · D = secondary claim only · E = a guess (never written in). Never infer an architect from style. A strong-but-unconfirmed name is shown as `"Name (attributed)"`.
- **Record what is written; keep normalising separate.** An unreadable signature is `[unclear]` with candidate readings. Verify every OCR hit on the page image before using it (Hebrew OCR confuses ט/פ, ד/ר, ה/ח, ו/ז).
- **Secular-city focus** — architecture, architects and the growth of the secular city; keep religious content minimal.
- **Mirror every `data/*.ts` change to the Obsidian vault in the same pass.** App-only edits desync the source of truth.
- **Gates before shipping:** `tsc --noEmit` clean, and app-qa with **0 HIGH**. Ask before committing, pushing, downloading archive material, or spending credits/builds.

---

## 1. Identify & de-duplicate

- [ ] Run `npm run q -- building <name>` and `npm run q -- grep <street>` for the name **and** the address (and every street on a corner file) — "enrich" always means it already exists.
- [ ] Capture the address, **Gush / Helka** (block/parcel), and every address the archive file lists (corner buildings file under one address).
- [ ] Note the Handasa **file / folder id**.

## 2. The architect + exact year hunt — Part M ladder

Work rung by rung; log every rung **including negatives** in the vault `Research/Architect Hunt — Part M log and archive requests`.

- [ ] **M1 — the drawing:** title block, every signature (owner בעל הבית vs plan-author מחבר התכניות), the builder, the engineer. Read at full resolution.
- [ ] **M2 — municipal & press notices** (permit dates, completion certificates, newspaper notices).
- [ ] **M3 — the professional press** of the period.
- [ ] **M4 — the architecture archives** (write requests; log them).
- [ ] **M5 — conservation files & the municipal typical-details catalogues.** The **Eclectic volume 1920–1930** (`tel-aviv.gov.il/Forms/הסגנון האקלקטי.pdf`) names the architect or "לא ידוע" per building — search its text, then read the hit on the rendered page. Look for the International-Style volume too.
- [ ] **M6 — people & offices** (partners, offices, family).
- [ ] **M7 — close the loop** (reconcile conflicting claims; grade).
- [ ] **Exact year** from the permit / completion certificate — stage it (permit date vs completion), never a drawing's own date assumed as the build year.

## 3. Life of the building

- [ ] Governance / heritage timeline; conservation status (plan **2650ב**, rooftop additions, **TAMA 38**).
- [ ] Construction date **by stage** (permit → built → completed).
- [ ] Owners, clients, developers, occupants; original and later **uses**.
- [ ] Alterations, additions, later signed sheets; any **redevelopment** (modern permits) and whether the original fabric survives.
- [ ] A short, dated **timeline** for the app (`timeline[]`).

## 4. Materials & construction

- [ ] Name materials **only when sourced for this building** (the Beit HaTe'omim lesson: exposed silicate brick, not "plausible" reinforced concrete).
- [ ] Watch the TLV markers: **kurkar** (coastal sandstone), **silicate brick**, **reinforced concrete**, plaster, local cement; apply "not before" dating markers.
- [ ] Read structure from the **sections** (frame, pilotis, footings) when present.

## 5. Why it matters (significance)

- [ ] `whyItMatters` — significance, context, lineage, comparison (an architectural-historian's method via `atlas-publisher`).
- [ ] **Innovations = true firsts only** (tested, not loose claims).
- [ ] `whyItMatters` must **not** repeat the Story (different fields, different jobs).

## 6. Stories (the human layer)

- [ ] The building's **Story** — the hidden human/技術 episode, in the fixed narrative order, one voice.
- [ ] Any "Ask the Architect" line / sourced quote.

## 7. Drawings — plans, elevations, sections, details

- [ ] Pull **ALL** Handasa sheets for the file, including the undated **1/1/1900** sheets — verify before saying none exist.
- [ ] **Verify what is actually drawn** — a sheet labelled "plan" may be **sections** or an **elevation** (confirm visually; tags lie).
- [ ] Collect: every **floor plan**, **elevation(s)**, **section(s)**, **site/roof plan**, joinery/detail sheets.
- [ ] **Date non-original sheets**; where the original wasn't digitised, show the oldest available and say so in the caption.
- [ ] Record provenance and rights for every sheet (vault `Plans/`).
- [ ] Note **unique details** (strip/thermometer windows, pilotis, brise-soleil, deep/curved balconies, stairwell façade, Bezalel tiles, rusticated base, parapet/cornice, roof form).

## 8. Photographs

- [ ] Historic photos (archives, Library of Congress "Air Views", national collections) — provenance + rights recorded in `App/Photo Credits`.
- [ ] Field photos (own) — Oren holds the rights; don't hold them back from the app; still credit.
- [ ] Street View / Google Earth are **look-only**: read several positions and every capture date; never capture, edit or upload a Google image.
- [ ] Any **AI restoration** is an **illustration** — captioned as such, the original kept beside it, inventions listed, never used as evidence.

## 9. Façade + 3D-model readiness

> **TLV does not author 3D models yet** — skip `3d-arch-model` for Tel Aviv buildings. Do the façade work below
> (`facade-elevation` + "Reading the front" in `data/fieldGuides.ts`), and **collect** the drawings so a model can be
> built later. The readiness notes below record what each sheet combination *would* allow when we start modelling.

- [ ] **Façade:** straighten the front photo with `facade-elevation` into `intake/<date>-<slug>-facade/`; record the
      numbered "Reading the front" annotations in `data/fieldGuides.ts`.
- [ ] **Plan + elevation present →** (future) full turnable, exploded storey-by-storey model (`3d-arch-model`).
- [ ] Elevation only → façade/massing. Plan only → exploded plans/massing. Section only → structure/heights.
- [ ] Trace at the drawing's own resolution (`trace_fine` keeps wall thickness, curves, partitions, door swings); only doors to the outside are modelled; flag every inference.
- [ ] Capture from photos/video where drawings are missing (`photo-model` / Object Capture).

## 10. Context / neighbours

- [ ] Footprints and heights of adjacent buildings (survey, site plan, Google Earth top-down) for the model's `context` — flag heights counted from storeys.
- [ ] Through-lines: sister buildings, same office, same block/Gush, facing pairs.

---

## 11. The toolkit — every skill & model we have

### Research & reading
- **building-historian** — the research engine; full historic record in any city, with built-in **Tel Aviv (Handasa, Gush/Helka, Hebrew sources)** and **London (district surveyors, drainage plans, estate leases, rate books, directories, OS/Goad maps, former street names)** adapters; reads fabric from photos to date and phase; hands dossiers to atlas-publisher.
- **handasa-research** — the Tel Aviv Handasa archive method (Part L lessons, Part M ladder), read scans at full resolution, structured secondary cross-source loop, firsts/story mining.
- **source-research** — find & verify to a cited, evidence-labelled answer; read/OCR any document or PDF; read & georeference historic maps; read technical drawings; attribute (roles, grades A–E); date by stages and brackets.
- **architectural-knowledge** (Architectural Intelligence) — interpret photos, drawings and scans with provenance; OCR with boxes; terminology, materials, assemblies and performance; illustrated dictionary plates; the "Reading the front" method.

### Writing (one voice)
- **atlas-publisher** — confirmed dossier → publishable architectural-history prose (entries, Story, timeline, bios, captions, through-lines) with a significance method and a narrative-craft toolkit; final edit pass. Run only after facts are confirmed.
- **atlas-generator** — the older one-voice writer (superseded for new work by atlas-publisher).
- **tel-aviv-language** — the sourced TLV dictionary (periods, elements, materials, plans/bylaws, Hebrew↔English), every entry evidence-labelled; the app's `data/terms.ts` / `data/styles.ts` are the house voice. "International Style, strongly shaped by the Bauhaus"; never "stripped modernism".

### Drawing & modelling
- **3d-arch-model** — archive drawings → clean interactive line-and-tone axonometric that turns in 90° steps and comes apart storey by storey, each floor cut at 1.20 m; `trace_fine` keeps wall thickness/curves/partitions/door swings; `facade.py` / `elev_check.py` overlays.
- **facade-elevation** — straightened, scaled façade from a photo; optional AI "as originally built" restoration (illustration only); depth map shows balconies and recesses.
- **photo-model** — see/understand/rebuild any object from photos or video (Apple **Object Capture** photogrammetry on the Mac); evidence-disciplined reading; measured profiles/sections; "look-deeply" close-up sweep + `profile.py` before/after.

### Local vision models (on the Mac, no upload, no credits — installed 2026-12-03)
Runner: `~/.local/share/atlas-ml/bin/python <library>/skills/photo-model/scripts/vision.py <cmd>`.
- **SAM 2.1** (`mask`/`batchmask`) — cut a subject out of a photo/frame (façade behind trees) — *aid only*.
- **Depth Anything V2** (`depth`) — which parts project or recede (bays, balconies, mouldings) — **INFERRED, relative, never a dimension**.
- **Florence-2** (`describe`) — draft feature list / objects / OCR boxes — **DRAFT: check every item on the photo; it invents materials — strike them**; no Hebrew.
- **Real-ESRGAN x4** (`upscale`) — aim the eye at faint stamps/figures — **ENHANCED, never evidence**.
- Hebrew OCR: Florence-2 and Apple Vision can't read it; read Hebrew directly (Tesseract `heb` pending).

### App, chat, QA, design
- **atlas-chat** — the on-device natural-language "Ask the Atlas": loose/misspelled/Hebrew/English, follow-ups ("the one next to it", "he", "it"), one clarifying question, refuses to guess; answers only from `data/*.ts`; no server/model/key.
- **app-qa** — scripted QA (types, assets, text, config) before every report/commit/OTA/build; **no HIGH ships** (bundles break-ui, unslop, tel-aviv-language, impeccable, eas-simulator as later passes).
- **d3-viz** — bespoke interactive data/geo visualisations (the growth map, journeys map).
- **web-asset-generator** — favicons, app icons, social/OG images.
- **ui-craft, motion, expo-* (overview/router/native-ui/ui/design-system), eas-hosting, unslop** — the app's design, motion, native UI, routing, hosting and de-slop passes.

---

## 12. Deliverables — what actually ships per building

- [ ] `data/buildings/<id>.ts` (then `npm run data-index`) — the entry: name, architect (+status), year (+status), style, address, resolved geo, `whyItMatters`, `materials`, `timeline[]`, thread/innovations, image.
- [ ] `data/plans.ts` — every plan/elevation (and section/site) sheet, dated, captioned with provenance; `assets/images/plans/…` (+ raw sources).
- [ ] `data/architects/<name-slug>.ts` — a researched bio (+ portrait if confirmed) for **every architect named**; fields with no source say "Not yet documented".
- [ ] `data/stories/<id>.ts` — the Story; `data/terms.ts` — any new dictionary term (seenAt only buildings we hold); `data/journeys.ts` — the architect's journey if new.
- [ ] **Vault mirrors (same pass):** `Buildings/<id> …`, `Architects/…`, `Plans — Index`, `Research/Architect Hunt … (Part M log)`, `App/Photo Credits`.
- [ ] App shows architect **and** exact year as headline facts, with status (confirmed / attributed / not yet documented).
- [ ] Gates: `tsc --noEmit -p .` clean · app-qa **0 HIGH** · one real "Ask the Atlas" conversation if the data changed.
- [ ] **Do not** commit, push, or run `eas` without Oren. Ship OTA-safe JS/asset changes when approved; batch native changes for a deliberate TestFlight build.

---

*Keep improving this playbook: every new source, method, trap or skill learned on a building folds back into the relevant skill and into this file, and the primary + secondary source lists keep growing. A new building starts a **new (intake) session**, routed TLV → `architectural-atlas`, London → `london-atlas`.*

---

## 13. Source register: every source we use, by tier

*Compiled 2026-12-04 from handasa-research (A3 + Part M), building-historian (Tel Aviv + London adapters, Parts S and P) and the standing memories. Facts come from **primary** sources. **Secondary** sources are verified upward and their citations followed. **Tertiary** sources are leads only and never the citation. Independence rule: ten pages copying one origin are **one** source. Log every source with its tier, and log the negatives too.*

### 13a. Tel Aviv: primary (facts are read off them)
| Source | Answers | Where / how |
|---|---|---|
| **Handasa** engineering archive (תיק בניין) | Permits, signed plans/elevations/sections, owner (בעל הבית) and plan-author (מחבר התכניות) signatures, engineer/builder, additions, completion docs | handasa.tel-aviv.gov.il, then `/Pages/SearchResultsAnonPageNew.aspx?folderId=<8-digit>`; sheets via the public `/api/files?id=<GUID>` |
| Handasa folder-metadata service | Gush/Helka, every address on the file, street codes | SharePoint `TlvList.svc/GetListItemsByFieldFilterStringWithQuery/…/מאפייני תיק בניין/…/LinkTitle/<folderId>` |
| **Completion certificate (תעודת גמר)** | Authoritative build year | Handasa file |
| Municipal planning database + Planning & Building / Conservation committee protocols | Statutory plans, rights, conservation provisions, decisions | tel-aviv.gov.il (Transparency DocLib), apps.land.gov.il (תב"ע takanonim), Tichnun Zamin (תכנון זמין) |
| **Conservation Plan 2650ב** (2008) and its list | Listed status, strict/regular conservation | tel-aviv.gov.il conservation dept |
| **Conservation file (תיק תיעוד)** | Historical chapter that usually names the architect from the permits | Conservation Dept or owners; sometimes attached to applications on apps.land.gov.il |
| **Municipal typical-details catalogues**: Eclectic 1920–1930 (`tel-aviv.gov.il/Forms/הסגנון האקלקטי.pdf`), and the International-Style volume (to find) | "שם האדריכל" per building, or "לא ידוע" | Search the text layer, then read the hit on the rendered page |
| **Yedioth Iriath Tel-Aviv (ידיעות עיריית תל אביב)**, the municipal bulletin | Permits, committee decisions, names | NLI `nli.org.il/en/newspapers/ytlv` |
| **NLI Historical Jewish Press** (Haaretz, Davar, Doar Hayom…) | Permit/tender/opening notices, architects' ads, owners' lives | `nli.org.il/he/newspapers/?a=q…&txq=…&dafyq=…&datyq=…`; open every hit (OCR ט/פ, ד/ר, ה/ח, ו/ז) |
| **Palestine Gazette** | Company and partnership notices naming architects' offices | Israel State Archives |
| **Israel State Archives** | Personal files, licences, Mandate records | archives.gov.il |
| **Central Zionist Archives** | Architects' and owners' personal files, immigration | zionistarchives.org.il |
| **National Library of Israel**: maps, photographs, ephemera | Dated photos, maps | nli.org.il |
| **Habinyan Bamizrah Hakarov (הבנין במזרח הקרוב)**, 1934–38 | New buildings with their architects | NLI/EPFL (digitisation still a LEAD) |
| Engineers' and architects' association bulletins | Members, works | NLI (LEAD) |
| **Azrieli Architectural Archive** (Tel Aviv Museum of Art / TAU) · **Israel Architecture Archive** (IAA, 9 Ahad Ha'am) · **Technion heritage archive** | Architects' own drawings and office records | By appointment: write a request and add it to `archive_request_list` |
| Overseas: Eliasaf Robinson Tel Aviv collection (Stanford) · OAC photographs & drawings from Israel 1930–50 · Library of Congress "Air Views" (Matson) | Ephemera with addresses, dated photos | Online catalogues |
| Dated historic photographs | Fabric, phases, signage | NLI, LoC, Pikiwiki, archives (record provenance in `App/Photo Credits`) |
| Own field photos (Oren) | Present fabric | Oren holds rights; credit |

### 13b. Tel Aviv: secondary (written later from primary; verify, follow citations)
- **Nitza Metzger-Szmuk, *Dwelling on the Dunes*** (2004); the **UNESCO White City nomination (1096)** (grade D until traced).
- **Ronny Schüler** and *Architects in Palestine 1918–1948* (2007): indexes architects and works.
- **Liebling Haus / White City Center**: detail catalogue of buildings for conservation (`lieblinghaus.org`, *not* whitecity.co.il).
- **Israel Council for Conservation of Heritage Sites**: shimur.org.
- **Yad Ben-Zvi**: ybz.org.il.
- **Street Signs**: streetsigns.co.il (plural *s*).
- **Project TLV**: project-tlv.info · **golden-lotus.co.il** · **Tel Aviv 100 (תל.אביב.פדיה)**: sites.google.com/a/tlv100.net/tlv100.
- Hamichlol / Hebrew Wikipedia articles *with cited sources* (follow the citations).
- Conservation architects' project pages and documentation files (e.g. Ben-Shalom, Mimarc, Eyal Architects, Amnon Bar-Or).
- Architectural journalism, period and modern: Haaretz, Xnet/Ynet, Calcalist, Globes, TheMarker, Jerusalem Post; design press (Wallpaper, Dezeen, Archello) for renovations and interiors.
- Academic theses and articles (Politecnico, Heidelberg *heritage* journal, Getty Keeping It Modern reports).
- **Property records** for renovations, interiors, unit splits and sales: Madlan, Yad2, nadlan.gov.il (Tax Authority deals). Record dates, prices and units, never owners' names. Agent copy is not evidence.

### 13c. Tel Aviv: tertiary (leads only, never the citation)
Google (Hebrew **and** English) and Google Books/Images · Wikipedia/Commons descriptions (a Commons *category* for the building is strong) · Facebook local-history groups · blogs and tours · Pikiwiki captions · listing and short-let photos · AI overviews · **Street View / Google Earth** (look only: read several positions and every capture date; never capture or publish).

### 13d. London: primary
OS 1:1056 / 1:2500 / 1:1250 and Goad (NLS, Layers of London, BL) · PO and Kelly's directories, plus early trade directories (Wakefield, Holden, Kent, Robson) · **District Surveyors' returns** · **borough drainage plans** · **rate books** and Land Tax / parish rates · estate leases and lease plans · **Middlesex Deeds Register** · LCC/MBW minutes and Building Act files · **The Builder**, **Building News**, *The Architect*, *British Architect*, *Academy Architecture*, *Illustrated London News* · **London Gazette** · census and electoral registers · Booth notebooks · MOH reports (Wellcome) · letters and diaries · TNA HO 144/334, IR 58/121 (Valuation Office) · Bomb Damage maps · fire-insurance registers (Sun, Hand in Hand, Royal Exchange) · wills and probate (PROB 11) · Horwood and Rocque · **RIBA Kalendar** and nomination papers · Old Bailey Proceedings (builders as prosecutors) · planning files (1948 →) · HM Land Registry price paid and the **EPC register** · dated photographs (LPA, HE Archive, Geograph).

### 13e. London: secondary
Survey of London · Pevsner *London* · Historic England list entries and research reports · conservation-area appraisals · Victoria County History · *Directory of British Architects 1834–1914* · Colvin, *Biographical Dictionary 1600–1840* · RIBA biographical files and RIBApix · architect monographs · Twentieth Century and Victorian Society casework · local history journals · Fairfield and Bebbington (street names) · *Architectural History*, *London Topographical Record* · parish histories (Ellis, Lysons) · modern press: AJ, BD, RIBA Journal, AR, Dezeen, Detail, AD, Country Life, The Modern House, World of Interiors · Rightmove, Zoopla and agents' particulars (link, don't republish).

### 13f. London: tertiary
Wikipedia/Commons descriptions · pub-history sites · then-and-now Flickr captions · Facebook local-history groups · blogs (everystreetinlondon etc.) · property and short-let listings · Google Books snippets · Layers of London user contributions · AI overviews.

### 13g. Discovery tools (they find records; cite the record they point to)
TNA Discovery API · archive.org full-text search and `_djvu.txt` · HathiTrust · Google Books (date-capped) · Wellcome IIIF · NLS tiles · Romantic London Horwood tiles · `building-historian/scripts/sweeps.py` (tna, fts, ia-grep, gazette, oldbailey, wellcome, tiles) · the NLI newspaper URL search · the Handasa metadata service.

### 13h. Photo archives & the newspaper-caption method (added 2027-01-01, Pines 10 run)
*Newspapers and local-history pages constantly republish dated archival photographs, and the **caption under each photo** routinely names the building, the architect and the year (e.g. ynetnews L-4559032 "A black and white tour of old Tel Aviv": "Shmuel David House, built 1923 by Zvi Tabachnik, 79 Allenby"; "Segalov House, 81 Allenby, Magidovitch 1933"). Mine the captions, then follow them to the source archive and cite that.*
- **Government Press Office (GPO / לע"מ)** photo archive — `gpophoto.gov.il`. Named Mandate/early-state photographers to search: **Zoltan Kluger**, **Fritz Cohen**, **David Eldan**, **Moshe Frieden/Milner**, **Pinn Hans**, **Yaakov Saar**. Captions give place + year. Primary for dated photographs.
- **Library of Congress — Matson / American-Colony "Air views of Palestine" & Tel-Aviv street views** — the item pages on `loc.gov` are **Cloudflare bot-gated (403 — do not try to defeat)**, but the **image CDN `tile.loc.gov` is open**. Fetch by the known path and, for full resolution, the **IIIF master**:
  - reference JPEG (≤1024 px): `https://tile.loc.gov/storage-services/service/pnp/matpc/<grp>/<id>v.jpg`
  - IIIF master (full res): identifier `master:pnp:matpc:<grp>/<id>u` → `https://tile.loc.gov/image-services/iiif/master:pnp:matpc:<grp>:<id>u/info.json` (gives true width, e.g. matpc17060 = 5350 px) then `/full/<w>,/0/default.jpg` or a `x,y,w,h` region crop. **Caveat (Pines 10):** 1930s Tel-Aviv obliques do **not** resolve a single Neve Tzedek plot — good for a *neighbourhood* built-by date, not for one house; never name a building off an oblique you can't georeference (no-fabrication rule).
- **Shai Rajoan — "White City – Tel Aviv" (העיר הלבנה – תל אביב)** Facebook collection (from 2013; ~45k followers; private collection + GPO + LoC + donated collections), plus other local-history photo pages/groups and the **"הצלמניה"** archive. Tertiary leads — read the caption, then verify the building and chase the cited source.
- **PikiWiki, Bitmuna, the Tel Aviv-Yafo municipal photo archive** — captioned period photos; search by street + number in Hebrew.
- **Municipal conservation building-card sets (כרטסת אתרים לשימור / נספח שימור – כרטיסי בניין)** — the per-neighbourhood conservation plans' appendices (e.g. plan **507-0214213 "תפרי נווה צדק מזרח"**, Tal Eyal Architecture, 2014) hold a **card per listed building with its construction date AND architect**. Hosted on the Land Authority planning DB: `https://apps.land.gov.il/IturTabotData/nispachim/telmer/<planId>/<nn>.pdf` (the NZ-east set = telmer **5009459**; vol `12_1.pdf` cards Ahad Ha'am 1–8, Shabazi 58–67, Rokach 13, Mendelstam 29). **Semi-primary.** Caveats: the server **rate-limits / drops connections** (http 000) on rapid requests — fetch one file at a time with long pauses, or via the Mavat/iplan plan page; and **only buildings selected for preservation are carded** — an un-listed house (Handasa metadata preservation booleans all False, e.g. Pines 10) will have no card. Find the plan covering a plot via Mavat/iplan or the Handasa conservation flag.

### 13i. Traps & access notes (added 2027-01-01)
- **`npm run q -- grep` is case-sensitive** — dedupe in the casing the data uses (title-case streets) **and** lowercase, plus `ls data/buildings/*.ts | sort -n` + `q -- list`; a single wrong-case grep returned "no duplicate" when two existed.
- **Bot gates:** `nli.org.il` (the Historical Jewish Press UI) and `loc.gov` item pages are behind Cloudflare human-checks. Do **not** solve them. Use the open CDNs where they exist (LoC `tile.loc.gov`), the web-indexed mirror (jpress via search), or flag a human-session scan.
- **~30% of Tel Aviv's pre-1948 building files were never digitised** and survive only on paper; the Handasa online file then opens only in the modern era (e.g. Pines 10 / file 01390220 starts 1989). The original permit — and often the only record of the original architect and year — needs an **in-person archive visit or a paid scan request** (flag for Oren; do not send unasked).

*Grow this register on every building. A new source or trap goes into the skill and into this list in the same pass.*
