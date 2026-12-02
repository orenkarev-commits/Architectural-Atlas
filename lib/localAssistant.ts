import { buildings } from '../data/buildings';
import { architects } from '../data/architects';
import { terms } from '../data/terms';
import { stories } from '../data/stories';
import type { AtlasAnswer, Citation } from './assistant';

// A free, on-device "Ask the Atlas": no AI model, no network, no cost. It reads the
// question for intent + entities and *composes* an answer from the Atlas records —
// weaving together the building, its architect's biography, its story, and the
// dictionary definition of any term or material named — then gives a clear, plain
// reply with citations and map focus. Only ever uses the data already in the app.

const B = buildings as any[];
const A = architects as any[];
const T = terms as any[];
const S = stories as any[];

const STOP = new Set([
  'the', 'a', 'an', 'of', 'in', 'on', 'at', 'is', 'was', 'what', 'who', 'how', 'why', 'when',
  'which', 'and', 'to', 'for', 'house', 'building', 'tell', 'me', 'about', 'does', 'did', 'it',
  'its', 'are', 'that', 'this', 'with', 'from', 'there', 'their', 'have', 'has', 'can', 'you',
]);

function words(s: string): string[] {
  return (s.toLowerCase().match(/[a-zà-ÿ']+/g) ?? []).filter((w) => w.length > 2);
}
function sentences(s: string): string[] {
  // Protect common abbreviations so "St. Petersburg", "Dr.", "No." don't split a sentence.
  const p = s.replace(/\b(St|Mr|Mrs|Ms|Dr|Prof|No|vs|etc|Ave|Blvd|Jr|Sr|Jan|Feb|Mar|Apr|Jun|Jul|Aug|Sep|Sept|Oct|Nov|Dec)\./g, '$1§');
  return (p.match(/[^.!?]+[.!?]+/g) ?? [p]).map((x) => x.replace(/§/g, '.').trim()).filter(Boolean);
}
/** The first n sentences of a passage, joined — for a crisp answer, not a wall of text. */
function firstN(text: string, n: number): string {
  return sentences(text).slice(0, n).join(' ');
}
/** Lower-case surname of an architect. */
function surname(name: string): string {
  return (String(name).toLowerCase().replace(/ \(attributed\)$/, '').split(/\s+/).pop()) || '';
}

function scoreName(name: string, q: string): number {
  const nq = q.toLowerCase();
  if (nq.includes(name.toLowerCase())) return 100;
  const nw = words(name).filter((w) => !STOP.has(w));
  if (!nw.length) return 0;
  const hit = nw.filter((w) => nq.includes(w)).length;
  return hit === nw.length ? 60 + hit : hit * 20;
}

function findBuilding(q: string) {
  let best: any = null;
  let bestScore = 0;
  for (const b of B) {
    const s = Math.max(scoreName(b.name, q), b.address ? scoreName(b.address, q) * 0.8 : 0);
    if (s > bestScore) { bestScore = s; best = b; }
  }
  return bestScore >= 20 ? best : null;
}
function findArchitect(q: string) {
  const nq = q.toLowerCase();
  let best: any = null;
  let bestScore = 0;
  for (const a of A) {
    const full = String(a.name).toLowerCase();
    const sur = surname(a.name);
    const s = nq.includes(full) ? 100 : sur.length > 3 && new RegExp(`\\b${sur}\\b`).test(nq) ? 55 : 0;
    if (s > bestScore) { bestScore = s; best = a; }
  }
  return best;
}
function findStyle(q: string): string | null {
  const nq = q.toLowerCase();
  const styles = Array.from(new Set(B.map((b) => b.style))).filter(Boolean) as string[];
  for (const st of styles) if (nq.includes(st.toLowerCase())) return st;
  if (/\beclectic\b/.test(nq)) return 'Eclectic';
  if (/international|white city|bauhaus|modernis/.test(nq)) return 'International Style';
  return null;
}
/** Any dictionary term named in the question — longest match wins. */
function findTerm(q: string) {
  const nq = q.toLowerCase();
  let best: any = null;
  for (const t of T) {
    const term = String(t.term).toLowerCase().replace(/\s*\(.*\)$/, '');
    if (nq.includes(term)) {
      if (!best || term.length > String(best.term).toLowerCase().replace(/\s*\(.*\)$/, '').length) best = t;
    }
  }
  return best;
}
/** A story matched by the question (by keyword), independent of a building. */
function findStory(q: string) {
  const qw = words(q).filter((w) => !STOP.has(w));
  if (!qw.length) return null;
  let best: any = null, bestS = 0;
  for (const s of S) {
    const hay = `${s.title} ${s.tag} ${s.place} ${s.reveal}`.toLowerCase();
    const sc = qw.filter((w) => hay.includes(w)).length;
    if (sc > bestS) { bestS = sc; best = s; }
  }
  return bestS >= 2 ? best : null;
}

/** The full architect answer — used both when asked by name and as the fallback. */
function architectAnswer(architect: any): AtlasAnswer {
  const theirs = B.filter((b) => surname(b.architect) === surname(architect.name));
  const yrs = architect.years && architect.years !== 'Not yet documented' ? ` (${architect.years})` : '';
  const sig = architect.signature?.work && architect.signature?.note ? ` His signature work, ${architect.signature.work}: ${architect.signature.note}` : '';
  const inAtlas = theirs.length ? ` In the Atlas: ${theirs.map((b) => b.name).join(', ')}.` : '';
  return {
    answer: `${architect.name}${yrs} — ${architectBrief(architect)}${inAtlas}${sig}`.trim(),
    citations: [citeArch(architect), ...theirs.map(cite)],
    mapFocus: theirs.map((b) => b.id),
  };
}

function cite(b: any): Citation { return { type: 'building', id: b.id, name: b.name }; }
function citeArch(a: any): Citation { return { type: 'architect', id: null, name: a.name }; }
function archFor(b: any) {
  return A.find((a) => surname(a.name) === surname(b.architect)) ?? null;
}
function storyFor(b: any) { return S.find((s) => s.buildingId === b.id) ?? null; }

/** A one-line human description of a building. */
function buildingLine(b: any): string {
  const by = b.architect && b.architect !== 'Unknown' ? ` by ${b.architect}` : '';
  return `${b.name} is a ${b.year} ${b.style} building${by}, at ${b.address}.`;
}
/** A clear, short characterisation of an architect from their record. */
function architectBrief(a: any): string {
  if (a.innovation && a.innovation !== 'Not yet documented') return firstN(a.innovation, 2);
  return [a.active, a.education, a.school].filter((x: string) => x && x !== 'Not yet documented').join('; ');
}

export function answerLocally(question: string): AtlasAnswer {
  const q = question.trim();
  const nq = q.toLowerCase();
  if (!q) return { answer: 'Ask me about a building, an architect, a style, a story or a material — e.g. “who built Engel House?”, “what is kurkar?”, or “show me the Eclectic buildings”.', citations: [], mapFocus: [] };

  const building = findBuilding(q);
  const architect = findArchitect(q);
  const style = findStyle(q);
  const term = findTerm(q);

  const wantsMaterials = /(made (of|from|with)|material|construction|built (of|from|with)|concrete|brick|stone|kurkar|silicate|plaster)/.test(nq);
  const wantsWho = /(who (built|designed|made|was|is)|architect|designed by|engineer|whose)/.test(nq);
  const wantsWhen = /(when|what year|how old|date|built in|year)/.test(nq);
  const wantsWhy = /(why|matter|important|significan|impact|special|influence|notable|interesting)/.test(nq);
  const wantsStory = /(story|secret|hidden|happened|strange|surprising|tale|really going on)/.test(nq);
  const wantsList = /(all |which |list |how many |what buildings|buildings by|works by|examples)/.test(nq);

  // ── define a term / material (own its own, or inside a building) ───────────
  if (term && (wantsMaterials || !building || new RegExp(`what (is|are|does)`).test(nq) || /\bmean/.test(nq)) && !wantsWho) {
    const clean = String(term.term).replace(/\s*\(.*\)$/, '');
    const seenB = B.filter((b) => (term.seenAt ?? []).includes(b.name));
    let answer = `${clean} — ${term.definition}`;
    if (building && (term.seenAt ?? []).includes(building.name)) {
      answer = `Yes — you can see ${clean.toLowerCase()} at ${building.name}. ${term.definition}`;
    } else if (seenB.length) {
      answer += ` In the Atlas you can see it at ${seenB.map((b) => b.name).join(', ')}.`;
    }
    const cites = building ? [cite(building), ...seenB.filter((b) => b.id !== building.id).map(cite)] : seenB.map(cite);
    return { answer, citations: cites, mapFocus: (building ? [building, ...seenB] : seenB).map((b) => b.id) };
  }

  // ── a person asked about by name (their biography) ────────────────────────
  const archNameLc = architect ? String(architect.name).toLowerCase().replace(/ \(attributed\)$/, '') : '';
  const personBio = architect && nq.includes(archNameLc) && /\b(who (was|is)|biograph|bio of|about)\b/.test(nq) && !/\bby\b/.test(nq);
  if (personBio && !(wantsList || /\bbuildings?\b|\bworks\b|\bprojects?\b/.test(nq))) {
    return architectAnswer(architect);
  }

  // ── buildings by an architect ─────────────────────────────────────────────
  if (architect && (wantsList || /\bby\b/.test(nq) || /\bdid\b/.test(nq)) && !wantsMaterials && !wantsWho && !wantsWhen) {
    const theirs = B.filter((b) => surname(b.architect) === surname(architect.name));
    if (theirs.length) {
      const intro = `${architect.name}${architect.years && architect.years !== 'Not yet documented' ? ` (${architect.years})` : ''} is credited with ${theirs.length} building${theirs.length > 1 ? 's' : ''} in the Atlas — ${theirs.map((b) => `${b.name} (${b.year})`).join(', ')}.`;
      return { answer: `${intro} ${architectBrief(architect)}`.trim(), citations: [citeArch(architect), ...theirs.map(cite)], mapFocus: theirs.map((b) => b.id) };
    }
  }

  // ── buildings in a style / period ─────────────────────────────────────────
  if (style && (wantsList || !building) && !wantsMaterials && !term) {
    const inStyle = B.filter((b) => String(b.style).toLowerCase() === style.toLowerCase());
    if (inStyle.length) {
      return {
        answer: `The Atlas holds ${inStyle.length} ${style} building${inStyle.length > 1 ? 's' : ''}: ${inStyle.map((b) => `${b.name} (${b.architect}, ${b.year})`).join('; ')}.`,
        citations: inStyle.map(cite),
        mapFocus: inStyle.map((b) => b.id),
      };
    }
  }

  // ── a specific building ───────────────────────────────────────────────────
  if (building) {
    const story = storyFor(building);
    const arch = archFor(building);
    const cites: Citation[] = [cite(building)];
    if (arch) cites.push(citeArch(arch));

    if (wantsWho) {
      const who = building.architect && building.architect !== 'Unknown'
        ? `${building.name} was designed by ${building.architect}, completed in ${building.year}.`
        : `The architect of ${building.name} (${building.year}) is not yet documented in the Atlas.`;
      const bio = arch ? ` ${firstN(architectBrief(arch), 1)}` : '';
      return { answer: `${who}${bio}`.trim(), citations: cites, mapFocus: [building.id] };
    }
    if (wantsWhen) {
      const t = (building.timeline ?? [])[0];
      const life = t ? ` ${t.year}: ${t.note}` : '';
      return { answer: `${building.name} was completed in ${building.year} (${building.style}).${life}`.trim(), citations: cites, mapFocus: [building.id] };
    }
    if (wantsMaterials) {
      if (building.materials) {
        // name any dictionary term the materials passage uses, for a fuller answer
        const relevant = T.find((t) => (t.seenAt ?? []).includes(building.name) && (t.category === 'construction' || t.category === 'element'));
        const gloss = relevant ? ` (${String(relevant.term).replace(/\s*\(.*\)$/, '')}: ${firstN(relevant.definition, 1)})` : '';
        return { answer: `${building.name}: ${building.materials}${gloss}`, citations: cites, mapFocus: [building.id] };
      }
      return { answer: `The Atlas does not yet record the materials of ${building.name}.`, citations: cites, mapFocus: [building.id] };
    }
    if (wantsStory && story) {
      return { answer: `${story.title} — ${story.reveal}`, citations: cites, mapFocus: [building.id] };
    }
    if (wantsWhy) {
      const tail = story ? ` ${story.title}: ${firstN(story.reveal, 1)}` : '';
      return { answer: `${firstN(building.whyItMatters, 3)}${tail}`.trim(), citations: cites, mapFocus: [building.id] };
    }
    // general "tell me about" — a composed brief, not a dump
    const bits = [
      buildingLine(building),
      building.whyItMatters ? firstN(building.whyItMatters, 2) : '',
      arch ? `Its architect, ${arch.name}: ${firstN(architectBrief(arch), 1)}` : '',
      story ? `There's a story here — ${story.title}: ${firstN(story.reveal, 1)}` : '',
    ].filter(Boolean);
    return { answer: bits.join(' '), citations: cites, mapFocus: [building.id] };
  }

  // ── an architect on their own ─────────────────────────────────────────────
  if (architect) return architectAnswer(architect);

  // ── a story, matched by keyword ───────────────────────────────────────────
  const story = findStory(q);
  if (story) {
    const b = B.find((x) => x.id === story.buildingId);
    return { answer: `${story.title} (${story.place}) — ${story.reveal}`, citations: b ? [cite(b)] : [], mapFocus: b ? [b.id] : [] };
  }

  // ── a dictionary term, if nothing else matched ────────────────────────────
  if (term) {
    const clean = String(term.term).replace(/\s*\(.*\)$/, '');
    const seenB = B.filter((b) => (term.seenAt ?? []).includes(b.name));
    const seen = seenB.length ? ` Seen in the Atlas at ${seenB.map((b) => b.name).join(', ')}.` : '';
    return { answer: `${clean} — ${term.definition}${seen}`, citations: seenB.map(cite), mapFocus: seenB.map((b) => b.id) };
  }

  // ── keyword search across everything, returned as a real answer ───────────
  const qw = words(q).filter((w) => !STOP.has(w));
  const score = (text: string) => qw.filter((w) => text.toLowerCase().includes(w)).length;
  const hits = B.map((b) => ({ b, s: score(`${b.name} ${b.architect} ${b.style} ${b.whyItMatters ?? ''} ${b.materials ?? ''}`) }))
    .filter((x) => x.s > 0).sort((a, b) => b.s - a.s).slice(0, 4);
  if (hits.length) {
    const lead = hits.length === 1
      ? `The closest match in the Atlas is ${hits[0].b.name}. ${firstN(hits[0].b.whyItMatters ?? buildingLine(hits[0].b), 1)}`
      : `A few Atlas entries touch on that: ${hits.map((h) => `${h.b.name} (${h.b.style}, ${h.b.year})`).join('; ')}.`;
    return { answer: lead, citations: hits.map((h) => cite(h.b)), mapFocus: hits.map((h) => h.b.id) };
  }

  return {
    answer: `I can only answer from the Atlas, and I don't have that yet. Try a building (e.g. “Engel House”), an architect, a style like Eclectic or International, a story, or a material such as kurkar or silicate brick.`,
    citations: [],
    mapFocus: [],
  };
}
