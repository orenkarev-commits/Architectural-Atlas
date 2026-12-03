// atlas-chat engine v0.1. A portable, on-device natural-language front layer.
// Source of truth: ~/Claude/skills-library/skills/atlas-chat/engine/chat.ts
// Copied into each app by scripts/install.sh; edit it in the library, then re-install.
//
// It never answers by itself. It turns a loose, misspelled, Hebrew/English, follow-up
// message into a clean question the app's own composer already handles. It resolves "it"
// and "the one next to it" from conversation memory, and asks one short question when the
// message truly could mean two things. No network, no model, no key.

export type Lang = 'he' | 'en';

export interface ChatEntity {
  /** Stable id, e.g. "b:12" or "a:Joseph Berlin". */
  key: string;
  kind: string; // 'building' | 'architect' | 'style' | 'term' | …
  /** The canonical name the composer recognises. */
  name: string;
  /** Extra names: nicknames, "Beit X" / "X House", Hebrew. Matched like the name. */
  aliases?: string[];
  /** Street names (matched weakly; a street alone is ambiguous). */
  streets?: string[];
  geo?: { lat: number; lng: number };
  /** A person entity ("he", "his") vs a thing ("it"). */
  person?: boolean;
  /** Entity key of the related person (a building's architect), for "who designed it". */
  related?: string[];
}

export interface ChatAdapter {
  entities: ChatEntity[];
  /** Hebrew (or other) phrase → English phrase, applied longest first. Lexical only. */
  phrases: [string, string][];
  /** Extra English vocabulary for spelling correction (terms, styles, intent words). */
  vocabulary?: string[];
  /** Wording for clarifying questions and the Hebrew lead line. */
  copy?: Partial<typeof DEFAULT_COPY>;
}

export interface ChatMemory {
  /** Most recent entities first. */
  focus: string[];
  /** A pending clarification: options the user can pick by number or name. */
  pending?: { options: string[]; question: string };
}

export interface Understood {
  lang: Lang;
  /** The rewritten English question for the app's composer. */
  rewritten: string;
  entities: ChatEntity[];
  /** Set when one short question should be asked instead of answering. */
  clarify?: { question: string; options: ChatEntity[] };
  /** Set when "next to it / nearby" resolved to a neighbour. */
  nearby?: { from: ChatEntity; to: ChatEntity; metres: number };
  /** Words that are neither in the corpus nor common English: likely a name the corpus lacks. */
  unknown: string[];
  /** What the engine did, for tests and debugging. */
  notes: string[];
}

const DEFAULT_COPY = {
  clarifyEn: (opts: string[]) => `Which one do you mean: ${listOr(opts)}?`,
  clarifyHe: (opts: string[]) => `לאיזה מהם הכוונה: ${opts.join(' / ')}?`,
  vagueEn: 'Which building, architect or style should I look up? A name, a street or a rough description is enough.',
  vagueHe: 'על איזה בניין, אדריכל או סגנון לחפש? מספיק שם, רחוב או תיאור כללי.',
  heLead: 'מתוך האטלס (הרשומות כתובות באנגלית):',
};

// ── text ────────────────────────────────────────────────────────────────────
const HEB = /[֐-׿]/;
export function detectLang(s: string): Lang {
  const he = (s.match(/[א-ת]/g) ?? []).length;
  const en = (s.match(/[a-zA-Z]/g) ?? []).length;
  return he > en ? 'he' : 'en';
}
export function fold(s: string): string {
  return s
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '') // Latin diacritics
    .replace(/[֑-ׇ]/g, '') // Hebrew niqqud and cantillation
    .replace(/ł/g, 'l').replace(/Ł/g, 'L')
    .replace(/[‘’`´׳']/g, "'").replace(/[“”״"]/g, '"')
    .replace(/[–—]/g, '-')
    .toLowerCase();
}
function esc(s: string) { return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }
function listOr(xs: string[]) { return xs.length <= 1 ? xs.join('') : `${xs.slice(0, -1).join(', ')} or ${xs[xs.length - 1]}`; }
function tokens(s: string): string[] { return fold(s).match(/[a-z0-9']+|[א-ת'"]+/g) ?? []; }

/** Damerau–Levenshtein distance with an early cut-off. */
export function editDistance(a: string, b: string, max = 2): number {
  if (Math.abs(a.length - b.length) > max) return max + 1;
  const d: number[][] = [];
  for (let i = 0; i <= a.length; i++) d[i] = [i];
  for (let j = 0; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) {
    let rowMin = Infinity;
    for (let j = 1; j <= b.length; j++) {
      const c = a[i - 1] === b[j - 1] ? 0 : 1;
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + c);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
      rowMin = Math.min(rowMin, d[i][j]);
    }
    if (rowMin > max) return max + 1;
  }
  return d[a.length][b.length];
}

function metres(a: { lat: number; lng: number }, b: { lat: number; lng: number }) {
  const R = 6371000, r = Math.PI / 180;
  const x = (b.lng - a.lng) * r * Math.cos(((a.lat + b.lat) / 2) * r), y = (b.lat - a.lat) * r;
  return Math.round(Math.sqrt(x * x + y * y) * R);
}

// ── the engine ──────────────────────────────────────────────────────────────
export function createChat(adapter: ChatAdapter) {
  const copy = { ...DEFAULT_COPY, ...(adapter.copy ?? {}) };
  // Hebrew (non-Latin) entity aliases translate straight to the canonical name, before
  // any single-word phrase can split them ("בית ביאליק" must not become "house Bialik").
  const entityPhrases: [string, string][] = adapter.entities.flatMap((e) => (e.aliases ?? []).filter((a) => HEB.test(a)).map((a) => [a, e.name] as [string, string]));
  const phrases = [...adapter.phrases, ...entityPhrases].map(([f, t]) => [fold(f), t] as [string, string]).sort((x, y) => y[0].length - x[0].length);
  const byKey = new Map(adapter.entities.map((e) => [e.key, e]));

  // Vocabulary for spelling correction: every word of every name, alias and street.
  const vocab = new Set<string>();
  const addWords = (s: string) => tokens(s).forEach((w) => { if (w.length >= 4 && !HEB.test(w)) vocab.add(w); });
  for (const e of adapter.entities) [e.name, ...(e.aliases ?? []), ...(e.streets ?? [])].forEach(addWords);
  (adapter.vocabulary ?? []).forEach(addWords);
  const vocabList = Array.from(vocab);

  function translate(s: string): string {
    let out = ` ${fold(s)} `;
    for (const [f, t] of phrases) {
      // Hebrew prefixes ה/ב/ל/ו/מ/ש/כ glue onto words: allow one in front.
      const pre = HEB.test(f) ? "(?:^|[\\s,.?!;:()\"'-])[הבלומשכ]?" : '(?:^|[^a-z0-9])';
      out = out.replace(new RegExp(`${pre}${esc(f)}(?=$|[^a-z0-9\\u05D0-\\u05EA])`, 'g'), (m) => `${m.match(/^[\s,.?!;:()"'-]?/)?.[0] ?? ' '}${t} `);
    }
    return out.replace(/\s+/g, ' ').trim();
  }

  function correct(s: string, notes: string[], unknown: string[] = []): string {
    // Only lower-case words: capitalised ones are canonical names the translation put in.
    return s.replace(/(?<![A-Za-z'])[a-z][a-z']{3,}(?![A-Za-z'])/g, (w) => {
      if (vocab.has(w) || COMMON.has(w)) return w;
      const max = w.length >= 7 ? 2 : 1;
      let best = '', bestD = max + 1;
      for (const v of vocabList) {
        const d = editDistance(w, v, max);
        if (d < bestD || (d === bestD && best && v.length === w.length)) { best = v; bestD = d; }
      }
      if (best && bestD <= max) { notes.push(`spelling: ${w} → ${best}`); return best; }
      unknown.push(w);
      return w;
    });
  }

  /** Score every entity against the (translated, corrected) text. */
  const flat = (s: string) => fold(s).replace(/'/g, '');
  function match(text: string) {
    const t = ` ${flat(text)} `;
    const hits: { e: ChatEntity; score: number; via: 'name' | 'street' | 'word' }[] = [];
    for (const e of adapter.entities) {
      let score = 0, via: 'name' | 'street' | 'word' = 'word';
      for (const n of [e.name, ...(e.aliases ?? [])]) {
        const fn = flat(n).replace(/\s*\(.*?\)\s*/g, ' ').trim();
        if (fn.length >= 3 && new RegExp(`[^a-z0-9]${esc(fn)}[^a-z0-9]`).test(t)) {
          const s = 100 + fn.length; if (s > score) { score = s; via = 'name'; }
        }
      }
      if (!score) {
        // all distinctive words of a name present (handles word order and "Beit X")
        for (const n of [e.name, ...(e.aliases ?? [])]) {
          const ws = tokens(flat(n)).filter((w) => w.length > 2 && !WEAK.has(w));
          if (ws.length && ws.every((w) => new RegExp(`[^a-z0-9]${esc(w)}[^a-z0-9]`).test(t))) {
            const s = 60 + ws.join('').length; if (s > score) { score = s; via = 'name'; }
          }
        }
      }
      if (!score) {
        for (const st of e.streets ?? []) {
          const fs = flat(st);
          if (fs.length >= 4 && new RegExp(`[^a-z0-9]${esc(fs)}[^a-z0-9]`).test(t)) {
            if (20 > score) { score = 20; via = 'street'; }
          }
        }
      }
      if (score) hits.push({ e, score, via });
    }
    hits.sort((a, b) => b.score - a.score);
    // a longer name contains a shorter one ("Joseph Berlin" vs "Berlin House"): keep both,
    // the composer decides by intent; drop entities whose matched name sits inside a stronger one.
    return hits;
  }

  function understand(message: string, memory: ChatMemory): Understood {
    const notes: string[] = [];
    const lang = detectLang(message);
    let text = translate(message);
    if (text !== fold(message)) notes.push(`translated: ${text}`);
    const unknown: string[] = [];
    text = correct(text, notes, unknown);

    // A reply to our own clarifying question: a number, or one of the names.
    if (memory.pending) {
      const opts = memory.pending.options.map((k) => byKey.get(k)).filter(Boolean) as ChatEntity[];
      const n = Number((text.match(/^\s*(\d)\b/) ?? [])[1]);
      const picked = n >= 1 && n <= opts.length ? opts[n - 1] : opts.find((o) => match(text).some((h) => h.e.key === o.key));
      if (picked) {
        notes.push(`clarified: ${picked.name}`);
        return { lang, rewritten: memory.pending.question.replace('{x}', picked.name), entities: [picked], notes, unknown };
      }
    }

    let hits = match(text);
    const strong = hits.filter((h) => h.via === 'name');
    const focus = memory.focus.map((k) => byKey.get(k)).filter(Boolean) as ChatEntity[];

    // "next to it", "nearby", "the one beside it"
    const wantsNear = /\b(next to|nearby|near|beside|neighbou?r|close to|around the corner|same street|adjacent)\b/.test(text);
    const refers = /\b(it|its|it's|that one|this one|that building|this building|the building|there|same one|he|him|his|she|her|they|them|their)\b/.test(text);
    const personRef = /\b(he|him|his|she|her)\b/.test(text);

    if (wantsNear) {
      const anchor = strong[0]?.e ?? focus.find((f) => f.geo);
      if (anchor?.geo) {
        let best: ChatEntity | null = null, bestM = Infinity;
        for (const e of adapter.entities) if (e.geo && e.key !== anchor.key && e.kind === anchor.kind) {
          const m = metres(anchor.geo, e.geo); if (m < bestM) { bestM = m; best = e; }
        }
        if (best) {
          notes.push(`nearby: ${anchor.name} → ${best.name} (${bestM} m)`);
          const rest = text.replace(/\b(the one |the building |the house )?(next to|nearby|near|beside|close to|adjacent to|around the corner from)( it| that| this| there)?\b/g, ' ').replace(new RegExp(esc(fold(anchor.name)), 'g'), ' ');
          return { lang, rewritten: `${cleanup(rest)} ${best.name}`.trim(), entities: [best, anchor], nearby: { from: anchor, to: best, metres: bestM }, notes, unknown };
        }
      }
    }

    // Pronouns with no new entity named: bring the last focus back in.
    if (!strong.length && refers && focus.length) {
      const pick = personRef ? (focus.find((f) => f.person) ?? relatedPerson(focus[0])) : focus.find((f) => !f.person) ?? focus[0];
      if (pick) {
        notes.push(`reference: → ${pick.name}`);
        const replaced = text.replace(/\b(that one|this one|that building|this building|the building|it|its|it's|he|him|his|she|her|there)\b/, pick.name);
        return { lang, rewritten: replaced.includes(pick.name) ? replaced : `${text} ${pick.name}`, entities: [pick], notes, unknown };
      }
    }

    // Ambiguity: only a bare street (or one shared surname) points at several things.
    if (!strong.length && hits.length >= 2 && hits[0].via === 'street') {
      const opts = hits.filter((h) => h.via === 'street').slice(0, 5).map((h) => h.e);
      return { lang, rewritten: text, entities: opts, clarify: { question: (lang === 'he' ? copy.clarifyHe : copy.clarifyEn)(opts.map((o, i) => `${i + 1}. ${o.name}`)), options: opts }, notes, unknown };
    }
    if (strong.length >= 2 && strong[0].score === strong[1].score && strong[0].e.kind === strong[1].e.kind && !/\b(and|vs|versus|compare|both|or)\b/.test(text)) {
      const opts = strong.filter((h) => h.score === strong[0].score).slice(0, 5).map((h) => h.e);
      return { lang, rewritten: text, entities: opts, clarify: { question: (lang === 'he' ? copy.clarifyHe : copy.clarifyEn)(opts.map((o, i) => `${i + 1}. ${o.name}`)), options: opts }, notes, unknown };
    }

    // Too vague to look anything up ("tell me more", "who designed it?" with no memory).
    if (!hits.length && (refers || tokens(text).length <= 2) && !focus.length && !/[a-z]{5,}/.test(text.replace(/\b(tell|more|what|about|which|where|designed|built|there|please)\b/g, ''))) {
      return { lang, rewritten: text, entities: [], clarify: { question: lang === 'he' ? copy.vagueHe : copy.vagueEn, options: [] }, notes, unknown };
    }

    // Put the canonical name in, so the app's composer sees exactly what was meant
    // ("beit hair" → "… Beit Ha'ir").
    const named = strong.slice(0, 2).map((h) => h.e.name).filter((n) => !text.includes(n));
    const rewritten = named.length ? `${text} (${named.join(' and ')})` : text;
    return { lang, rewritten, entities: hits.map((h) => h.e), notes, unknown };
  }

  function relatedPerson(e?: ChatEntity) {
    const k = e?.related?.[0];
    return k ? byKey.get(k) : undefined;
  }

  /** Update memory from what the answer cited (keys) and what was understood. */
  function remember(memory: ChatMemory, u: Understood, citedKeys: string[]): ChatMemory {
    if (u.clarify && u.clarify.options.length) {
      return { focus: memory.focus, pending: { options: u.clarify.options.map((o) => o.key), question: `${u.rewritten} {x}`.replace(/\s+/g, ' ') } };
    }
    const first = [...(u.nearby ? [u.nearby.to.key] : []), ...u.entities.slice(0, 1).map((e) => e.key), ...citedKeys];
    const focus = Array.from(new Set([...first, ...memory.focus])).slice(0, 6);
    return { focus };
  }

  return { understand, remember, copy, entity: (k: string) => byKey.get(k) };
}

function cleanup(s: string) { return s.replace(/\s+/g, ' ').replace(/\s+([?.!,])/g, '$1').trim(); }

const WEAK = new Set(['the', 'house', 'beit', 'building', 'street', 'and', 'of', 'blvd', 'boulevard', 'square', 'corner']);
const COMMON = new Set(['what', 'when', 'where', 'which', 'who', 'whom', 'whose', 'why', 'how', 'about', 'tell', 'designed', 'design', 'built', 'build', 'building', 'buildings', 'house', 'houses', 'architect', 'architects', 'there', 'their', 'they', 'them', 'this', 'that', 'with', 'from', 'made', 'make', 'year', 'more', 'next', 'near', 'nearby', 'beside', 'story', 'stories', 'style', 'styles', 'show', 'list', 'have', 'does', 'did', 'were', 'was', 'is', 'are', 'please', 'know', 'same', 'other', 'one', 'also', 'like', 'look', 'than', 'then', 'into', 'over', 'many', 'much', 'some', 'very', 'just', 'mean', 'means', 'matter', 'matters', 'important', 'special', 'materials', 'material', 'constructed', 'construction', 'compare', 'versus', 'difference', 'between', 'both', 'whats', "what's", "who's", 'whos', 'works', 'work', 'secret', 'hidden', 'happened', 'built', 'city', 'street', 'used', 'live', 'lived', 'today', 'now', 'here', 'thanks', 'thank', 'okay', 'cool', 'nice', 'great', 'sure', 'every', 'each', 'first', 'last', 'old', 'oldest', 'newest', 'tallest', 'famous', 'favourite', 'favorite', 'best', 'tour', 'walk', 'visit', 'open', 'could', 'would', 'should', 'cant', "can't", 'dont', "don't", 'know', 'think', 'really', 'actually', 'thing', 'things', 'kind', 'sort', 'type', 'called', 'name', 'named', 'said', 'says', 'quote', 'trained', 'study', 'studied', 'feature', 'features', 'detail', 'details']);
