# Architecture

One Mind. Two Skills. One memory. No servers of our own.

```
YouTube channel RSS (no API key needed)
  https://www.youtube.com/feeds/videos.xml?channel_id=UC...
        │
        │  checked autonomously every ~6h by the Mind
        ▼
┌─────────────────────────────────────────────────────┐
│  Skill: Channel Watcher                             │
│  • fetch feed, compare against posting ledger       │
│  • new video? → extract title/description/transcript│
│  • add to ledger immediately (never process twice)  │
└──────────────────────┬──────────────────────────────┘
                       ▼
┌─────────────────────────────────────────────────────┐
│  Skill: Draft Pack                                  │
│  reads voice profile from memory → writes           │
│   1. X thread (hook + 5–8 tweets + CTA)             │
│   2. newsletter section (~150 words + subject)      │
│   3. three short-form clip captions                 │
│  skips angles already in the ledger                 │
└──────────────────────┬──────────────────────────────┘
                       ▼
            Telegram draft pack
      creator replies APPROVE / EDIT x / SKIP
                       │
        ┌──────────────┼──────────────────┐
        ▼              ▼                  ▼
  clean copy-paste  edits applied    ledger marks topic
  blocks returned   + resend         skipped (never again)
```

## Where persistence actually lives

Everything that makes this an *agent* instead of a chatbot lives in the
Mind's native long-term memory:

- **Voice profile** — phrasing habits, hook style, banned words. Learned once
  from three example videos, applied to every future draft.
- **Posting ledger** — every topic, angle, and phrasing pattern ever drafted,
  with dates. This is what stops repeats across sessions and days.
- **Approval history** — what the creator approved vs skipped quietly tunes
  future drafts.

Skills are instructions; memory is identity. State lives in memory, not in the
Skill definitions, so Skills can be rebuilt or tuned without losing what the
agent knows.

## Why RSS-first

The YouTube Data API needs a key, has quota walls, and adds a Connection to
manage. The channel RSS feed needs nothing — no key, no billing, works from
day one. Connections (YouTube Data API, X API) are optional upgrades for
auto-publishing, not requirements for the core loop.

## What runs where

| Piece | Runs on | Our code |
|---|---|---|
| Watching, drafting, ledger | Minds platform (24/7) | none — conversational Skills |
| Approval loop | Telegram | none — platform-native |
| `scripts/status.mjs` | your machine, on demand | 40 lines — proves uptime via Builder API |
| Repo/docs | GitHub | static |

That last row is the point: the product is the Mind, not an app around it.
