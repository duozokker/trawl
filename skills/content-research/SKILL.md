---
name: content-research
description: 'Use when the person asks why a post or video did well, or what to make next: "why did this TikTok take off", "what works on this channel", "give me video ideas like theirs". Ideas with ready first lines, built on the best videos of accounts they name, with the trawl-local MCP server.'
---

# Content research

Ideas that copy the pattern of posts that did well, not their words. The call rules are in the `trawl` skill.

## Calls

- **One post:** `read_post {"url": "<link>"}`, on TikTok with `"comments": 20`. Then `list_posts` for the same account, to see whether its numbers are unusual there.
- **An account or a niche:** ask for one to three accounts the person admires, then `list_posts {"url": "tiktok:@<handle>", "limit": 30}` or the same with `youtube:@<handle>` for each.
- **A niche without accounts** needs search. If the tools of Trawl Cloud are connected, use `search_posts`. Otherwise ask for one account.

Rank them yourself by views, and compare a video with the others of its account, not with other accounts. A video from today has had less time.

## The answer

For one post: what its first line, format and topic do, which numbers show it, and one way to use that. Say what the post alone cannot show. Otherwise:

- The three to five best posts: link, numbers, first line.
- What they share: how they open, format, length.
- Three ideas for the person's own product or experience, each with a finished first line and the post it learns from.

If they want one of the ideas written, write it in full.
