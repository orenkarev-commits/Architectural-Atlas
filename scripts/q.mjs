#!/usr/bin/env node
// Atlas query: print only what a session needs, instead of reading whole data folders.
//   npm run q -- building 47 | building "Beit Oplatka"   (full record + its file path)
//   npm run q -- architect Tiner                          (bio + buildings in the Atlas)
//   npm run q -- story c1
//   npm run q -- list                                     (id · name · architect · year)
//   npm run q -- missing                                  (architect or year unknown / attributed)
//   npm run q -- grep <text>                              (which record files mention it)
// Local only: no server, no network, no keys. Reads data through the app's own index files.
import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { fileURLToPath } from 'node:url';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const require = createRequire(import.meta.url);
const helperPaths = [
  path.join(ROOT, '.claude/skills/shakedown/scripts/test-helpers/load-ts.cjs'),
  path.join(os.homedir(), 'Claude/skills-library/skills/shakedown/scripts/test-helpers/load-ts.cjs'),
];
const { loadTs } = require(helperPaths.find((p) => fs.existsSync(p)));
const load = (set) => loadTs(ROOT, `data/${set}/index.ts`)[set];

const slug = (s) => s.normalize('NFKD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const norm = (s) => String(s ?? '').normalize('NFKD').replace(/[̀-ͯ]/g, '').toLowerCase();
const bare = (a) => String(a ?? '').replace(/\s*\(attributed\)\s*$/i, '');
const show = (v) => JSON.stringify(v, (k, x) => (x && typeof x === 'object' && 'asset' in x && Object.keys(x).length === 1 ? x.asset : x), 2);
const unknown = (v) => v == null || v === '' || /unknown|not yet|לא ידוע|\?/i.test(String(v));

function pick(list, q, keys) {
  const n = norm(q);
  const exact = list.filter((r) => keys.some((k) => norm(r[k]) === n || String(r[k]) === q));
  if (exact.length) return exact;
  return list.filter((r) => keys.some((k) => norm(r[k]).includes(n)));
}
function many(hits, label, fmt) {
  if (!hits.length) { console.log(`No ${label} matches. Try: npm run q -- list`); process.exit(1); }
  if (hits.length > 1) { console.log(`${hits.length} ${label}s match — be more specific:`); hits.forEach((h) => console.log('  ' + fmt(h))); process.exit(0); }
  return hits[0];
}

const [cmd, ...rest] = process.argv.slice(2);
const q = rest.join(' ');
switch (cmd) {
  case 'building': case 'b': {
    const b = many(pick(load('buildings'), q, ['id', 'name', 'address']), 'building', (b) => `${b.id}  ${b.name}`);
    console.log(`file: data/buildings/${b.id}.ts`);
    console.log(show(b));
    break;
  }
  case 'architect': case 'a': {
    const a = many(pick(load('architects'), q, ['name']), 'architect', (a) => a.name);
    console.log(`file: data/architects/${slug(a.name)}.ts`);
    console.log(show(a));
    const bs = load('buildings').filter((b) => bare(b.architect) === a.name || String(b.architect).includes(a.name));
    console.log(`\nAtlas buildings (${bs.length}):`);
    bs.forEach((b) => console.log(`  ${b.id}  ${b.name}  (${b.year ?? '?'})  ${b.architect}`));
    break;
  }
  case 'story': case 's': {
    const s = many(pick(load('stories'), q, ['id', 'title']), 'story', (s) => `${s.id}  ${s.title}`);
    console.log(`file: data/stories/${s.id}.ts`);
    console.log(show(s));
    break;
  }
  case 'list': case 'ls':
    for (const b of load('buildings')) console.log(`${String(b.id).padStart(3)}  ${b.name} · ${b.architect ?? '—'} · ${b.year ?? '—'}`);
    break;
  case 'missing': {
    const rows = load('buildings').filter((b) => unknown(b.architect) || /attributed/i.test(b.architect) || unknown(b.year));
    for (const b of rows) {
      const why = [unknown(b.architect) ? 'architect unknown' : /attributed/i.test(b.architect) ? 'architect attributed' : '', unknown(b.year) ? 'year unknown' : ''].filter(Boolean).join(', ');
      console.log(`${String(b.id).padStart(3)}  ${b.name} · ${b.architect ?? '—'} · ${b.year ?? '—'}  [${why}]`);
    }
    console.log(`${rows.length} building(s)`);
    break;
  }
  case 'grep': {
    for (const set of ['buildings', 'architects', 'stories']) {
      const dir = path.join(ROOT, 'data', set);
      for (const f of fs.readdirSync(dir).filter((f) => f.endsWith('.ts') && f !== 'index.ts'))
        fs.readFileSync(path.join(dir, f), 'utf8').split('\n').forEach((l, i) => {
          if (norm(l).includes(norm(q))) console.log(`data/${set}/${f}:${i + 1}: ${l.trim().slice(0, 140)}`);
        });
    }
    break;
  }
  default:
    console.log(fs.readFileSync(fileURLToPath(import.meta.url), 'utf8').split('\n').slice(1, 9).map((l) => l.replace(/^\/\/ ?/, '')).join('\n'));
}
