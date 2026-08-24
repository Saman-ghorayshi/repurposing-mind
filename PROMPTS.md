# PROMPTS.md — exact prompts to build every piece of Repurposing Mind
# Paste these into your Mind's chat (Telegram or email), one at a time,
# in this order. After each, review what it proposes before saying "Build it".

## 0. One-time style bootstrap (regular chat, not a Skill)
> I'm a [niche] YouTuber. Here are 3 of my recent video titles and descriptions:
> [paste]. Learn my voice: how I phrase hooks, my typical structure, words I use
> and never use. Save this as my style profile and always apply it when drafting
> content for me. Confirm what you learned about my voice in 3 bullet points.

## 1. Skill — Channel Watcher (the autonomous trigger)
> Build me a Skill called "Channel Watcher" that monitors my YouTube channel's
> RSS feed at https://www.youtube.com/feeds/videos.xml?channel_id=[CHANNEL_ID].
> Check it autonomously every 6 hours without me prompting. When a video appears
> that was published after your last check AND is not already in my posting
> ledger, extract its title, description, and any transcript you can get, then
> run the "Draft Pack" flow on it and Telegram me the result. Add the video to
> the ledger immediately so it is never processed twice.

## 2. Skill — Draft Pack (the core value)
> Build me a Skill called "Draft Pack" that turns one YouTube video into a
> ready-to-post content pack, written in my saved style profile:
> 1. An X/Twitter thread: hook tweet, 5–8 body tweets, closing CTA tweet.
> 2. A newsletter section (~150 words) with a subject line.
> 3. Three short-form clip captions with hashtags.
> Before drafting, check my ledger: skip any angle or topic I already posted
> about. Number every draft clearly and end by asking me to reply APPROVE,
> EDIT <your changes>, or SKIP.

## 3. Ledger behaviour (memory rules)
> Keep a permanent ledger inside your memory listing every topic, angle and
> phrasing pattern you have ever drafted for me, with dates. When drafting,
> actively avoid repeating angles. If a new video covers ground similar to an
> earlier one, say so explicitly and propose a fresh angle instead.

## 4. Approval flow
> When I reply APPROVE to a draft pack, format the approved pieces into clean
> copy-paste blocks (thread as numbered tweets, newsletter as markdown).
> When I reply EDIT <changes>, apply only those changes and resend.
> When I reply SKIP, mark the topic as skipped in the ledger and do not
> bring it up again.

## 5. Weekly digest (autonomy proof for judges)
> Every Sunday, send me a short Telegram summary: videos processed this week,
> drafts approved/skipped, and one suggestion to grow engagement based on what
> performed. Do this without being prompted.

## 6. Inspect before trusting (do this once built)
> Show me what each of my Skills can do, what they read, and what they can
> change. Flag anything with broader access than needed.

## Notes
- Connections needed: none for RSS mode (zero API keys). Optional later: YouTube
  Data API + X API via My Connections for auto-publishing.
- If the Mind can't parse RSS directly, paste 3 example feed entries and ask it
  to infer the format; RSS is stable XML so this works reliably.
- Cognition budget: watcher runs 4x/day = cheap; drafts only fire on new uploads.
