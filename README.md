# Repurposing Mind

<p align="left">
  <img alt="Platform" src="https://img.shields.io/badge/Minds-Animoca%20Brands-2b6cb0">
  <img alt="Input" src="https://img.shields.io/badge/input-YouTube%20RSS-cc0000">
  <img alt="Approval" src="https://img.shields.io/badge/loop-Telegram%20Human--in--the--Loop-2ea44f">
  <a href="LICENSE"><img alt="License" src="https://img.shields.io/badge/license-MIT-8b949e"></a>
</p>

One YouTube upload becomes a week of content — automatically.

Repurposing Mind is an agent built on [Minds by Animoca Brands](https://hellominds.ai).
It watches a youtube channel, and when a new video drops it drafts an X thread,
a newsletter section, and short-form clip captions in the creator's voice,
then sends them to Telegram for approve / edit / skip. It remembers every topic
it has drafted so it doesn't repeat itself, and it runs without being prompted.

Built for the Creative Minds Jam #1 (content repurposing track).

## Why

Creators publish once, then lose hours rewriting the same ideas per platform.
The drafting isn't hard, it's just repetitive. That's what memory + a scheduler
is for.

## How it works

```mermaid
flowchart LR
    YT["YouTube RSS"] --> CW["Channel Watcher Skill"]
    CW --> MEM[("Posting Ledger<br/>(Memory)")]
    CW --> DP["Draft Pack Skill<br/>X Thread · Newsletter · Clip Captions"]
    DP --> TG["Telegram Approval Loop<br/>Approve / Edit / Skip"]
    TG --> OUT["Copy-Paste Blocks"]
```

- **Memory** — voice profile + posting ledger persist across sessions; drafts never repeat angles
- **Continuity** — picks up exactly where the last check left off, even days later
- **Autonomy** — checks the feed on its own schedule and pings you first

See `PROMPTS.md` for the exact conversational prompts that build each Skill,
and `docs/architecture.md` for details.

## Setup

1. Create a Mind at [hellominds.ai](https://hellominds.ai) (email only)
2. Generate a Builder API key at [build.hellominds.ai](https://build.hellominds.ai)
3. `cp .env.example .env` and paste your key
4. `npm install`
5. Talk your Mind through `PROMPTS.md`, top to bottom
6. Verify it's alive: `npm run status`

## Demo

See the demo video in our submission — or reproduce it yourself: point the
watcher at any active channel via RSS (no API keys needed), wait for the next
upload, and watch Telegram.

## License

MIT
