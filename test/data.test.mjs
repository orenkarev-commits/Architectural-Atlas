// Data tests for the Tel Aviv Atlas: the project's research rules, checked on the real data files on every push.
// Run: npm test. Loads data/*.ts with sucrase (bundled with Expo); nothing to install.
import { test } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import os from "node:os";

const require = createRequire(import.meta.url);
const { loadTs } = require(os.homedir() + "/Claude/skills-library/skills/shakedown/scripts/test-helpers/load-ts.cjs");
const ROOT = fileURLToPath(new URL("..", import.meta.url));
const { buildings } = loadTs(ROOT, "data/buildings/index.ts");
const { architects } = loadTs(ROOT, "data/architects/index.ts");
const { stories } = loadTs(ROOT, "data/stories/index.ts");
const { terms } = loadTs(ROOT, "data/terms.ts");

// The deliberate "not yet known" markers: allowed, because unknown is stated rather than guessed (Part M continues).
const UNKNOWN = /^(Unknown\b.*|Unattributed|Unverified\b.*|Not yet documented)$/;
const strip = n => String(n).replace(/\s*\(attributed\)\s*$/, "");
const fail = (list, what) => assert.equal(list.length, 0, `${what}:\n  ${list.slice(0, 15).join("\n  ")}`);

test("every building has a unique numeric id and a name", () => {
  const ids = buildings.map(b => b.id);
  assert.ok(ids.every(Number.isInteger), "ids are integers");
  fail(ids.filter((id, i) => ids.indexOf(id) !== i).map(String), "duplicate building ids");
  fail(buildings.filter(b => !String(b.name || "").trim()).map(b => `#${b.id}`), "buildings with no name");
});
test("architect and year are headline facts: always present, never blank (unknown is said, not left empty)", () => {
  fail(buildings.filter(b => !String(b.architect || "").trim()).map(b => `#${b.id} ${b.name}`), "buildings with no architect field");
  fail(buildings.filter(b => b.year == null || !String(b.year).trim()).map(b => `#${b.id} ${b.name}`), "buildings with no year");
});
test("years are plausible for Tel Aviv-Yafo (1880–today) wherever a number is given", () => {
  const now = new Date().getFullYear();
  fail(buildings.filter(b => typeof b.year === "number" && (b.year < 1880 || b.year > now)).map(b => `#${b.id} ${b.year}`), "implausible years");
});
test("every named architect has a bio (standing rule: every architect named gets a bio)", () => {
  const names = new Set(architects.map(a => a.name));
  const missing = [...new Set(buildings.map(b => strip(b.architect)))].filter(n => !UNKNOWN.test(n) && !names.has(n));
  fail(missing, "architects named on a building with no bio in data/architects/");
});
test("architect bios: unique names, no blank required fields", () => {
  const n = architects.map(a => a.name);
  fail(n.filter((x, i) => n.indexOf(x) !== i), "duplicate architect names");
  fail(architects.filter(a => !String(a.name || "").trim()).map((a, i) => `entry ${i}`), "architects with no name");
});
test("every building sits inside Tel Aviv-Yafo", () => {
  const out = buildings.filter(b => b.resolved && !(b.resolved.lat > 32.0 && b.resolved.lat < 32.15 && b.resolved.lng > 34.73 && b.resolved.lng < 34.86));
  fail(out.map(b => `#${b.id} ${b.name} (${b.resolved.lat}, ${b.resolved.lng})`), "buildings mapped outside the city");
});
test("stories point at buildings that exist", () => {
  const ids = new Set(buildings.map(b => b.id));
  fail(stories.filter(s => s.buildingId != null && !ids.has(s.buildingId)).map(s => `${s.id} → #${s.buildingId}`), "stories linked to a missing building");
});
test("language rules from CLAUDE.md: never \"stripped modernism\"; no placeholder text", () => {
  const text = JSON.stringify([buildings, architects, stories, terms]);
  assert.ok(!/stripped modernism/i.test(text), "the phrase 'stripped modernism' is banned (tel-aviv-language)");
  const bad = text.match(/.{0,40}\b(TODO|TBD|lorem ipsum|undefined|NaN|\[object Object\])\b.{0,40}/i);
  assert.equal(bad, null, `placeholder text: ${bad && bad[0]}`);
});
