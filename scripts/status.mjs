#!/usr/bin/env node
// status.mjs — prints mind roster/status/cognition so we can see it's alive.
// needs MINDS_BUILDER_API_KEY in ../.env

import { readFileSync } from "node:fs";
import { createMindsClient } from "@animocabrands/minds-client-lib";

function loadEnv() {
  try {
    for (const line of readFileSync(new URL("../.env", import.meta.url), "utf8").split("\n")) {
      const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.+)\s*$/);
      if (m && !process.env[m[1]]) process.env[m[1]] = m[2];
    }
  } catch {}
}
loadEnv();

// proxy for iran/v2rayN. unset = plain fetch, works anywhere else
let fetchImpl = globalThis.fetch.bind(globalThis);
if (process.env.MINDS_PROXY) {
  const undici = await import("undici");
  const agent = new undici.ProxyAgent(process.env.MINDS_PROXY);
  fetchImpl = (url, init) => undici.fetch(url, { ...init, dispatcher: agent });
}

const key = process.env.MINDS_BUILDER_API_KEY;
if (!key) {
  console.error("missing MINDS_BUILDER_API_KEY — see .env.example");
  process.exit(1);
}

const client = createMindsClient({ builderApiKey: key, fetchImpl });
// any api failure (bad key, outage, proxy down): one clean line, exit 1
const minds = await client.listMinds().catch((e) => {
  console.error("api error:", e.message ?? e);
  process.exit(1);
});

if (!minds.length) {
  console.log("no Minds on this account yet");
  process.exit(0);
}

for (const m of minds) {
  const d = await client.getMind(m.mindId).catch(() => null);
  if (!d) {
    console.log(`mind      ${m.name ?? "?"} (${m.mindId}) — details unavailable right now`);
    continue;
  }
  const bal = await client.getCognitionBalance(m.mindId).catch(() => null);
  console.log("──────────────────────────────────");
  console.log(`mind      ${d.name ?? m.name} (${m.mindId})`);
  console.log(`status    ${d.isEnabled ? "ENABLED ✓" : "disabled"}`);
  console.log(`email     ${d.email ?? "?"}`);
  console.log(`wallet    ${d.walletAddress ?? "?"} (${d.chain ?? "?"})`);
  if (bal) console.log(`cognition ${bal.cognition} credits left`);
}

console.log("──────────────────────────────────");
console.log("all good · it runs on its own");
