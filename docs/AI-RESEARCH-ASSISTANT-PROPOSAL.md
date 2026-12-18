# Atlas Research Assistant — technical implementation proposal

*Draft 2026-11-25. Investigation + recommendation only — no application code changed.*

A conversational, sourced research assistant inside the Atlas, replacing the passive
"What is that building?" search with natural-language Q&A over **only** the Atlas's own
knowledge, reusable across the Tel Aviv and London atlases.

---

## 1. What exists today (inspection)

**Stack.** React Native + Expo (SDK 54), `expo-router`, TypeScript. Ships to iOS via EAS
Build/Submit and updates over-the-air via `eas update` (channel `preview`, runtime
`appVersion`). **No backend, no database, no server** — it is a pure client app. Web export
works (`expo export --platform web`), and **EAS Hosting** (Cloudflare Workers runtime, with
`+api.ts` API routes) is available to this account and already a skill in the repo.

**Where the data lives.** Everything is hand-authored, typed TypeScript modules under `data/`:

| File | Content | Approx size |
|------|---------|-------------|
| `data/buildings.ts` | 68 buildings: name, architect, year, style, address, geo/resolved lat-lng, `image`, `whyItMatters`, `materials`, `styleNote`, `timeline[]` | the bulk |
| `data/architects.ts` | ~28 architect bios: born, education, active, bio prose, `works[]` | large |
| `data/terms.ts` | 455 dictionary terms: term, category, definition, `seenAt[]` | large |
| `data/stories.ts` | per-building narrative stories | medium |
| `data/plans.ts` | archival plans/elevations per building id | (images) |
| `data/styles.ts`, `data/portraits.ts`, `data/mapTours.ts` | styles/periods, portraits, tours | small |
| `lib/search.ts` | existing **keyword** suggester over buildings + architects | — |

**Key facts for the design:**
- The corpus is **small**: ~68 + ~28 + 455 + stories ≈ a few hundred records. As plain text
  (names, prose, metadata, minus images) it is on the order of **~150–400 KB** — comfortably
  within a single model context window.
- It is **already relational**: a building references its architect by name; an architect
  lists `works[]`; terms list `seenAt[]` buildings; styles map to periods. Relationships are
  deterministic, not fuzzy.
- It is **already typed and curated**, with the Atlas's evidence discipline (VERIFIED /
  STRONGLY SUPPORTED / REPORTED / INFERRED / UNKNOWN) baked into the prose and the research
  method. "Never fabricate" is already the house rule.
- Images are `require()`d binaries — they are **not** part of the text knowledge and must be
  stripped from any knowledge payload.

**Can the existing data be used directly?** Almost. It is TS (with `require()` image imports
and types), so it can't be `JSON.parse`d as-is. A tiny **build step** (`ts-node`/`tsx` script,
or an `+api.ts` that imports the modules) serializes the records to a clean JSON **knowledge
base** (text fields + ids + lat-lng, images dropped). This runs at deploy time; the source of
truth stays the `data/*.ts` modules (and the Obsidian vault mirror).

---

## 2. Recommended architecture (simplest that meets every requirement)

> **Structured retrieval + full-context answering over a compiled JSON KB, behind a thin
> EAS Hosting API route that calls Claude with prompt caching. No vector database.**

Because the whole KB fits in context, **you do not need embeddings/RAG**. That removes the
most expensive and most error-prone part of a typical "chat with your data" build (a vector
store, an embedding pipeline, chunking, and retrieval that can miss or hallucinate). Instead:

```
 App (RN/Expo)                 EAS Hosting  (+api.ts, Cloudflare Worker)         Anthropic API
 ┌───────────────┐   POST /api/ask      ┌────────────────────────────┐
 │ chat UI where │ ───────────────────▶ │ 1 load compiled KB (JSON)  │
 │ the search bar│   {q, collection,    │ 2 system prompt: KB digest │ ──▶ Claude (Sonnet/Haiku)
 │ is now        │     history}         │    + rules + evidence labels│      with prompt caching
 │               │ ◀─────────────────── │ 3 tools: queryByArchitect,  │ ◀── structured JSON
 │ renders answer│   {answer,           │    byStyle/period, getRecord│
 │ + record cards│    citations[],      │ 4 validate citations exist │
 │ + map focus   │    mapFocus[]}       │ 5 return typed JSON         │
 └───────────────┘                      └────────────────────────────┘
```

**Two layers of grounding (this is what makes it accurate):**
1. **A compact index of every record in the system prompt** — for each building/architect/
   term: id, name, key metadata, and a one-line abstract. ~30–60 KB of tokens, **prompt-cached**
   so it's near-free after the first call. The model can answer most questions directly from
   this and must cite record ids.
2. **Deterministic query tools** for relationships and detail: `getBuilding(id)`,
   `getArchitect(name)`, `buildingsByArchitect`, `buildingsByStyle`, `buildingsByPeriod`,
   `architectsByInstitution`, `searchText(q)`. These return exact rows from the KB, so
   "all buildings by Joseph Berlin" or "architects who studied in Vienna" are answered by data,
   not by guesswork.

**Why not pure RAG / semantic search?** Semantic search shines when the corpus is too big for
context and questions are fuzzy. Here the corpus is tiny and the hardest questions are
*relational* (by architect, by period, by institution) — exactly what deterministic queries
answer perfectly and embeddings answer only approximately. RAG would add cost and a failure
mode (wrong chunks retrieved) for no benefit at this size.

### Comparison

| Approach | Accuracy on this KB | Build cost | Run cost | Hallucination risk | Verdict |
|---|---|---|---|---|---|
| **Direct query only** (no LLM) | exact but not conversational | low | ~0 | none | too rigid for NL |
| **Full-context + tools (recommended)** | high; relational = exact | low | low (cached) | low (tool-grounded + cited) | **✅ start here** |
| **Semantic / RAG** | good for fuzzy, weaker on relations | high (embeddings, store) | medium | medium (bad retrieval) | overkill now |
| **Hybrid** (keyword/vector prefilter → context) | high at large scale | high | medium | low | **only when KB outgrows context** |

Recommendation: ship **full-context + tools** now; keep a clean seam so a retrieval prefilter
can be added later if either atlas grows past the context budget.

---

## 3. Meeting each requirement

1. **KB-only, no external knowledge** — the API route is the *only* data path; the system
   prompt forbids outside knowledge and web search; tools read only the compiled KB. An
   optional `allowExternal` flag (default off) gates any future web use.
2. **Search across all records/metadata** — the KB includes every field already listed; the
   index + `searchText` tool cover name, architect, year, style, materials, location, terms.
3. **Relationships** — the deterministic tools resolve by-architect, by-period, by-style,
   by-institution precisely from the typed links already in the data.
4. **References/links to records** — responses are **structured JSON**:
   `{ answer, citations: [{type:'building'|'architect'|'term', id, name}], mapFocus:[buildingId] }`.
   The app renders each citation as a tappable building/architect card (reusing existing
   `BuildingRow` / `ArchitectRow` and the `/locating` → `/building/[id]` route) and can focus
   the map.
5. **Fact vs inference vs missing, never fabricate** — enforced three ways: (a) the KB carries
   the Atlas's own evidence labels; (b) the system prompt requires every claim to cite a record
   id and to answer "not documented in the Atlas" when absent; (c) the API route **validates**
   that every cited id exists before returning — an uncited or invalid-id answer is rejected/
   retried. This is belt-and-braces, not prompt-faith alone.
6. **Native chat, integrated** — the existing search bar becomes a chat input; a lightweight
   in-app conversation view (bubbles + inline record cards) using the current design system
   (MotionGradient, glass, Bauhaus icons). No third-party chat widget.
7. **Reusable across atlases** — the API route is collection-agnostic: `collection:
   'tel-aviv' | 'london'` selects which compiled KB + profile to load. The Tel Aviv and London
   repos each compile their own `data/*` to a KB JSON and share the same endpoint/code
   (or deploy their own instance of it). Prompt, tools, response schema, and UI are shared.

---

## 4. What to reuse vs build

**Reuse:** all `data/*.ts` (source of truth), the typed models, `lib/search.ts` logic (as the
`searchText` tool and as an offline fallback), the routes/cards for rendering citations, the
design system, EAS Hosting + `eas update` for delivery.

**Build (small):**
- `scripts/compile-kb.ts` — serialize `data/*` → `assets/kb/<collection>.json` (text only).
- `app/api/ask+api.ts` — the EAS Hosting endpoint: load KB, build cached system prompt, call
  Claude with tools, validate citations, return typed JSON.
- `lib/assistant.ts` + a chat screen/component — client calls `/api/ask`, renders answer +
  cards, wires `mapFocus` to the map and `/building/[id]`.
- A shared `assistant-core` module (prompt, tools, schema, validator) usable by both atlases.

---

## 5. APIs, security, cost

- **API:** Anthropic Messages API with **tool use** and **prompt caching**. Model: start with
  **Claude Haiku** (cheap, fast, enough for grounded lookup); use **Sonnet** if answer quality
  on nuanced questions needs it. Knowledge cutoff irrelevant — it answers only from the KB.
- **Security:** the Anthropic key lives **only** as an EAS Hosting environment secret — never
  bundled in the app. The endpoint is public (the search bar is public), so add **rate
  limiting** (per-IP/day) and a simple shared app token; cap `max_tokens` and history length to
  bound spend. No personal data is sent.
- **Cost (order of magnitude):** KB system prompt ~40 KB tokens, cached → cached-input priced
  at a fraction of normal input; each question adds a short uncached turn. With caching, a
  query costs **well under a cent**; even thousands of queries/month land in the **low single
  digits of dollars**. EAS Hosting for a thin Worker route is free/negligible. No vector DB
  cost. This is the cheapest viable design.

---

## 6. Answers → map & cards

The structured response carries `citations` and `mapFocus` (building ids). The app already has
everything to act on them: render each citation with `BuildingRow`/`ArchitectRow`; tapping
routes via `/locating` → `/building/[id]` (existing) or `/architects/[name]`; `mapFocus` drives
the map screen (which already accepts a focus param) to pan/zoom and drop the pins. So "show me
Dov Karmi's White City buildings" can answer in prose **and** light up the map + a card row —
no new map plumbing, just passing ids the map route already understands.

---

## 7. Problems / risks with the current architecture

- **No backend yet** — introducing one API route means adopting EAS Hosting (low effort; skill
  already present). Everything else stays client-side and offline.
- **TS data, not JSON** — needs the compile-KB step; trivial but must run on every deploy so the
  KB never drifts from `data/*`. (Tie it into the existing vault-sync discipline.)
- **Offline** — the chat needs network; it must degrade gracefully to the existing keyword
  search when offline. The rest of the app stays fully offline.
- **"Never fabricate" is probabilistic** — mitigated by tool-only data + mandatory citations +
  server-side id validation, but should be watched; a small eval set of known Q&A protects
  against regressions.
- **Abuse/cost on a public endpoint** — rate-limit + token + spend caps from day one.
- **Two repos** — Tel Aviv and London are separate projects (and must stay so). Share the
  assistant via a small published package or a copied `assistant-core` module; keep each KB in
  its own repo.

---

## 8. Recommended first step (when you approve building)

1. `scripts/compile-kb.ts` → emit `tel-aviv.json`; eyeball it.
2. `app/api/ask+api.ts` on EAS Hosting with the cached system prompt + the query tools +
   citation validation; test with curl.
3. Replace the search bar with the chat UI; render citations as cards; wire `mapFocus`.
4. Add rate-limit + token + a tiny eval set.
5. Extract `assistant-core` and point the London atlas at it.

Simplicity, low cost, maintainability, and multi-atlas reuse all favour this path; add
retrieval/RAG only if a collection later outgrows the context window.
