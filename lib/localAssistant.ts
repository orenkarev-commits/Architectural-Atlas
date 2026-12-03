import { buildings } from '../data/buildings';
import { architects } from '../data/architects';
import { terms } from '../data/terms';
import { stories } from '../data/stories';
import { journeys, journeyFor, whoTrainedIn, crossedPathsWith, trainingCities, type JourneyArchitect } from '../data/journeys';
import { contextImages, contextTopics } from '../data/context';
import { fieldGuideFor } from '../data/fieldGuides';
import { askArchitect } from '../data/askArchitect';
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
  const sig = architect.signature?.work && architect.signature?.note ? ` Their signature work, ${architect.signature.work}: ${architect.signature.note}` : '';
  const inAtlas = theirs.length ? ` In the Atlas: ${theirs.map((b) => b.name).join(', ')}.` : '';
  const j = journeyFor(architect.name);
  const path = j ? ` Their journey: ${journeySentence(j)}.` : '';
  const said = askArchitect[architect.name as keyof typeof askArchitect];
  const quote = said ? ` Asked “${said.question}”, ${architect.name} answered: “${said.answer}”.` : '';
  return {
    answer: `${architect.name}${yrs} — ${architectBrief(architect)}${inAtlas}${path}${sig}${quote}`.trim(),
    citations: [citeArch(architect), ...theirs.map(cite)],
    mapFocus: theirs.map((b) => b.id),
  };
}

/** Any journeys person named in the question (Atlas or wider Circle). */
function findJourneyPerson(q: string): JourneyArchitect | null {
  const nq = q.toLowerCase();
  let best: JourneyArchitect | null = null, bestLen = 0;
  for (const j of journeys) {
    const full = j.name.toLowerCase();
    const sur = surname(j.name);
    const hit = nq.includes(full) ? full.length : (sur.length > 3 && new RegExp(`\\b${sur}\\b`).test(nq)) ? sur.length : 0;
    if (hit > bestLen) { bestLen = hit; best = j; }
  }
  return best;
}
/** A city named in the question, drawn from the journeys atlas of places. */
function findCity(q: string): string | null {
  const nq = q.toLowerCase();
  const cities = Array.from(new Set(journeys.flatMap((j) => j.stops.map((s) => s.city))));
  let found: string | null = null;
  for (const c of cities) if (new RegExp(`\\b${c.toLowerCase().replace(/[.]/g, '\\.')}\\b`).test(nq)) { if (!found || c.length > found.length) found = c; }
  return found;
}
function findContextImage(q: string) {
  const nq = q.toLowerCase();
  return contextImages.find((c) => c.keywords.some((k) => nq.includes(k))) ?? null;
}
function findContextTopic(q: string) {
  const nq = q.toLowerCase();
  let best: any = null, bestScore = 0;
  for (const t of contextTopics) {
    const s = t.keywords.filter((k) => nq.includes(k)).length;
    if (s > bestScore) { bestScore = s; best = t; }
  }
  return bestScore > 0 ? best : null;
}
/** One human sentence describing where an architect came from and trained. */
function journeySentence(j: JourneyArchitect): string {
  const birth = j.stops.find((s) => s.type === 'birth');
  const study = Array.from(new Set(j.stops.filter((s) => s.type === 'study').map((s) => s.city)));
  const practice = Array.from(new Set(j.stops.filter((s) => s.type === 'practice').map((s) => s.city)));
  const parts: string[] = [];
  if (birth) parts.push(`born in ${birth.city}`);
  if (study.length) parts.push(`studied in ${study.join(', ')}`);
  if (practice.length) parts.push(`worked in ${practice.join(', ')}`);
  parts.push('came to Tel Aviv');
  return parts.join(', ').replace(/,([^,]*)$/, ', and$1');
}

/** "Unknown", "Unattributed", "Unverified — …": the record names no architect. */
function noArchitect(name: unknown): boolean { return !name || /^(unknown|unattributed|unverified)/i.test(String(name)); }

function cite(b: any): Citation { return { type: 'building', id: b.id, name: b.name }; }
function citeArch(a: any): Citation { return { type: 'architect', id: null, name: a.name }; }
function archFor(b: any) {
  return A.find((a) => surname(a.name) === surname(b.architect)) ?? null;
}
function storyFor(b: any) { return S.find((s) => s.buildingId === b.id) ?? null; }

/** A one-line human description of a building. */
function buildingLine(b: any): string {
  const by = noArchitect(b.architect) ? '' : / \(attributed\)$/.test(b.architect) ? `, attributed to ${String(b.architect).replace(/ \(attributed\)$/, '')}` : ` by ${b.architect}`;
  return `${b.name} is a ${b.year} ${b.style} building${by}, at ${b.address}.`;
}
/** A clear, short characterisation of an architect from their record. */
function architectBrief(a: any): string {
  if (a.innovation && a.innovation !== 'Not yet documented') return firstN(a.innovation, 2);
  return [a.active, a.education, a.school].filter((x: string) => x && x !== 'Not yet documented').join('; ');
}


const STOP_LABEL: Record<string, string> = { birth: 'born there', study: 'studied there', practice: 'worked there', immigration: 'arrived there', return: 'returned there', emigration: 'left for there' };

/** Where an architect studied (the record's own wording), then the other architects on the
 *  journeys map who were born, studied or worked in the same cities. Simple and sourced. */
function educationAnswer(architect: any): AtlasAnswer {
  const j = journeyFor(architect.name);
  const edu = architect.education && architect.education !== 'Not yet documented' ? architect.education : '';
  const studyCities = j ? Array.from(new Set(j.stops.filter((x) => x.type === 'study').map((x) => x.city))) : [];
  const born = j?.stops.find((x) => x.type === 'birth')?.city;
  const lines: string[] = [];
  if (edu) lines.push(`${architect.name} studied at the ${edu.replace(/,\s*/, ' in ')}.`);
  else if (studyCities.length) lines.push(`${architect.name} studied in ${studyCities.join(' and ')}.`);
  else lines.push(`The Atlas does not yet record where ${architect.name} studied.`);
  if (born) lines.push(`Born in ${born}${j?.dates ? ` (${j.dates})` : ''}.`);
  const myCities = j ? Array.from(new Set(j.stops.filter((x) => x.type !== 'immigration' && x.type !== 'return' && !/^tel aviv$/i.test(x.city)).map((x) => x.city))) : [];
  const cited: Citation[] = [citeArch(architect)];
  for (const city of myCities) {
    const others = journeys
      .filter((o) => surname(o.name) !== surname(architect.name))
      .map((o) => ({ o, how: Array.from(new Set(o.stops.filter((x) => x.city.toLowerCase() === city.toLowerCase()).map((x) => STOP_LABEL[x.type]))) }))
      .filter((x) => x.how.length);
    if (!others.length) continue;
    lines.push(`Also connected to ${city}: ${others.map(({ o, how }) => `${o.name}${o.dates ? ` (${o.dates})` : ''}, ${how.join(' and ')}`).join('; ')}.`);
    for (const { o } of others) { const a = A.find((x) => surname(x.name) === surname(o.name)); if (a && !cited.some((c) => c.name === a.name)) cited.push(citeArch(a)); }
  }
  return { answer: lines.join('\n'), citations: cited, mapFocus: [] };
}

export function answerLocally(question: string): AtlasAnswer {
  const q = question.trim();
  const nq = q.toLowerCase();
  if (!q) return { answer: 'I\'m the Atlas\'s guide. I can tell you about any Tel Aviv building here, the architects who made it and the cities they trained in, the stories hidden inside them, the dictionary of how they were built, and the growth of the city itself.', citations: [], mapFocus: [] };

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
  const wantsFeatures = /(feature|detail|recogni[sz]e|what (can|do|should) i see|reading the front|look for|spot|tell.*apart|identif)/.test(nq);
  const wantsSaid = /(say|said|words|view|believe|motto|quote|put it)/.test(nq);
  const wantsConnection = /(cross(ed)? paths|same (city|school|place|time)|studi?e?d? together|trained together|connection|knew each other|know each other|\bmet\b|overlap|contemporar|together)/.test(nq);
  const listish = wantsList || /\b(show|list|which|buildings)\b/.test(nq);
  const cityNamed = findCity(q);
  const jPeople = journeys.filter((j) => {
    const sur = surname(j.name);
    return nq.includes(j.name.toLowerCase()) || (sur.length > 3 && new RegExp(`\\b${sur}\\b`).test(nq));
  });

  // ── where an architect studied / trained / was born, and who shares those places ──
  // "where did Berlin study" is the person (a city cannot study); "who studied in Berlin"
  // is the city, handled below.
  const eduQ = /\bwhere\b.*\b(stud|train|qualif|educat|learn|school|born|grow|grew|come from|came from)|\b(education|training|trained|studied|qualified|schooling|background)\b(?!\s+(in|at)\b)/.test(nq);
  if (architect && eduQ && !/\b(studied|trained|worked|born) (in|at)\b/.test(nq)) return educationAnswer(architect);

  // ── what an architect said (their recorded words) ─────────────────────────
  if (wantsSaid && architect) {
    const said = askArchitect[architect.name as keyof typeof askArchitect];
    if (said) {
      return {
        answer: `Asked “${said.question}”, ${architect.name} answered: “${said.answer}”${said.date ? ` (${said.date})` : ''}. ${said.context ?? ''}`.trim(),
        citations: [citeArch(architect)],
        mapFocus: [],
      };
    }
  }

  // ── connections: who crossed paths, who trained where ─────────────────────
  if (wantsConnection && jPeople.length >= 2) {
    const [a, b] = jPeople;
    const shared = trainingCities(a).filter((c) => trainingCities(b).map((x) => x.toLowerCase()).includes(c.toLowerCase()));
    const answer = shared.length
      ? `${a.name} and ${b.name} both trained in ${shared.join(' and ')} — their paths crossed there before Tel Aviv.`
      : `${a.name} (${journeySentence(a)}) and ${b.name} (${journeySentence(b)}) belonged to the same generation, but the Atlas doesn't record them in the same city.`;
    return { answer, citations: [a, b].filter((x) => A.some((ar) => surname(ar.name) === surname(x.name))).map((x) => ({ type: 'architect', id: null, name: x.name } as Citation)), mapFocus: [] };
  }
  if (wantsConnection && jPeople.length === 1) {
    const crossed = crossedPathsWith(jPeople[0].name).slice(0, 6);
    const answer = crossed.length
      ? `${jPeople[0].name} shared a training city with ${crossed.map((c) => `${c.name} (${c.cities.join(', ')})`).join('; ')}.`
      : `${jPeople[0].name} (${journeySentence(jPeople[0])}) doesn't share a documented training city with another architect in the Atlas.`;
    return { answer, citations: [], mapFocus: [] };
  }
  if (cityNamed && (wantsConnection || /\b(who|which architect|study|studied|train|from|educated)\b/.test(nq)) && (!building || new RegExp(`\\b(in|at) ${cityNamed.toLowerCase()}\\b`).test(nq))) {
    const there = whoTrainedIn(cityNamed);
    if (there.length) {
      return {
        answer: `Architects in the Atlas who studied or worked in ${cityNamed}: ${there.map((j) => `${j.name}${j.dates ? ` (${j.dates})` : ''}`).join(', ')}.`,
        citations: there.filter((j) => A.some((ar) => surname(ar.name) === surname(j.name))).map((j) => ({ type: 'architect', id: null, name: j.name } as Citation)),
        mapFocus: [],
      };
    }
  }

  // ── context: a picture or a theme of the city's growth ────────────────────
  const ctxImg = findContextImage(q);
  if (ctxImg && !building && !architect) {
    return { answer: `${ctxImg.title}. ${ctxImg.description}`, citations: [], mapFocus: [] };
  }
  const ctxTopic = findContextTopic(q);
  if (ctxTopic && !building && !architect && !listish && !term) {
    return { answer: `${ctxTopic.title} — ${ctxTopic.body}`, citations: [], mapFocus: [] };
  }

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
      const attributed = / \(attributed\)$/.test(String(building.architect));
      const who = noArchitect(building.architect)
        ? `The Atlas does not know who designed ${building.name} (${building.year}): the record names no architect yet${/unverified/i.test(building.architect) ? ` (${building.architect})` : ''}.`
        : attributed
        ? `${building.name} (${building.year}) is attributed to ${String(building.architect).replace(/ \(attributed\)$/, '')} (an attribution, not yet confirmed).`
        : `${building.name} was designed by ${building.architect}, completed in ${building.year}.`;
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
    if (wantsFeatures) {
      const guides = fieldGuideFor(building.id);
      const pins = guides.flatMap((g) => g.pins);
      if (pins.length) {
        return {
          answer: `Reading the front of ${building.name}, the Atlas points out: ${pins.map((p) => `${p.term} — ${firstN(p.note, 1)}`).join(' · ')}`,
          citations: cites,
          mapFocus: [building.id],
        };
      }
      const feat = T.filter((t) => (t.seenAt ?? []).includes(building.name) && (t.category === 'element' || t.category === 'construction'));
      if (feat.length) {
        return { answer: `Features to recognise at ${building.name}: ${feat.map((t) => `${String(t.term).replace(/\s*\(.*\)$/, '')} (${firstN(t.definition, 1)})`).join(' · ')}`, citations: cites, mapFocus: [building.id] };
      }
    }
    if (wantsWhy) {
      return { answer: firstN(building.whyItMatters, 2), citations: cites, mapFocus: [building.id] };
    }
    // general "tell me about" — a short, answer-shaped brief; the citation chips open
    // the full record, so this stays to a couple of sentences rather than a wall.
    const bits = [
      buildingLine(building),
      building.whyItMatters ? firstN(building.whyItMatters, 1) : '',
      story ? `It also hides a story — ${story.title}.` : '',
    ].filter(Boolean);
    return { answer: bits.join(' '), citations: cites, mapFocus: [building.id] };
  }

  // ── an architect on their own ─────────────────────────────────────────────
  if (architect) return architectAnswer(architect);

  // ── a wider-Circle architect, known from the journeys but no Atlas page ────
  const jp = findJourneyPerson(q);
  if (jp && !A.some((a) => surname(a.name) === surname(jp.name))) {
    const crossed = crossedPathsWith(jp.name).slice(0, 4);
    const cross = crossed.length ? ` They shared a training city with ${crossed.map((c) => c.name).join(', ')}.` : '';
    return {
      answer: `${jp.name}${jp.dates ? ` (${jp.dates})` : ''} was part of the circle of architects who built Tel Aviv. Their journey: ${journeySentence(jp)}.${cross} The Atlas doesn't hold a building by them yet — but you can trace their path on the architects' journeys map.`,
      citations: [],
      mapFocus: [],
    };
  }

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

  // Last resort — still a human reply, never a bounce-back question. Offer the real
  // shape of the collection so the person has somewhere true to go next.
  const sampleB = B.slice(0, 3).map((b) => b.name).join(', ');
  return {
    answer: `I don't have anything on that in the Atlas yet. What I do hold is ${B.length} Tel Aviv buildings — ${sampleB} and more — with their architects and the European cities they came from, the stories inside them, and a dictionary of how they were built. Name any building, architect, style, material or story and I'll tell you what we know.`,
    citations: [],
    mapFocus: [],
  };
}
