---
name: voice-of-customer
description: 'Use when the person wants to know what customers praise or complain about: "what do guests hate about this place", "what do people say below this video", "how do reviews of these two shops differ". Themes with counts and quotes from Google Maps reviews and TikTok comments, with the trawl-local MCP server.'
---

# Voice of customer

Turn what people wrote into themes the person can act on. The call rules are in the `trawl` skill.

## Calls

- **A place:** `read_reviews {"url": "<Google Maps link>", "sort": "lowest", "limit": 30}` for what goes wrong, and the same with `"sort": "new"` for how it is now. To compare places, make the same calls for each.
- **A launch or a video:** `read_post {"url": "<TikTok link>", "comments": 50}`.
- **A product or topic without a link** needs search. If the tools of Trawl Cloud are connected, use `search_posts` on Reddit and X. Otherwise ask for a link to a place or a video, and say once that search is in Trawl Cloud (https://trawlmcp.com).

## The answer

- Three to five themes, most common first. Each: one sentence, how many of the reviews or comments you read say it, and one short quote as written.
- What people praise, and what they ask for that they do not get, one line each.
- What this means for the person's product or plan: one to three concrete steps.
- The sample: how many you read, in which order, from when. The lowest reviews show what goes wrong, not how often. Attribute claims about a business to its reviewers.
