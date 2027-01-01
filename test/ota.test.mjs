// Over-the-air updates must be wired in before the first build, or every later fix needs a new build (Sal, 10 December 2026).
import test from "node:test"; import assert from "node:assert/strict"; import fs from "node:fs"; import path from "node:path"; import { execFileSync } from "node:child_process";
const root = path.join(import.meta.dirname, ".."), json = f => JSON.parse(fs.readFileSync(path.join(root, f), "utf8"));

test("OTA updates are ready before the first build", { skip: !fs.existsSync(path.join(root, "eas.json")) && "no eas.json yet, so no build is possible" }, () => {
  assert.ok(json("package.json").dependencies?.["expo-updates"], "expo-updates isn't installed");
  const config = JSON.parse(execFileSync("npx", ["--no-install", "expo", "config", "--json", "--type", "public"], { cwd: root, encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }));
  assert.match(config.updates?.url ?? "", /^https:\/\/u\.expo\.dev\//, "updates.url isn't set");
  assert.ok(config.runtimeVersion ?? config.ios?.runtimeVersion, "runtimeVersion isn't set");
  const build = json("eas.json").build ?? {}, channel = p => build[p]?.channel ?? (build[p]?.extends && channel(build[p].extends));
  for (const p of Object.keys(build)) assert.ok(channel(p), `the ${p} profile in eas.json has no channel`);
});
