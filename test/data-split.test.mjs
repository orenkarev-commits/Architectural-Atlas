// The per-record data folders (data/buildings|stories|architects/<key>.ts) and their generated
// index.ts must agree: every file listed once, in order.json, and keyed by its own id/name.
// Also checks the query script (scripts/q.mjs) finds records by id and name.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const { loadTs } = createRequire(import.meta.url)(path.join(ROOT, '.claude/skills/shakedown/scripts/test-helpers/load-ts.cjs'));
const slug = (s) => s.normalize('NFKD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const KEY = { buildings: (r) => String(r.id), stories: (r) => r.id, architects: (r) => slug(r.name) };

for (const set of Object.keys(KEY)) {
  test(`${set}: files, order.json and index agree`, () => {
    const dir = path.join(ROOT, 'data', set);
    const files = fs.readdirSync(dir).filter((f) => f.endsWith('.ts') && f !== 'index.ts').map((f) => f.slice(0, -3)).sort();
    const order = JSON.parse(fs.readFileSync(path.join(dir, 'order.json'), 'utf8'));
    assert.deepEqual([...order].sort(), files, 'order.json must list every record file exactly once (run npm run data-index)');
    const list = loadTs(ROOT, `data/${set}/index.ts`)[set];
    assert.deepEqual(list.map(KEY[set]), order, 'index.ts order must follow order.json, file name = record key');
  });
}

test('q.mjs finds a building by id and by name', () => {
  const q = (...a) => execFileSync(process.execPath, [path.join(ROOT, 'scripts/q.mjs'), ...a], { encoding: 'utf8' });
  const [first] = loadTs(ROOT, 'data/buildings/index.ts').buildings;
  assert.match(q('building', String(first.id)), new RegExp(`file: data/buildings/${first.id}\\.ts`));
  assert.match(q('building', first.name), new RegExp(`"id": ${first.id},`));
  assert.equal(q('list').trim().split('\n').length, loadTs(ROOT, 'data/buildings/index.ts').buildings.length);
});
