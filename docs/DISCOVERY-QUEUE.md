# Discovery queue — buildings to add next

A ranked list of candidate Tel Aviv buildings to research and add, organised by neighbourhood/street. The standing
**discovery** runs (a few a week, see `templates/DISCOVERY-PROMPT.md`) pop the top unclaimed candidate, run the full
`/add-building` flow on it in a fresh session, then top this queue back up from the neighbourhood.

**These are leads, not facts.** Each row is a candidate to *verify* — existence, exact address, and that it is not
already in the Atlas (`npm run q -- grep <street>`). **Architect and year are never assumed from this file**; they are
hunted in the session (Part M ladder, graded A–E). The "why (to verify)" column is a reason to look, nothing more.

Status: `queued` · `claimed <date>` (a session is running it) · `done <id>` · `skipped <reason>`.

> Neighbourhoods are ranked so the oldest fabric comes first — Neve Tzedek, Lev Ha'ir and the Kerem are likeliest to
> carry **period photographs, postcards and etchings**, which is where the image-depth pass (#4) pays off most.

## Neve Tzedek (pre-1909 fabric; richest for period imagery)
| Rank | Candidate (address / name) | Why (to verify) | Status |
|---|---|---|---|
| 1 | Rokach House, Shimon Rokach St 36 | Founder's house (1887), museum — abundant period photos/postcards | done 76 |
| 2 | Nachum Gutman Museum / Writers' House, Shimon Rokach St 21 | Early Neve Tzedek house, well documented | queued |
| 3 | Suzanne Dellal courtyard schools (Alliance / Talmud Torah), Yechieli St | 1890s–1900s school buildings, landmark courtyard | queued |
| 4 | Chelouche family house, Neve Tzedek | One of the first Ahuzat Bayit-era houses; Chelouche dynasty | queued |
| 5 | Eden Cinema, Lilienblum / Pines corner | First cinema (1914) — heavy photographic record | queued |

## Lev Ha'ir / Lilienblum (first business district)
| Rank | Candidate | Why (to verify) | Status |
|---|---|---|---|
| 1 | Anglo-Palestine Bank, Lilienblum St | First bank street — early commercial fabric, period photos | queued |
| 2 | Herzl St early houses (the first planned street) | Ahuzat Bayit origins; many demolished, strong archival imagery | queued |
| 3 | Shalom Tower site / Gymnasia Herzliya (lost) | Demolished landmark — candidate "lost building" entry, rich etchings/photos | queued |

## White City core (Bauhaus, Dizengoff / Zamenhof / Frishman / Frug)
| Rank | Candidate | Why (to verify) | Status |
|---|---|---|---|
| 1 | Thermometer House, Frug St | Iconic modernist stairwell window | queued |
| 2 | Recanati House (White City) | Listed International Style | queued |
| 3 | Zamenhof / Dizengoff Circle frontages not yet held | Averbuch circle context (Dizengoff Sq is #18) | queued |

## Rothschild / Herzl spine (extend existing coverage)
| Rank | Candidate | Why (to verify) | Status |
|---|---|---|---|
| 1 | Independence Hall / Beit Dizengoff, Rothschild Blvd 16 | Landmark of the lower boulevard (the city's founding house); very rich photographic/press record | queued |
| 2 | Haganah House, Rothschild Blvd 23 | Listed landmark / museum on the early boulevard; strong archival imagery | queued |
| 3 | Rothschild Blvd 12→~45 run (to the Sheinkin junction) | Fill the early-boulevard stretch above held no. 12 up to where Rothschild meets Sheinkin — eclectic → early-modernist fronts; dedupe each number in-session (held: 9, 55, 63, 79, 81) | queued |
| 4 | Nahalat Binyamin pedestrian street frontages | Eclectic commercial fabric | queued |

## Kerem HaTeimanim / Jaffa edge (older, photogenic)
| Rank | Candidate | Why (to verify) | Status |
|---|---|---|---|
| 1 | HaTachana (the old railway station complex), Jaffa edge | Ottoman-era, abundant historic photography | queued |
| 2 | Kerem HaTeimanim early houses | Pre-plan village fabric | queued |

---

### Named by Oren (running now as their own `/add-building` sessions — not discovery picks)
- Pines 2 · Pines 10 · Degania 19 · Yehuda HaLevi 11

### How to top up (in the discovery session, when a neighbourhood has < 3 queued)
Sweep one neighbourhood: walk its notable streets (municipal conservation list, the White City UNESCO inventory, the
"Batim min haChol" / conservation registers, Street View), list candidate addresses not already in `npm run q -- list`,
and add 3–5 rows with a one-line "why (to verify)". Do not assert architect or year here.
