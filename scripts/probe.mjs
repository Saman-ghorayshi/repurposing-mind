#!/usr/bin/env node
// probe.mjs - quick messaging test. send ping, wait for pong, die.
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

let fetchImpl = globalThis.fetch.bind(globalThis);
if (process.env.MINDS_PROXY) {
  const undici = await import("undici");
  const agent = new undici.ProxyAgent(process.env.MINDS_PROXY);
  fetchImpl = (url, init) => undici.fetch(url, { ...init, dispatcher: agent });
}

const key = process.env.MINDS_BUILDER_API_KEY;
if (!key) { console.error("missing MINDS_BUILDER_API_KEY"); process.exit(1); }

const client = createMindsClient({ builderApiKey: key, fetchImpl });

const alias = "probe-" + Date.now().toString(36);
console.log("creating conversation", alias, "...");
await client.createConversation({ alias, mindId: "bcb1503e-f36b-1410-8466-00039ce7df11" });

console.log("sending ping...");
await client.sendMessage({ alias, messageText: "Reply with exactly: PONG" });

console.log("waiting for reply (max 90s)...");
try {
  const { reply, timedOut } = await client.waitForReply({ alias, timeoutMs: 90000 });
  if (timedOut) { console.log("TIMED OUT — no reply in 90s"); process.exit(2); }
  console.log("REPLY:", JSON.stringify(reply).slice(0, 400));
} finally {
  try { await fetchImpl; } catch {}
}
