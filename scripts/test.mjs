#!/usr/bin/env node
// test.mjs - offline checks for the scripts. no network, no key needed.
// run: node test.mjs   (exit 0 = good)
import { readFileSync, renameSync, existsSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import assert from "node:assert";

const dir = fileURLToPath(new URL(".", import.meta.url));
const root = fileURLToPath(new URL("..", import.meta.url));
const statusSrc = readFileSync(dir + "status.mjs", "utf8");
const probeSrc = readFileSync(dir + "probe.mjs", "utf8");

// 1. both parse
for (const f of ["status.mjs", "probe.mjs"]) {
  const r = spawnSync(process.execPath, ["--check", dir + f]);
  assert.strictEqual(r.status, 0, `${f} syntax broken: ${r.stderr}`);
}

// 2. key guard fires before any network call (.env moved aside; scripts
//    read ../.env relative to their own location, so env vars alone lie)
{
  const envPath = root + ".env";
  const holdPath = root + ".env.test-hold";
  const hadEnv = existsSync(envPath);
  if (hadEnv) renameSync(envPath, holdPath);
  try {
    const r = spawnSync(process.execPath, [dir + "status.mjs"], {
      env: { ...process.env, MINDS_BUILDER_API_KEY: "" },
      timeout: 30000,
    });
    assert.strictEqual(r.status, 1, "no-key should exit 1");
    assert.match((r.stderr + r.stdout).toString(), /missing MINDS_BUILDER_API_KEY/);
  } finally {
    if (hadEnv) renameSync(holdPath, envPath);
  }
}

// 3. bad key -> clean api error line + exit 1, never a raw stack trace
//    (needs network; skips silently when MINDS_PROXY is unset, e.g. judges)
if (process.env.MINDS_PROXY) {
  const r = spawnSync(process.execPath, ["scripts/status.mjs"], {
    cwd: new URL("..", import.meta.url),
    env: { ...process.env, MINDS_BUILDER_API_KEY: "sk-test-invalid" },
    timeout: 60000,
  });
  assert.strictEqual(r.status, 1, "bad key should exit 1");
  const out = (r.stderr + r.stdout).toString();
  assert.match(out, /api error:/);
  assert.doesNotMatch(out, /at\s+\w+\s\(/, "raw stack leaked to output");
} else {
  console.log("skip: bad-key network case (no MINDS_PROXY set)");
}

// 4. guards exist where they must (regression tripwire)
assert.match(statusSrc, /listMinds\(\)\.catch/, "listMinds unguarded again");
assert.match(statusSrc, /getMind\(m\.mindId\)\.catch/, "getMind unguarded again");
assert.match(statusSrc, /getCognitionBalance[^)]*\)\.catch/, "cognition unguarded again");

// 5. probe still has the full flow
assert.match(probeSrc, /createConversation/);
assert.match(probeSrc, /sendMessage/);
assert.match(probeSrc, /waitForReply/);

console.log("test.mjs: all pass");
